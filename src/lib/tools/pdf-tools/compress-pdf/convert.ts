import { PDFDocument } from "pdf-lib";

export type PdfCompressionLevel = "extreme" | "balanced" | "high";

export interface CompressPdfOptions {
  level?: PdfCompressionLevel;
  targetKB?: number;
  onProgress?: (progress: number, status?: string) => void;
}

export interface CompressPdfResult {
  bytes: Uint8Array;
  blob: Blob;
  filename: string;
  originalSize: number;
  compressedSize: number;
  savedBytes: number;
  savedPercent: number;
  pageCount: number;
  metTarget: boolean;
}

const LEVEL_PRESETS: Record<
  PdfCompressionLevel,
  { scale: number; quality: number }
> = {
  high: { scale: 1.5, quality: 0.85 },
  balanced: { scale: 1.2, quality: 0.68 },
  extreme: { scale: 0.9, quality: 0.45 },
};

function buildOutputFilename(originalName: string): string {
  const cleanName = originalName.replace(/\.pdf$/i, "");
  return `${cleanName}-compressed.pdf`;
}

/**
 * Lightweight structural optimization using pdf-lib only (keeps vector text intact)
 */
async function optimizePdfStructure(
  arrayBuffer: ArrayBuffer
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  const srcDoc = await PDFDocument.load(arrayBuffer, {
    ignoreEncryption: true,
  });

  const outDoc = await PDFDocument.create();
  const pageIndices = srcDoc.getPageIndices();
  const copiedPages = await outDoc.copyPages(srcDoc, pageIndices);

  for (const page of copiedPages) {
    outDoc.addPage(page);
  }

  // Strip heavy metadata fields to save extra bytes
  outDoc.setTitle("");
  outDoc.setAuthor("");
  outDoc.setSubject("");
  outDoc.setKeywords([]);
  outDoc.setProducer("Tool Axiis");
  outDoc.setCreator("Tool Axiis");

  const bytes = await outDoc.save({
    useObjectStreams: true,
    addDefaultPage: false,
  });

  return { bytes, pageCount: srcDoc.getPageCount() };
}

/**
 * Renders pages via pdfjs-dist canvas and re-assembles as a compressed JPEG-backed PDF
 */
async function rasterizeAndCompressPdf(
  arrayBuffer: ArrayBuffer,
  scale: number,
  jpegQuality: number,
  onProgress?: (progress: number, status?: string) => void
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  const pdfjsLib = await import("pdfjs-dist");

  if (
    typeof window !== "undefined" &&
    !pdfjsLib.GlobalWorkerOptions.workerSrc
  ) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
  }

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer.slice(0)),
  });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;

  const outDoc = await PDFDocument.create();
  outDoc.setProducer("Tool Axiis");
  outDoc.setCreator("Tool Axiis");

  for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
    onProgress?.(
      Math.round(((pageNum - 1) / pageCount) * 85) + 5,
      `Compressing page ${pageNum} of ${pageCount}...`
    );

    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Could not initialize browser canvas context.");
    }

    // White background so transparent PDFs don't turn black in JPEG
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({
      canvas,
      canvasContext: ctx,
      viewport,
    }).promise;

    const dataUrl = canvas.toDataURL("image/jpeg", jpegQuality);
    const jpgBytes = await fetch(dataUrl).then((res) => res.arrayBuffer());
    const embeddedJpg = await outDoc.embedJpg(jpgBytes);

    // Keep original PDF point dimensions so page physical size stays accurate
    const origViewport = page.getViewport({ scale: 1 });
    const pdfPage = outDoc.addPage([origViewport.width, origViewport.height]);
    pdfPage.drawImage(embeddedJpg, {
      x: 0,
      y: 0,
      width: origViewport.width,
      height: origViewport.height,
    });

    // Free canvas memory immediately
    canvas.width = 0;
    canvas.height = 0;
  }

  const bytes = await outDoc.save({ useObjectStreams: true });
  return { bytes, pageCount };
}

/**
 * Main client-side PDF compressor entry point
 */
export async function compressPdfFile(
  file: File,
  options: CompressPdfOptions = {}
): Promise<CompressPdfResult> {
  const { level = "balanced", targetKB, onProgress } = options;
  const originalSize = file.size;
  const arrayBuffer = await file.arrayBuffer();

  onProgress?.(5, "Reading PDF document...");

  // 1. Always run fast structural optimization first
  const structural = await optimizePdfStructure(arrayBuffer);
  let bestBytes = structural.bytes;
  const pageCount = structural.pageCount;

  // 2. If Target KB mode is requested, iteratively find settings that fit targetBytes
  if (targetKB && targetKB > 0) {
    const targetBytes = targetKB * 1000; // Decimal KB convention matching Image Compressor

    if (bestBytes.byteLength <= targetBytes) {
      onProgress?.(100, "Already within target size.");
    } else {
      const attempts: Array<{ scale: number; quality: number }> = [
        { scale: 1.25, quality: 0.72 },
        { scale: 1.05, quality: 0.58 },
        { scale: 0.9, quality: 0.45 },
        { scale: 0.75, quality: 0.35 },
        { scale: 0.6, quality: 0.25 },
      ];

      for (let i = 0; i < attempts.length; i++) {
        const stepProgress = Math.round(((i + 1) / attempts.length) * 85) + 10;
        onProgress?.(
          stepProgress,
          `Optimizing toward ${targetKB} KB (pass ${i + 1}/${attempts.length})...`
        );

        const candidate = await rasterizeAndCompressPdf(
          arrayBuffer,
          attempts[i].scale,
          attempts[i].quality
        );

        if (candidate.bytes.byteLength < bestBytes.byteLength) {
          bestBytes = candidate.bytes;
        }

        if (bestBytes.byteLength <= targetBytes) {
          break;
        }
      }
    }
  } else if (level === "high") {
    // High quality: try structural first; if savings < 8%, do light high-DPI recompression
    const savingsRatio = 1 - structural.bytes.byteLength / originalSize;
    if (savingsRatio < 0.08) {
      const preset = LEVEL_PRESETS.high;
      const rasterized = await rasterizeAndCompressPdf(
        arrayBuffer,
        preset.scale,
        preset.quality,
        onProgress
      );
      if (rasterized.bytes.byteLength < bestBytes.byteLength) {
        bestBytes = rasterized.bytes;
      }
    }
  } else {
    // Balanced or Extreme preset
    const preset = LEVEL_PRESETS[level];
    const rasterized = await rasterizeAndCompressPdf(
      arrayBuffer,
      preset.scale,
      preset.quality,
      onProgress
    );
    if (rasterized.bytes.byteLength < bestBytes.byteLength) {
      bestBytes = rasterized.bytes;
    }
  }

  // Never return a file larger than the original upload
  if (bestBytes.byteLength >= originalSize) {
    bestBytes = new Uint8Array(arrayBuffer);
  }

  onProgress?.(100, "Compression complete!");

  const compressedSize = bestBytes.byteLength;
  const savedBytes = Math.max(0, originalSize - compressedSize);
  const savedPercent =
    originalSize > 0 ? Math.round((savedBytes / originalSize) * 100) : 0;
  const metTarget = targetKB ? compressedSize <= targetKB * 1000 : true;

  const safeArrayBuffer = new ArrayBuffer(bestBytes.byteLength);
  new Uint8Array(safeArrayBuffer).set(bestBytes);
  const blob = new Blob([safeArrayBuffer], { type: "application/pdf" });

  return {
    bytes: bestBytes,
    blob,
    filename: buildOutputFilename(file.name),
    originalSize,
    compressedSize,
    savedBytes,
    savedPercent,
    pageCount,
    metTarget,
  };
}