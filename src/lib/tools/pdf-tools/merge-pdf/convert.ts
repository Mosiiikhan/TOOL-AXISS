
import { PDFDocument } from "pdf-lib";
import { validatePdfFile, LIMITS } from "../shared/validation";
import { PdfToolError } from "../shared/types";
import {
  throwIfAborted,
  yieldToBrowser,
} from "../shared/utils";

export interface MergePdfOptions {
  signal?: AbortSignal;
  onProgress?: (progress: number) => void;
}

export interface MergePdfResult {
  blob: Blob;
  fileName: string;
  pageCount: number;
}

const MAX_PDF_FILES = 50;
const MAX_TOTAL_BYTES = 200 * 1024 * 1024;

export async function mergePdfs(
  files: File[],
  options: MergePdfOptions = {},
): Promise<MergePdfResult> {
  if (!files.length) {
    throw new PdfToolError(
      "empty",
      "Please select at least two PDF files.",
    );
  }

  if (files.length < 2) {
    throw new PdfToolError(
      "unsupported",
      "Please select at least two PDF files to merge.",
    );
  }

  if (files.length > MAX_PDF_FILES) {
    throw new PdfToolError(
      "too-many-files",
      `You can merge up to ${MAX_PDF_FILES} PDF files at a time.`,
    );
  }

  const totalBytes = files.reduce(
    (total, file) => total + file.size,
    0,
  );

  if (totalBytes > MAX_TOTAL_BYTES) {
    throw new PdfToolError(
      "too-large",
      "The combined PDF file size exceeds the 200 MB limit.",
    );
  }

  const outputPdf = await PDFDocument.create();
  let totalPages = 0;

  try {
    for (let index = 0; index < files.length; index++) {
      throwIfAborted(options.signal);

      const file = files[index];

      await validatePdfFile(file);

      let sourcePdf: PDFDocument;

      try {
        const buffer = await file.arrayBuffer();

        sourcePdf = await PDFDocument.load(buffer, {
          ignoreEncryption: false,
        });
      } catch {
        throw new PdfToolError(
          "invalid-pdf",
          `Could not open "${file.name}". The PDF may be corrupted or password-protected.`,
        );
      }

      const pageCount = sourcePdf.getPageCount();

      if (pageCount === 0) {
        throw new PdfToolError(
          "invalid-pdf",
          `"${file.name}" does not contain any pages.`,
        );
      }

      if (totalPages + pageCount > LIMITS.maxPdfPages) {
        throw new PdfToolError(
          "too-many-pages",
          `The merged PDF cannot contain more than ${LIMITS.maxPdfPages} pages.`,
        );
      }

      const copiedPages = await outputPdf.copyPages(
        sourcePdf,
        sourcePdf.getPageIndices(),
      );

      for (const page of copiedPages) {
        throwIfAborted(options.signal);
        outputPdf.addPage(page);
      }

      totalPages += pageCount;

      options.onProgress?.(
        Math.round(((index + 1) / files.length) * 90),
      );

      await yieldToBrowser();
    }

    throwIfAborted(options.signal);

    const pdfBytes = await outputPdf.save();

    throwIfAborted(options.signal);

    const pdfArrayBuffer = new ArrayBuffer(pdfBytes.byteLength);
    new Uint8Array(pdfArrayBuffer).set(pdfBytes);

    const blob = new Blob([pdfArrayBuffer], {
      type: "application/pdf",
    });

    options.onProgress?.(100);

    return {
      blob,
      fileName: "toolaxiis-merged.pdf",
      pageCount: totalPages,
    };
  } catch (error) {
    if (
      error instanceof PdfToolError ||
      (error instanceof Error && error.name === "AbortError")
    ) {
      throw error;
    }

    throw new PdfToolError(
      "conversion-failed",
      "Could not merge these PDF files. Please check the files and try again.",
    );
  }
}
