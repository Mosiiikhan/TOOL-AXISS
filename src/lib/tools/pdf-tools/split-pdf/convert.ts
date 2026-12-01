
import { PDFDocument } from "pdf-lib";
import { validatePdfFile, LIMITS } from "../shared/validation";
import { PdfToolError } from "../shared/types";
import {
  baseName,
  throwIfAborted,
  yieldToBrowser,
} from "../shared/utils";

export type SplitPdfMode =
  | "extract"
  | "every-page"
  | "ranges";

export interface SplitPdfOptions {
  mode?: SplitPdfMode;
  pages?: string;
  ranges?: string;
  signal?: AbortSignal;
  onProgress?: (progress: number) => void;
}

export interface SplitPdfFileResult {
  blob: Blob;
  fileName: string;
  pageCount: number;
  pageNumbers: number[];
}

export interface SplitPdfResult {
  files: SplitPdfFileResult[];
  totalPages: number;
}

function parsePageSelection(
  input: string,
  totalPages: number,
): number[] {
  const parts = input.split(",").map((part) => part.trim());

  if (!input.trim() || parts.some((part) => !part)) {
    throw new PdfToolError(
      "invalid-pdf",
      "Enter valid page numbers, for example: 1,3,5-8.",
    );
  }

  const selected: number[] = [];

  for (const part of parts) {
    const match = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);

    if (!match) {
      throw new PdfToolError(
        "invalid-pdf",
        `Invalid page selection: "${part}".`,
      );
    }

    const start = Number(match[1]);
    const end = match[2] ? Number(match[2]) : start;

    if (
      start < 1 ||
      end < 1 ||
      start > totalPages ||
      end > totalPages ||
      start > end
    ) {
      throw new PdfToolError(
        "invalid-pdf",
        `Page selection "${part}" is outside the valid range (1-${totalPages}).`,
      );
    }

    for (let page = start; page <= end; page++) {
      if (selected.includes(page)) {
        throw new PdfToolError(
          "invalid-pdf",
          `Page ${page} was selected more than once.`,
        );
      }

      selected.push(page);
    }
  }

  return selected;
}

function parsePageRanges(
  input: string,
  totalPages: number,
): number[][] {
  const parts = input.split(",").map((part) => part.trim());

  if (!input.trim() || parts.some((part) => !part)) {
    throw new PdfToolError(
      "invalid-pdf",
      "Enter valid page ranges, for example: 1-3,4-7,8-10.",
    );
  }

  const ranges: number[][] = [];
  const usedPages = new Set<number>();

  for (const part of parts) {
    const match = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);

    if (!match) {
      throw new PdfToolError(
        "invalid-pdf",
        `Invalid page range: "${part}".`,
      );
    }

    const start = Number(match[1]);
    const end = match[2] ? Number(match[2]) : start;

    if (
      start < 1 ||
      end < 1 ||
      start > totalPages ||
      end > totalPages ||
      start > end
    ) {
      throw new PdfToolError(
        "invalid-pdf",
        `Page range "${part}" is outside the valid range (1-${totalPages}).`,
      );
    }

    const group: number[] = [];

    for (let page = start; page <= end; page++) {
      if (usedPages.has(page)) {
        throw new PdfToolError(
          "invalid-pdf",
          `Page ${page} appears in more than one range.`,
        );
      }

      usedPages.add(page);
      group.push(page);
    }

    ranges.push(group);
  }

  return ranges;
}

async function createPdfFromPages(
  sourcePdf: PDFDocument,
  pageNumbers: number[],
  fileName: string,
  signal?: AbortSignal,
): Promise<SplitPdfFileResult> {
  throwIfAborted(signal);

  const outputPdf = await PDFDocument.create();

  const copiedPages = await outputPdf.copyPages(
    sourcePdf,
    pageNumbers.map((page) => page - 1),
  );

  for (const page of copiedPages) {
    throwIfAborted(signal);
    outputPdf.addPage(page);
  }

  const pdfBytes = await outputPdf.save();

  throwIfAborted(signal);

  const pdfArrayBuffer = new ArrayBuffer(pdfBytes.byteLength);
  new Uint8Array(pdfArrayBuffer).set(pdfBytes);

  const blob = new Blob([pdfArrayBuffer], {
    type: "application/pdf",
  });

  return {
    blob,
    fileName,
    pageCount: pageNumbers.length,
    pageNumbers,
  };
}

export async function splitPdf(
  file: File,
  options: SplitPdfOptions = {},
): Promise<SplitPdfResult> {
  await validatePdfFile(file);
  throwIfAborted(options.signal);

  let sourcePdf: PDFDocument;

  try {
    const buffer = await file.arrayBuffer();

    sourcePdf = await PDFDocument.load(buffer, {
      ignoreEncryption: false,
    });
  } catch {
    throw new PdfToolError(
      "invalid-pdf",
      "Could not open this PDF. It may be corrupted or password-protected.",
    );
  }

  const totalPages = sourcePdf.getPageCount();

  if (totalPages === 0) {
    throw new PdfToolError(
      "invalid-pdf",
      "This PDF does not contain any pages.",
    );
  }

  if (totalPages > LIMITS.maxPdfPages) {
    throw new PdfToolError(
      "too-many-pages",
      `PDF cannot contain more than ${LIMITS.maxPdfPages} pages.`,
    );
  }

  const mode = options.mode ?? "extract";
  const base = baseName(file.name);

  let pageGroups: number[][];
  let fileNames: string[];

  if (mode === "extract") {
    const pages = parsePageSelection(
      options.pages ?? "",
      totalPages,
    );

    pageGroups = [pages];
    fileNames = [`${base}-extracted-pages.pdf`];
  } else if (mode === "every-page") {
    pageGroups = Array.from(
      { length: totalPages },
      (_, index) => [index + 1],
    );

    const width = String(totalPages).length;

    fileNames = pageGroups.map(
      (_, index) =>
        `${base}-page-${String(index + 1).padStart(width, "0")}.pdf`,
    );
  } else if (mode === "ranges") {
    pageGroups = parsePageRanges(
      options.ranges ?? "",
      totalPages,
    );

    fileNames = pageGroups.map((group) => {
      const first = group[0];
      const last = group[group.length - 1];

      return first === last
        ? `${base}-page-${first}.pdf`
        : `${base}-pages-${first}-${last}.pdf`;
    });
  } else {
    throw new PdfToolError(
      "unsupported",
      "Unsupported PDF split mode.",
    );
  }

  const results: SplitPdfFileResult[] = [];

  try {
    for (let index = 0; index < pageGroups.length; index++) {
      throwIfAborted(options.signal);

      const result = await createPdfFromPages(
        sourcePdf,
        pageGroups[index],
        fileNames[index],
        options.signal,
      );

      results.push(result);

      options.onProgress?.(
        Math.round(((index + 1) / pageGroups.length) * 100),
      );

      await yieldToBrowser();
    }

    throwIfAborted(options.signal);

    return {
      files: results,
      totalPages,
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
      "Could not split this PDF. Please check the file and try again.",
    );
  }
}
