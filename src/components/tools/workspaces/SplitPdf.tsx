"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import Button from "@/components/ui/Button";
import type { WorkspaceProps } from "@/lib/tools/types";
import { loadPdfJs } from "@/lib/tools/pdf-tools/shared/pdfjs";
import {
  validatePdfFile,
  LIMITS,
  PdfToolError,
} from "@/lib/tools/pdf-tools";
import { downloadBlob, formatBytes } from "@/lib/tools/utils";

type Mode = "select" | "every" | "ranges";

type PageThumb = {
  thumbnail: string;
  width: number;
  height: number;
};

type Group = { indexes: number[] };

type SplitOutput = {
  fileName: string;
  blob: Blob;
  pageCount: number;
};

type SplitResult = {
  files: SplitOutput[];
  totalPages: number;
};

const MAX_PAGES = LIMITS.maxPdfPages;
const THUMB_SCALE = 0.45;

// Static class names so Tailwind can see them
const GROUP_STYLES = [
  { border: "border-blue-500", badge: "bg-blue-600", soft: "bg-blue-50" },
  { border: "border-emerald-500", badge: "bg-emerald-600", soft: "bg-emerald-50" },
  { border: "border-amber-500", badge: "bg-amber-600", soft: "bg-amber-50" },
  { border: "border-violet-500", badge: "bg-violet-600", soft: "bg-violet-50" },
  { border: "border-rose-500", badge: "bg-rose-600", soft: "bg-rose-50" },
  { border: "border-cyan-500", badge: "bg-cyan-600", soft: "bg-cyan-50" },
];

const uidless = (n: number) => n;

/* -------------------------------------------------------------------
 * PDF helpers
 * ----------------------------------------------------------------- */

async function renderAllPages(
  file: File,
  scale: number,
  onProgress: (done: number, total: number) => void,
) {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());

  const loadingTask = pdfjs.getDocument({ data });
  const pdfDocument = await loadingTask.promise;

  try {
    const total = pdfDocument.numPages;

    if (total > MAX_PAGES) {
      throw new PdfToolError(
        "too-many-pages",
        `Maximum ${MAX_PAGES} pages are supported.`,
      );
    }

    const result: PageThumb[] = [];

    for (let n = 1; n <= total; n++) {
      const page = await pdfDocument.getPage(n);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      if (!context) throw new Error("Could not render PDF page.");

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      await page.render({ canvasContext: context, viewport, canvas })
        .promise;

      const base = page.getViewport({ scale: 1 });

      result.push({
        thumbnail: canvas.toDataURL("image/jpeg", 0.75),
        width: base.width,
        height: base.height,
      });

      page.cleanup();
      onProgress(n, total);
    }

    return result;
  } finally {
    await loadingTask.destroy();
  }
}

// Bigger render for the preview window
async function renderOnePage(file: File, pageNumber: number, scale: number) {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());

  const loadingTask = pdfjs.getDocument({ data });
  const pdfDocument = await loadingTask.promise;

  try {
    const page = await pdfDocument.getPage(pageNumber);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) throw new Error("Could not render PDF page.");

    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);

    await page.render({ canvasContext: context, viewport, canvas }).promise;

    return canvas.toDataURL("image/jpeg", 0.9);
  } finally {
    await loadingTask.destroy();
  }
}

// "1,3,5-8" -> [0,2,4,5,6,7]
function parsePageList(input: string, total: number) {
  const tokens = input
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);

  if (!tokens.length) {
    throw new Error("Type page numbers first, for example 1,3,5-8.");
  }

  const set = new Set<number>();

  for (const token of tokens) {
    const match = token.match(/^(\d+)(?:\s*-\s*(\d+))?$/);

    if (!match) {
      throw new Error(`"${token}" is not a valid page number or range.`);
    }

    const start = Number(match[1]);
    const end = match[2] ? Number(match[2]) : start;

    if (start < 1 || end < 1 || start > total || end > total) {
      throw new Error(
        `"${token}" is out of range. This PDF has ${total} pages.`,
      );
    }

    if (start > end) {
      throw new Error(
        `Range "${token}" is backwards. Use ${end}-${start} instead.`,
      );
    }

    for (let n = start; n <= end; n++) set.add(n - 1);
  }

  return set;
}

export default function SplitPdf(_props: WorkspaceProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const lastClickedRef = useRef<number | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PageThumb[]>([]);

  const [mode, setMode] = useState<Mode>("select");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [cuts, setCuts] = useState<Set<number>>(new Set());
  const [separate, setSeparate] = useState(false);

  const [listInput, setListInput] = useState("");
  const [everyN, setEveryN] = useState("2");

  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const [result, setResult] = useState<SplitResult | null>(null);

  const [preview, setPreview] = useState<{
    index: number;
    src: string | null;
  } | null>(null);

  /* ---------------------------------------------------------------
   * Split plan
   * ------------------------------------------------------------- */

  const groups = useMemo<Group[]>(() => {
    if (!pages.length) return [];

    if (mode === "every") {
      return pages.map((_, i) => ({ indexes: [i] }));
    }

    if (mode === "select") {
      const indexes = [...selected].sort((a, b) => a - b);

      if (!indexes.length) return [];

      return separate
        ? indexes.map((i) => ({ indexes: [i] }))
        : [{ indexes }];
    }

    const out: Group[] = [];
    let current: number[] = [];

    pages.forEach((_, i) => {
      current.push(i);

      if (cuts.has(i) || i === pages.length - 1) {
        out.push({ indexes: current });
        current = [];
      }
    });

    return out;
  }, [pages, mode, selected, cuts, separate]);

  // For ranges / every mode: which file each page belongs to
  const pageGroup = useMemo(() => {
    const map: number[] = Array.from({ length: pages.length }, () => -1);

    if (mode === "select") return map;

    groups.forEach((group, g) => {
      group.indexes.forEach((i) => {
        map[i] = g;
      });
    });

    return map;
  }, [groups, pages.length, mode]);

  const summary = (() => {
    if (!pages.length) return "";

    if (mode === "select") {
      if (!selected.size) return "No pages selected yet";

      const count = selected.size;
      const pageWord = count === 1 ? "page" : "pages";

      return separate
        ? `${count} ${pageWord} selected → ${count} separate PDFs`
        : `${count} ${pageWord} selected → 1 PDF`;
    }

    if (mode === "every") {
      return `${pages.length} PDFs will be created, one per page`;
    }

    return groups.length === 1
      ? "No cut added yet. Tap ✂ between pages"
      : `${groups.length} PDFs will be created`;
  })();

  const canSplit =
    !busy &&
    groups.length > 0 &&
    !(mode === "ranges" && groups.length < 2);

  /* ---------------------------------------------------------------
   * Effects
   * ------------------------------------------------------------- */

  // Load the big preview image whenever the preview page changes
  useEffect(() => {
    if (!preview || !file) return;

    let cancelled = false;
    const index = preview.index;

    renderOnePage(file, index + 1, 1.4)
      .then((src) => {
        if (!cancelled) {
          setPreview((old) =>
            old && old.index === index ? { index, src } : old,
          );
        }
      })
      .catch(() => {
        if (!cancelled) setPreview(null);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview?.index, file]);

  // Keyboard controls for the preview window
  useEffect(() => {
    if (!preview) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);

      if (event.key === "ArrowRight") {
        setPreview((old) =>
          old && old.index < pages.length - 1
            ? { index: old.index + 1, src: null }
            : old,
        );
      }

      if (event.key === "ArrowLeft") {
        setPreview((old) =>
          old && old.index > 0 ? { index: old.index - 1, src: null } : old,
        );
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [preview, pages.length]);

  // Bring the result card into view
  useEffect(() => {
    if (result && result.files.length > 1) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [result]);

  /* ---------------------------------------------------------------
   * File handling
   * ------------------------------------------------------------- */

  const reset = () => {
    setFile(null);
    setPages([]);
    setSelected(new Set());
    setCuts(new Set());
    setSeparate(false);
    setMode("select");
    setListInput("");
    setEveryN("2");
    setResult(null);
    setError("");
    setProgress(0);
    setPreview(null);
    lastClickedRef.current = null;

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const selectFile = async (picked: File | undefined) => {
    if (!picked || busy) return;

    setError("");
    setResult(null);

    if (
      picked.type !== "application/pdf" &&
      !picked.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      return;
    }

    setBusy(true);
    setProgress(0);
    setStatus("Reading your PDF...");

    try {
      await validatePdfFile(picked);

      const rendered = await renderAllPages(
        picked,
        THUMB_SCALE,
        (done, total) => {
          setProgress(Math.round((done / total) * 100));
          setStatus(`Preparing page ${done} of ${total}...`);
        },
      );

      setFile(picked);
      setPages(rendered);
      setSelected(new Set());
      setCuts(new Set());
      setMode("select");
      setListInput("");
      setProgress(100);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not read this PDF. Please try another file.",
      );
    } finally {
      setBusy(false);
    }
  };

  /* ---------------------------------------------------------------
   * Selection helpers
   * ------------------------------------------------------------- */

  const changeMode = (next: Mode) => {
    setMode(next);
    setResult(null);
    setError("");
  };

  const togglePage = (index: number, shift: boolean) => {
    setResult(null);
    setError("");

    setSelected((old) => {
      const next = new Set(old);
      const last = lastClickedRef.current;

      if (shift && last !== null) {
        const from = Math.min(last, index);
        const to = Math.max(last, index);
        const turnOn = !old.has(index);

        for (let i = from; i <= to; i++) {
          if (turnOn) next.add(i);
          else next.delete(i);
        }
      } else if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }

      return next;
    });

    lastClickedRef.current = index;
  };

  const quickSelect = (kind: "all" | "none" | "odd" | "even" | "invert") => {
    setResult(null);
    setError("");

    setSelected((old) => {
      const next = new Set<number>();

      pages.forEach((_, i) => {
        if (kind === "all") next.add(i);
        if (kind === "odd" && i % 2 === 0) next.add(i);
        if (kind === "even" && i % 2 === 1) next.add(i);
        if (kind === "invert" && !old.has(i)) next.add(i);
      });

      return next;
    });
  };

  const applyTypedPages = () => {
    try {
      setSelected(parsePageList(listInput, pages.length));
      setError("");
      setResult(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid page numbers.");
    }
  };

  const toggleCut = (index: number) => {
    setResult(null);
    setError("");

    setCuts((old) => {
      const next = new Set(old);

      if (next.has(index)) next.delete(index);
      else next.add(index);

      return next;
    });
  };

  const applyEveryN = () => {
    const n = Math.floor(Number(everyN));

    if (!Number.isFinite(n) || n < 1) {
      setError("Enter a number of pages, for example 2.");
      return;
    }

    const next = new Set<number>();

    for (let i = 0; i < pages.length - 1; i++) {
      if ((i + 1) % n === 0) next.add(i);
    }

    setCuts(next);
    setError("");
    setResult(null);
  };

  /* ---------------------------------------------------------------
   * Split
   * ------------------------------------------------------------- */

  const fileLabel = (group: Group) => {
    const first = group.indexes[0] + 1;
    const last = group.indexes[group.indexes.length - 1] + 1;

    if (group.indexes.length === 1) return `${first}`;

    const contiguous = group.indexes.every(
      (value, i) => i === 0 || value === group.indexes[i - 1] + 1,
    );

    return contiguous ? `${first}-${last}` : "selected";
  };

  const runSplit = async () => {
    if (!file || !canSplit) return;

    setBusy(true);
    setProgress(0);
    setStatus("Splitting your PDF...");
    setError("");
    setResult(null);

    try {
      const source = await PDFDocument.load(await file.arrayBuffer());

      const base = file.name.replace(/\.pdf$/i, "").trim() || "document";

      const used = new Set<string>();
      const outputs: SplitOutput[] = [];

      for (let g = 0; g < groups.length; g++) {
        const group = groups[g];
        const output = await PDFDocument.create();

        const copied = await output.copyPages(source, group.indexes);
        copied.forEach((page) => output.addPage(page));

        const bytes = await output.save();

        const blob = new Blob([bytes as BlobPart], {
          type: "application/pdf",
        });

        const label = fileLabel(group);

        let fileName =
          mode === "select" && !separate
            ? `${base}-selected-pages.pdf`
            : group.indexes.length === 1
              ? `${base}-page-${label}.pdf`
              : `${base}-pages-${label}.pdf`;

        if (used.has(fileName)) {
          fileName = fileName.replace(/\.pdf$/, `-${g + 1}.pdf`);
        }

        used.add(fileName);

        outputs.push({ fileName, blob, pageCount: group.indexes.length });

        setProgress(Math.round(((g + 1) / groups.length) * 100));
        setStatus(`Creating file ${g + 1} of ${groups.length}...`);

        // Let the browser paint the progress bar
        await new Promise((resolve) => window.setTimeout(resolve, 0));
      }

      setResult({ files: outputs, totalPages: pages.length });
      setProgress(100);

      if (outputs.length === 1) {
        setStatus("Download Started");
        downloadBlob(outputs[0].blob, outputs[0].fileName);
      } else {
        setStatus("Split complete");
      }

      await new Promise((resolve) => window.setTimeout(resolve, 900));
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not split this PDF. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  const downloadAll = () => {
    if (!result) return;

    result.files.forEach((item, index) => {
      window.setTimeout(() => {
        downloadBlob(item.blob, item.fileName);
      }, index * 350);
    });
  };

  /* ---------------------------------------------------------------
   * Render
   * ------------------------------------------------------------- */

  const modes: { id: Mode; title: string; short: string; hint: string }[] = [
    {
      id: "select",
      title: "Extract pages",
      short: "Extract pages",
      hint: "Tap the pages you want to keep. Hold Shift and tap to select a whole run of pages.",
    },
    {
      id: "every",
      title: "Split every page",
      short: "Every page",
      hint: "Every page will be saved as its own PDF. Nothing to select.",
    },
    {
      id: "ranges",
      title: "Cut into parts",
      short: "Cut into parts",
      hint: "Tap the ✂ button between two pages to cut there. Each coloured part becomes its own PDF.",
    },
  ];

  const activeMode = modes.find((item) => item.id === mode)!;

  const chipClass =
    "shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-sm";

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        disabled={busy}
        onChange={(event) => {
          void selectFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      {/* Loading and progress overlay */}
      {busy && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/50 p-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto mb-5 size-14 animate-spin rounded-full border-4 border-slate-200 border-t-brand-600" />

            <h3 className="text-lg font-bold text-slate-900">
              {status || "Working on your PDF..."}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Please keep this tab open while processing.
            </p>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-brand-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-2 text-sm font-semibold text-brand-700">
              {progress}%
            </p>
          </div>
        </div>
      )}

      {/* Upload area (only before a PDF is chosen) */}
      {!file && (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setDragging(false);
            }
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            void selectFile(event.dataTransfer.files[0]);
          }}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
            dragging
              ? "border-brand-500 bg-brand-200"
              : "border-brand-400 bg-brand-100 hover:bg-brand-200"
          }`}
        >
          <span className="grid size-16 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
            <svg
              viewBox="0 0 24 24"
              className="size-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M12 18v-6m-3 3 3-3 3 3" />
            </svg>
          </span>

          <h3 className="mt-5 font-display text-xl font-bold text-brand-900">
            Drop your PDF file here
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            or choose a PDF from your device
          </p>

          <Button
            type="button"
            size="lg"
            className="mt-6"
            onClick={() => fileInputRef.current?.click()}
          >
            Choose PDF file
          </Button>

          <p className="mt-4 text-xs text-slate-500">
            PDF files only · Maximum 100 MB
          </p>
        </div>
      )}

      {/* Split workspace */}
      {file && pages.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* File header */}
          <div className="flex items-center gap-3 border-b p-3 sm:p-4">
            <div className="flex h-14 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-white">
              <img
                src={pages[0].thumbnail}
                alt="Preview of the first PDF page"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {file.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {pages.length} {pages.length === 1 ? "page" : "pages"} ·{" "}
                {formatBytes(file.size)}
              </p>
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={reset}
              className="shrink-0 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50 sm:text-sm"
            >
              Change file
            </button>
          </div>

          {/* Mode tabs */}
          <div className="flex gap-1.5 overflow-x-auto border-b bg-slate-50 p-2 sm:p-3">
            {modes.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => changeMode(item.id)}
                className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
                  mode === item.id
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.short}
              </button>
            ))}
          </div>

          {/* Hint + tools for the active mode */}
          <div className="space-y-3 border-b p-3 sm:p-4">
            <p className="text-sm text-slate-600">{activeMode.hint}</p>

            {mode === "select" && (
              <>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  <button type="button" className={chipClass} onClick={() => quickSelect("all")}>
                    Select all
                  </button>
                  <button type="button" className={chipClass} onClick={() => quickSelect("none")}>
                    Clear
                  </button>
                  <button type="button" className={chipClass} onClick={() => quickSelect("odd")}>
                    Odd pages
                  </button>
                  <button type="button" className={chipClass} onClick={() => quickSelect("even")}>
                    Even pages
                  </button>
                  <button type="button" className={chipClass} onClick={() => quickSelect("invert")}>
                    Invert
                  </button>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 gap-2">
                    <input
                      type="text"
                      value={listInput}
                      onChange={(event) => setListInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") applyTypedPages();
                      }}
                      placeholder="Or type pages, e.g. 1,3,5-8"
                      className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />

                    <button
                      type="button"
                      onClick={applyTypedPages}
                      className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Apply
                    </button>
                  </div>

                  <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={separate}
                      onChange={(event) => {
                        setSeparate(event.target.checked);
                        setResult(null);
                      }}
                      className="size-4 accent-brand-600"
                    />
                    Save each selected page as a separate PDF
                  </label>
                </div>
              </>
            )}

            {mode === "ranges" && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-slate-700">
                  Quick cut: every
                </span>

                <input
                  type="number"
                  min={1}
                  value={everyN}
                  onChange={(event) => setEveryN(event.target.value)}
                  className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                />

                <span className="text-sm font-medium text-slate-700">pages</span>

                <button type="button" className={chipClass} onClick={applyEveryN}>
                  Apply
                </button>

                <button
                  type="button"
                  className={chipClass}
                  onClick={() => {
                    setCuts(new Set());
                    setResult(null);
                  }}
                >
                  Remove all cuts
                </button>
              </div>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-800"
            >
              {error}
            </div>
          )}

          {/* Page grid */}
          <div className="max-h-[70vh] overflow-y-auto bg-slate-100 p-4 pr-8 sm:p-6 sm:pr-10">
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {pages.map((page, index) => {
                const isSelected = mode === "select" && selected.has(index);
                const g = pageGroup[index];
                const style = g >= 0 ? GROUP_STYLES[g % GROUP_STYLES.length] : null;

                const borderClass = isSelected
                  ? "border-brand-600 ring-2 ring-brand-300"
                  : style
                    ? `${style.border} border-2`
                    : "border-slate-200";

                return (
                  <div key={uidless(index)} className="relative">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={(event) => {
                        if (mode === "select") {
                          togglePage(index, event.shiftKey);
                        } else {
                          setPreview({ index, src: null });
                        }
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          if (mode === "select") togglePage(index, event.shiftKey);
                          else setPreview({ index, src: null });
                        }
                      }}
                      className={`relative cursor-pointer rounded-xl border bg-white p-2 shadow-sm transition hover:shadow-md ${borderClass} ${
                        isSelected ? "bg-brand-50" : style ? style.soft : ""
                      }`}
                    >
                      <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-md bg-white">
                        <img
                          src={page.thumbnail}
                          alt={`Page ${index + 1}`}
                          className="max-h-full max-w-full object-contain"
                          draggable={false}
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">
                          Page {index + 1}
                        </span>

                        {style && (
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold text-white ${style.badge}`}
                          >
                            File {g + 1}
                          </span>
                        )}
                      </div>

                      {isSelected && (
                        <span className="absolute left-3 top-3 grid size-6 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white shadow">
                          ✓
                        </span>
                      )}

                      {/* Preview button */}
                      <button
                        type="button"
                        aria-label={`Preview page ${index + 1}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          setPreview({ index, src: null });
                        }}
                        className="absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-white/95 text-sm shadow hover:bg-white"
                      >
                        ⤢
                      </button>
                    </div>

                    {/* Cut button between pages */}
                    {mode === "ranges" && index < pages.length - 1 && (
                      <button
                        type="button"
                        title={
                          cuts.has(index)
                            ? "Remove cut"
                            : `Cut between page ${index + 1} and ${index + 2}`
                        }
                        aria-label={`Cut after page ${index + 1}`}
                        onClick={() => toggleCut(index)}
                        className={`absolute -right-[26px] top-1/2 z-10 grid size-7 -translate-y-1/2 place-items-center rounded-full border text-sm shadow transition ${
                          cuts.has(index)
                            ? "border-brand-600 bg-brand-600 text-white"
                            : "border-slate-300 bg-white text-slate-500 hover:border-brand-500 hover:text-brand-600"
                        }`}
                      >
                        ✂
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky action bar */}
          <div className="sticky bottom-0 z-30 flex flex-wrap items-center justify-between gap-3 border-t bg-white/95 p-3 backdrop-blur sm:p-4">
            <p className="min-w-0 flex-1 text-sm font-semibold text-slate-700">
              {summary}
            </p>

            <button
              type="button"
              disabled={!canSplit}
              onClick={() => void runSplit()}
              className="w-full rounded-xl bg-brand-600 px-8 py-3 text-base font-bold text-white shadow-md transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              Split PDF ↓
            </button>
          </div>
        </section>
      )}

      {/* Error when no PDF is loaded yet */}
      {error && !file && (
        <div
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800"
        >
          {error}
        </div>
      )}

      {/* Results */}
      {result && (
        <section
          ref={resultRef}
          className="rounded-2xl border border-green-200 bg-green-50 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-full bg-green-100 text-green-700">
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 4 4L19 6" />
              </svg>
            </div>

            <div>
              <h3 className="font-bold text-green-900">
                {result.files.length === 1
                  ? "Your PDF download has started!"
                  : "PDF split successfully"}
              </h3>
              <p className="mt-1 text-sm text-green-800">
                Created {result.files.length}{" "}
                {result.files.length === 1 ? "PDF file" : "PDF files"} from a
                document containing {result.totalPages} pages.
              </p>
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            className="mt-5 w-full"
            onClick={downloadAll}
          >
            {result.files.length === 1
              ? "Download PDF Again"
              : "Download all files"}
          </Button>

          <div className="mt-4 space-y-2">
            {result.files.map((item) => (
              <div
                key={item.fileName}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-green-200 bg-white p-3"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {item.fileName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.pageCount} {item.pageCount === 1 ? "page" : "pages"} ·{" "}
                    {formatBytes(item.blob.size)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => downloadBlob(item.blob, item.fileName)}
                  className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Download
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setResult(null)}
            className="mt-4 w-full text-sm font-semibold text-green-800 hover:underline"
          >
            Split again
          </button>
        </section>
      )}

      {/* Page preview window */}
      {preview && (
        <div
          className="fixed inset-0 z-[110] flex flex-col bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setPreview(null)}
        >
          <div
            className="mx-auto mb-3 flex w-full max-w-3xl items-center justify-between gap-2 text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="text-sm font-semibold">
              Page {preview.index + 1} of {pages.length}
            </span>

            <div className="flex items-center gap-2">
              {mode === "select" && (
                <button
                  type="button"
                  onClick={() => togglePage(preview.index, false)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                    selected.has(preview.index)
                      ? "bg-white text-slate-900"
                      : "bg-brand-600 text-white"
                  }`}
                >
                  {selected.has(preview.index) ? "✓ Selected" : "Select page"}
                </button>
              )}

              <button
                type="button"
                disabled={preview.index === 0}
                onClick={() =>
                  setPreview({ index: preview.index - 1, src: null })
                }
                className="rounded-lg bg-white/15 px-3 py-1.5 text-sm font-semibold disabled:opacity-30"
              >
                ←
              </button>

              <button
                type="button"
                disabled={preview.index >= pages.length - 1}
                onClick={() =>
                  setPreview({ index: preview.index + 1, src: null })
                }
                className="rounded-lg bg-white/15 px-3 py-1.5 text-sm font-semibold disabled:opacity-30"
              >
                →
              </button>

              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-lg bg-white/15 px-3 py-1.5 text-sm font-semibold"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-auto"
            onClick={(event) => event.stopPropagation()}
          >
            {preview.src ? (
              <img
                src={preview.src}
                alt={`Page ${preview.index + 1}`}
                className="max-h-full max-w-full rounded-lg bg-white object-contain shadow-2xl"
              />
            ) : (
              <div className="size-12 animate-spin rounded-full border-4 border-white/30 border-t-white" />
            )}
          </div>
        </div>
      )}

      <p className="text-center text-xs leading-5 text-slate-500">
        Your PDF is processed locally in your browser. It is not uploaded to a
        server.
      </p>
    </div>
  );
}