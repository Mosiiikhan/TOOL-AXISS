"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { WorkspaceProps } from "@/lib/tools/types";
import { loadPdfJs } from "@/lib/tools/pdf-tools/shared/pdfjs";
import {
  compressPdfFile,
  type CompressPdfResult,
  type PdfCompressionLevel,
} from "@/lib/tools/pdf-tools";
import { downloadBlob } from "@/lib/tools/utils";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  if (bytes < 1000) return `${bytes} B`;
  if (bytes < 1_000_000) return `${(bytes / 1000).toFixed(1)} KB`;
  return `${(bytes / 1_000_000).toFixed(2)} MB`;
}

const LEVEL_OPTIONS: Array<{
  id: PdfCompressionLevel;
  label: string;
  note: string;
}> = [
  {
    id: "extreme",
    label: "Smallest",
    note: "Smallest size. Pages are saved as images, so text cannot be selected.",
  },
  {
    id: "balanced",
    label: "Balanced",
    note: "Recommended. Pages are saved as images, so text cannot be selected.",
  },
  {
    id: "high",
    label: "Best quality",
    note: "Keeps text sharp when possible.",
  },
];

// Fixed target sizes in KB (only the ones smaller than the file are shown)
const FIXED_TARGETS = [100, 200, 500, 1000];

// Tool pages live under /tools/<slug>
const TOOLS_BASE = "/tools";

const SUGGESTED_TOOLS = [
  { name: "Merge PDF", text: "Combine PDFs into one", slug: "merge-pdf" },
  { name: "Split PDF", text: "Extract or separate pages", slug: "split-pdf" },
  { name: "PDF to JPG", text: "Convert pages to JPG images", slug: "pdf-to-jpg" },
  { name: "PDF to PNG", text: "Convert pages to PNG images", slug: "pdf-to-png" },
  { name: "Image to PDF", text: "Turn photos into a PDF", slug: "image-to-pdf" },
];

const kbLabel = (kb: number) => (kb >= 1000 ? `${kb / 1000} MB` : `${kb} KB`);

async function readPdfInfo(file: File) {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const task = pdfjs.getDocument({ data });
  const pdf = await task.promise;

  try {
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1.1 });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not render preview.");

    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);

    await page.render({ canvasContext: ctx, viewport, canvas }).promise;

    return {
      thumbnail: canvas.toDataURL("image/jpeg", 0.85),
      pageCount: pdf.numPages,
    };
  } finally {
    await task.destroy();
  }
}

// Number that counts up smoothly
function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      {shown}
      {suffix}
    </>
  );
}

export default function CompressPdf({ preset }: WorkspaceProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [info, setInfo] = useState<{
    thumbnail: string | null;
    pageCount: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [mode, setMode] = useState<"preset" | "target">(
    preset?.targetKB ? "target" : "preset",
  );
  const [level, setLevel] = useState<PdfCompressionLevel>(
    preset?.compressionLevel ?? "balanced",
  );
  const [targetKB, setTargetKB] = useState<string>(
    preset?.targetKB ? String(preset.targetKB) : "",
  );

  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shownProgress, setShownProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompressPdfResult | null>(null);

  const [revealed, setRevealed] = useState(false);
  const [downloadState, setDownloadState] = useState<
    "idle" | "working" | "done"
  >("idle");

  // Sync state if preset changes across dynamic routes
  useEffect(() => {
    if (preset?.targetKB) {
      setMode("target");
      setTargetKB(String(preset.targetKB));
    } else if (preset?.compressionLevel) {
      setMode("preset");
      setLevel(preset.compressionLevel);
    }
  }, [preset]);

  // Smooth progress: creeps forward while real progress catches up
  useEffect(() => {
    if (!isProcessing) return;

    const timer = window.setInterval(() => {
      setShownProgress((old) => {
        const target = Math.max(progress, old);
        const creep = Math.min(94, target + 1);
        return Math.max(progress, creep);
      });
    }, 120);

    return () => window.clearInterval(timer);
  }, [isProcessing, progress]);

  // Start the result animations a moment after the result appears
  useEffect(() => {
    if (!result) {
      setRevealed(false);
      return;
    }

    const timer = window.setTimeout(() => setRevealed(true), 80);
    return () => window.clearTimeout(timer);
  }, [result]);

  const originalKB = file ? file.size / 1000 : 0;
  const customKB = Number(targetKB);
  const customValid =
    mode === "target" && customKB >= 10 && customKB < originalKB;

  const fixedOptions = FIXED_TARGETS.filter((kb) => kb < originalKB);

  const canCompress =
    !!file && !isProcessing && (mode === "preset" || customValid);

  const handleSelectFile = async (selected: File | undefined | null) => {
    if (!selected) return;

    setError(null);
    setResult(null);
    setDownloadState("idle");

    const isPdf =
      selected.type === "application/pdf" ||
      selected.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Please select a valid PDF (.pdf) file.");
      return;
    }

    setFile(selected);
    setInfo(null);
    setTargetKB("");
    setMode("preset");

    try {
      const details = await readPdfInfo(selected);
      setInfo(details);
    } catch {
      // Preview is optional: compression can still work without it
      setInfo({ thumbnail: null, pageCount: 0 });
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    void handleSelectFile(e.dataTransfer.files?.[0]);
  };

  const handleCompress = async () => {
    if (!file || !canCompress) return;

    setError(null);
    setResult(null);
    setDownloadState("idle");
    setIsProcessing(true);
    setProgress(5);
    setShownProgress(5);
    setStatusText("Starting compression...");

    try {
      const compressed = await compressPdfFile(file, {
        level,
        targetKB: mode === "target" ? customKB : undefined,
        onProgress: (pct, msg) => {
          setProgress(pct);
          if (msg) setStatusText(msg);
        },
      });

      setShownProgress(100);
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      setResult(compressed);
    } catch (err) {
      console.error("PDF compression failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Could not compress this PDF. Please check if the file is password-protected or corrupted.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result || downloadState === "working") return;

    setDownloadState("working");
    downloadBlob(result.blob, result.filename);

    window.setTimeout(() => setDownloadState("done"), 500);
  };

  const handleReset = () => {
    setFile(null);
    setInfo(null);
    setResult(null);
    setError(null);
    setProgress(0);
    setShownProgress(0);
    setStatusText("");
    setTargetKB("");
    setMode("preset");
    setDownloadState("idle");

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const RING_R = 52;
  const RING_C = 2 * Math.PI * RING_R;
  const ringPct = revealed && result ? result.savedPercent : 0;
  const compressedRatio = result
    ? Math.max(3, (result.compressedSize / result.originalSize) * 100)
    : 100;

  return (
    <div className="space-y-6">
      {/* Privacy note */}
      <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-600 sm:text-sm">
        <svg
          viewBox="0 0 24 24"
          className="size-4 shrink-0 text-emerald-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        <span>
          Your file is compressed in your browser and is not uploaded to a
          server.
        </span>
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          void handleSelectFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {/* Loading overlay */}
      {isProcessing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto mb-5 size-14 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <h3 className="text-lg font-bold text-slate-900">
              Compressing your PDF...
            </h3>

            <p className="mt-2 min-h-5 text-sm text-slate-500">
              {statusText || "Processing..."}
            </p>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-200 ease-out"
                style={{ width: `${shownProgress}%` }}
              />
            </div>

            <p className="mt-2 text-sm font-semibold text-blue-700">
              {shownProgress}%
            </p>
          </div>
        </div>
      )}

      {/* Dropzone (only before a file is chosen) */}
      {!file && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition sm:p-10 ${
            isDragging
              ? "border-blue-600 bg-blue-50/60"
              : "border-slate-300 bg-slate-50/60 hover:border-blue-500 hover:bg-slate-50"
          }`}
        >
          <p className="text-base font-semibold text-slate-900">
            Drop your PDF here, or click to select a file
          </p>
          <p className="mt-1 text-sm text-slate-500">Supports PDF documents</p>
          <button
            type="button"
            className="mt-4 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Select PDF File
          </button>
        </div>
      )}

      {/* Selected file */}
      {file && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
            {/* Left: large preview */}
            <div className="flex flex-col items-center">
              <div className="flex h-64 w-full max-w-[240px] items-center justify-center rounded-xl bg-slate-100 p-3 sm:h-72 sm:max-w-[260px] lg:h-80">
                {info === null ? (
                  <div className="size-8 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
                ) : info.thumbnail ? (
                  <img
                    src={info.thumbnail}
                    alt={`Preview of ${file.name}`}
                    className="max-h-full max-w-full rounded bg-white object-contain shadow-md"
                  />
                ) : (
                  <span className="text-5xl text-red-500">▤</span>
                )}
              </div>

              <p className="mt-4 max-w-full truncate text-sm font-semibold text-slate-900">
                {file.name}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {info && info.pageCount > 0
                  ? `${info.pageCount} ${info.pageCount === 1 ? "page" : "pages"} · `
                  : ""}
                <strong>{formatBytes(file.size)}</strong>
              </p>

              <button
                type="button"
                onClick={handleReset}
                disabled={isProcessing}
                className="mt-3 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                Change file
              </button>
            </div>

            {/* Right: options or result */}
            <div className="min-w-0 space-y-6">
              {!result && (
                <>
                  {/* Target size (main option) */}
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Compress to a specific size
                    </h3>
                    <p className="mb-3 mt-1 text-xs text-slate-500">
                      Choose the size your form or email needs. Only sizes
                      smaller than your file are shown.
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {fixedOptions.map((kb) => {
                        const active =
                          mode === "target" && Number(targetKB) === kb;
                        return (
                          <button
                            key={kb}
                            type="button"
                            onClick={() => {
                              setMode("target");
                              setTargetKB(String(kb));
                            }}
                            className={`rounded-xl border-2 px-3 py-4 text-lg font-extrabold transition ${
                              active
                                ? "border-blue-600 bg-blue-600 text-white shadow-md"
                                : "border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50"
                            }`}
                          >
                            {kbLabel(kb)}
                          </button>
                        );
                      })}
                    </div>

                    <div
                      className={`mt-2.5 flex items-center gap-3 rounded-xl border-2 bg-white px-4 py-3 transition ${
                        mode === "target" &&
                        !fixedOptions.includes(Number(targetKB))
                          ? "border-blue-600"
                          : "border-slate-200"
                      }`}
                    >
                      <span className="text-sm font-semibold text-slate-600">
                        Custom size
                      </span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={10}
                        placeholder="e.g. 300"
                        value={targetKB}
                        onFocus={() => setMode("target")}
                        onChange={(e) => {
                          setMode("target");
                          setTargetKB(e.target.value);
                        }}
                        className="min-w-0 flex-1 bg-transparent text-right text-base font-bold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                      />
                      <span className="text-sm font-semibold text-slate-500">
                        KB
                      </span>
                    </div>

                    {fixedOptions.length === 0 && (
                      <p className="mt-2 text-xs text-slate-500">
                        This file is already small. Type a custom size below{" "}
                        {formatBytes(file.size)} to compress it further.
                      </p>
                    )}

                    {mode === "target" && targetKB !== "" && !customValid && (
                      <p className="mt-2 text-xs font-medium text-amber-700">
                        {customKB >= originalKB
                          ? `Pick a size smaller than your file (${formatBytes(file.size)}).`
                          : "Minimum target size is 10 KB."}
                      </p>
                    )}

                    <p className="mt-2 text-xs text-slate-500">
                      1 KB = 1,000 bytes. Very small targets may reduce page
                      sharpness.
                    </p>
                  </div>

                  {/* Quality level (secondary) */}
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-slate-900">
                      Or choose a quality level
                    </h3>

                    <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
                      {LEVEL_OPTIONS.map((opt) => {
                        const active = mode === "preset" && level === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setMode("preset");
                              setLevel(opt.id);
                            }}
                            className={`rounded-lg px-2 py-2.5 text-xs font-bold transition sm:text-sm ${
                              active
                                ? "bg-white text-blue-700 shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-2 min-h-5 text-xs text-slate-500">
                      {mode === "preset"
                        ? LEVEL_OPTIONS.find((opt) => opt.id === level)?.note
                        : "Quality level is not used while a target size is selected."}
                    </p>
                  </div>
                </>
              )}

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {/* Result */}
              {result && (
                <div className="space-y-5">
                  <div className="flex flex-col items-center gap-5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 sm:flex-row sm:gap-8 sm:p-5">
                    <div className="relative size-32 shrink-0 sm:size-36">
                      <svg
                        viewBox="0 0 120 120"
                        className="size-full -rotate-90"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r={RING_R}
                          fill="none"
                          stroke="#d1fae5"
                          strokeWidth="12"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r={RING_R}
                          fill="none"
                          stroke="#059669"
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeDasharray={RING_C}
                          strokeDashoffset={RING_C * (1 - ringPct / 100)}
                          style={{
                            transition:
                              "stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        />
                      </svg>

                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-extrabold text-emerald-700">
                          <CountUp value={result.savedPercent} suffix="%" />
                        </span>
                        <span className="text-xs font-semibold text-emerald-800">
                          saved
                        </span>
                      </div>
                    </div>

                    <div className="w-full min-w-0 flex-1 text-center sm:text-left">
                      <h3 className="text-lg font-bold text-emerald-900">
                        {result.savedBytes > 0
                          ? "Your PDF is compressed!"
                          : "Your PDF is already optimized"}
                      </h3>

                      <p className="mt-1 text-sm text-emerald-800">
                        {result.savedBytes > 0
                          ? `${formatBytes(result.originalSize)} → ${formatBytes(result.compressedSize)}`
                          : "We could not make it smaller, so the original size was kept."}
                      </p>

                      <div className="mt-4 space-y-2.5 text-left">
                        <div>
                          <div className="mb-1 flex justify-between text-xs font-medium text-slate-600">
                            <span>Original</span>
                            <span>{formatBytes(result.originalSize)}</span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded-full bg-white">
                            <div className="h-full w-full rounded-full bg-slate-400" />
                          </div>
                        </div>

                        <div>
                          <div className="mb-1 flex justify-between text-xs font-medium text-slate-600">
                            <span>Compressed</span>
                            <span>{formatBytes(result.compressedSize)}</span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded-full bg-white">
                            <div
                              className="h-full rounded-full bg-emerald-600"
                              style={{
                                width: `${revealed ? compressedRatio : 100}%`,
                                transition:
                                  "width 1s cubic-bezier(0.22, 1, 0.36, 1)",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {mode === "target" && !result.metTarget && (
                    <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                      This PDF could not be reduced all the way to{" "}
                      {kbLabel(customKB)} without losing readability. The
                      smallest clear version (
                      {formatBytes(result.compressedSize)}) is ready below.
                    </p>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Compress another PDF
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setDownloadState("idle");
                      }}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Try a different size
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action bar: stays visible at the bottom of the screen */}
          <div className="sticky bottom-0 z-20 -mx-4 -mb-4 mt-6 rounded-b-2xl border-t border-slate-200 bg-white/95 p-3 backdrop-blur sm:-mx-6 sm:-mb-6 sm:p-4">
            {!result ? (
              <button
                type="button"
                onClick={() => void handleCompress()}
                disabled={!canCompress}
                className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {mode === "target" && customValid
                  ? `Compress PDF to ${kbLabel(customKB)}`
                  : "Compress PDF"}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloadState === "working"}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base font-bold text-white shadow-md transition-all duration-300 ${
                  downloadState === "done"
                    ? "bg-emerald-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {downloadState === "working" && (
                  <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                )}

                {downloadState === "done" && (
                  <span className="grid size-6 place-items-center rounded-full bg-white text-sm text-emerald-700">
                    ✓
                  </span>
                )}

                {downloadState === "idle" &&
                  `Download Compressed PDF (${formatBytes(result.compressedSize)})`}
                {downloadState === "working" && "Downloading..."}
                {downloadState === "done" && "Downloaded!"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Suggested tools (after the result) */}
      {result && (
        <section>
          <h3 className="mb-3 text-base font-bold text-slate-900">
            Continue with another tool
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SUGGESTED_TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`${TOOLS_BASE}/${tool.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-md"
              >
                <p className="font-semibold text-slate-900 group-hover:text-blue-700">
                  {tool.name} →
                </p>
                <p className="mt-1 text-xs text-slate-500">{tool.text}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Helpful guide (useful on-page content for visitors and search engines) */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900">
          Which compression option should I choose?
        </h2>

        <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
          <p>
            <strong className="text-slate-800">Smallest</strong> gives the
            biggest reduction. It turns each page into a compressed image, so
            text in the result cannot be selected or searched. Use it when an
            upload form has a strict size limit.
          </p>
          <p>
            <strong className="text-slate-800">Balanced</strong> works the same
            way with a gentler setting, which keeps pages readable at a smaller
            size.
          </p>
          <p>
            <strong className="text-slate-800">Best quality</strong> first
            tries a light clean-up that keeps text sharp. If that saves very
            little, it compresses the pages more.
          </p>
          <p>
            Need an exact limit, such as 200 KB for a form? Choose a size or
            type your own. The tool tries several settings and stops at the
            first one that fits. If a file cannot reach the target without
            becoming unreadable, you get the smallest clear version instead.
          </p>
          <p>
            Files that are mostly text are often already small, so they may
            not shrink much. Scanned documents and PDFs with photos usually
            compress the most.
          </p>
        </div>
      </section>
    </div>
  );
}