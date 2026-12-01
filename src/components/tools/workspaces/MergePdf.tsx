"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { PDFDocument, StandardFonts, LineCapStyle, rgb } from "pdf-lib";
import type { WorkspaceProps } from "@/lib/tools/types";
import { loadPdfJs } from "@/lib/tools/pdf-tools/shared/pdfjs";
import {
  validatePdfFile,
  LIMITS,
  PdfToolError,
} from "@/lib/tools/pdf-tools";
import { downloadBlob, formatBytes } from "@/lib/tools/utils";

type Point = { x: number; y: number };

// All x, y, w, h values are fractions (0..1) of the page size.
// x, y is always the TOP-LEFT corner of the item.
type Annotation = {
  id: string;
  type:
    | "text"
    | "image"
    | "signature"
    | "draw"
    | "highlight"
    | "rectangle"
    | "line"
    | "note";
  x: number;
  y: number;
  w?: number;
  h?: number;
  text?: string;
  imageData?: string;
  imageType?: "png" | "jpg";
  points?: Point[];
};

type PdfFileItem = {
  id: string;
  file: File;
  thumbnail: string;
  pageCount: number;
};

type EditorPage = {
  id: string;
  file: File;
  pageNumber: number;
  thumbnail: string;
  width: number;
  height: number;
  annotations: Annotation[];
};

type Tool =
  | "select"
  | "text"
  | "image"
  | "signature"
  | "draw"
  | "highlight"
  | "rectangle"
  | "line"
  | "note";

const MAX_FILES = 50;
const MAX_TOTAL_BYTES = 200 * 1024 * 1024;
const MAX_PAGES = LIMITS.maxPdfPages;

const EDITOR_SCALE = 1.1;
const TEXT_SIZE = 18;
const SIGN_SIZE = 25;
const NOTE_SIZE = 9;

// Page height (in vh) used for the "fit to screen" size at 100% zoom
const FIT_HEIGHT_VH = 58;
const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2];

const uid = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

async function renderPdfPage(
  file: File,
  pageNumber: number,
  scale = 0.55,
) {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());

  const loadingTask = pdfjs.getDocument({ data });
  const pdfDocument = await loadingTask.promise;

  try {
    const page = await pdfDocument.getPage(pageNumber);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Could not render PDF page.");
    }

    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);

    await page.render({
      canvasContext: context,
      viewport,
      canvas,
    }).promise;

    const thumbnail = canvas.toDataURL("image/jpeg", 0.8);

    return {
      thumbnail,
      width: page.getViewport({ scale: 1 }).width,
      height: page.getViewport({ scale: 1 }).height,
      pageCount: pdfDocument.numPages,
    };
  } finally {
    await loadingTask.destroy();
  }
}

function dataUrlToBytes(dataUrl: string) {
  const base64 = dataUrl.split(",")[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

// Font size in "cqw" so text scales exactly with the page (WYSIWYG)
const fontSizeFor = (size: number, page: EditorPage) =>
  `${(size / page.width) * 100}cqw`;

export default function MergePdf(_props: WorkspaceProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const pageDragRef = useRef<number | null>(null);
  const fileDragRef = useRef<number | null>(null);

  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const thumbRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const scrollLockRef = useRef(0);

  const [files, setFiles] = useState<PdfFileItem[]>([]);
  const [pages, setPages] = useState<EditorPage[]>([]);
  const [selectedPage, setSelectedPage] = useState(0);
  const [zoom, setZoom] = useState(1);

  const [tool, setTool] = useState<Tool>("select");

  const [selected, setSelected] = useState<{
    pageId: string;
    id: string;
  } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [liveStroke, setLiveStroke] = useState<{
    pageId: string;
    points: Point[];
  } | null>(null);

  const [past, setPast] = useState<EditorPage[][]>([]);
  const [future, setFuture] = useState<EditorPage[][]>([]);

  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");

  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);

  const [result, setResult] = useState<Blob | null>(null);

  const totalBytes = files.reduce(
    (sum, item) => sum + item.file.size,
    0,
  );

  const currentPage = pages[selectedPage];

  /* ---------------------------------------------------------------
   * History (undo / redo)
   * ------------------------------------------------------------- */

  const commit = () => {
    setPast((old) => [...old.slice(-49), pages]);
    setFuture([]);
  };

  const undo = () => {
    if (!past.length) return;

    const previous = past[past.length - 1];

    setPast(past.slice(0, -1));
    setFuture((old) => [pages, ...old]);
    setPages(previous);
    setSelected(null);
    setEditingId(null);
    setSelectedPage((old) =>
      Math.max(0, Math.min(old, previous.length - 1)),
    );
    setResult(null);
  };

  const redo = () => {
    if (!future.length) return;

    const next = future[0];

    setFuture(future.slice(1));
    setPast((old) => [...old, pages]);
    setPages(next);
    setSelected(null);
    setEditingId(null);
    setSelectedPage((old) =>
      Math.max(0, Math.min(old, next.length - 1)),
    );
    setResult(null);
  };

  /* ---------------------------------------------------------------
   * Zoom
   * ------------------------------------------------------------- */

  const zoomIn = () => {
    const next = ZOOM_STEPS.find((step) => step > zoom + 0.001);
    if (next) setZoom(next);
  };

  const zoomOut = () => {
    const prev = [...ZOOM_STEPS]
      .reverse()
      .find((step) => step < zoom - 0.001);
    if (prev) setZoom(prev);
  };

  /* ---------------------------------------------------------------
   * Annotation helpers
   * ------------------------------------------------------------- */

  const addAnnotation = (pageId: string, annotation: Annotation) => {
    setPages((old) =>
      old.map((page) =>
        page.id === pageId
          ? {
              ...page,
              annotations: [...page.annotations, annotation],
            }
          : page,
      ),
    );
    setResult(null);
  };

  const updateAnnotation = (
    pageId: string,
    annotationId: string,
    patch: Partial<Annotation>,
  ) => {
    setPages((old) =>
      old.map((page) =>
        page.id === pageId
          ? {
              ...page,
              annotations: page.annotations.map((annotation) =>
                annotation.id === annotationId
                  ? { ...annotation, ...patch }
                  : annotation,
              ),
            }
          : page,
      ),
    );
    setResult(null);
  };

  const removeAnnotation = (
    pageId: string,
    annotationId: string,
    withHistory = true,
  ) => {
    if (withHistory) commit();

    setPages((old) =>
      old.map((page) =>
        page.id === pageId
          ? {
              ...page,
              annotations: page.annotations.filter(
                (annotation) => annotation.id !== annotationId,
              ),
            }
          : page,
      ),
    );

    setSelected((old) => (old?.id === annotationId ? null : old));
    setEditingId((old) => (old === annotationId ? null : old));
    setResult(null);
  };

  const trackPointer = (
    onMove: (event: PointerEvent) => void,
    onEnd?: () => void,
  ) => {
    const up = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      onEnd?.();
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  // Drag an existing item
  const startDrag = (
    event: ReactPointerEvent<Element>,
    page: EditorPage,
    annotation: Annotation,
  ) => {
    if (tool !== "select") return;

    event.stopPropagation();
    event.preventDefault();

    (document.activeElement as HTMLElement | null)?.blur?.();

    const canvas = event.currentTarget.closest(
      "[data-page-canvas]",
    ) as HTMLElement | null;

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const originX = annotation.x;
    const originY = annotation.y;

    const isDraw = annotation.type === "draw";
    const maxX = isDraw ? 1 : 1 - (annotation.w ?? 0.02);
    const maxY = isDraw ? 1 : 1 - (annotation.h ?? 0.02);
    const minX = isDraw ? -1 : 0;
    const minY = isDraw ? -1 : 0;

    setSelected({ pageId: page.id, id: annotation.id });
    setEditingId(null);

    let committed = false;

    trackPointer((ev) => {
      if (!committed) {
        commit();
        committed = true;
      }

      updateAnnotation(page.id, annotation.id, {
        x: clamp(
          originX + (ev.clientX - startX) / rect.width,
          minX,
          maxX,
        ),
        y: clamp(
          originY + (ev.clientY - startY) / rect.height,
          minY,
          maxY,
        ),
      });
    });
  };

  // Resize items that have a box (image, rectangle, highlight, line, note)
  const startResize = (
    event: ReactPointerEvent<Element>,
    page: EditorPage,
    annotation: Annotation,
  ) => {
    event.stopPropagation();
    event.preventDefault();

    const canvas = event.currentTarget.closest(
      "[data-page-canvas]",
    ) as HTMLElement | null;

    if (!canvas || annotation.w === undefined || annotation.h === undefined) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const originW = annotation.w;
    const originH = annotation.h;

    let committed = false;

    trackPointer((ev) => {
      if (!committed) {
        commit();
        committed = true;
      }

      const newW = clamp(
        originW + (ev.clientX - startX) / rect.width,
        0.03,
        1 - annotation.x,
      );

      if (annotation.type === "image") {
        const newH = (newW * originH) / originW;

        if (annotation.y + newH <= 1) {
          updateAnnotation(page.id, annotation.id, {
            w: newW,
            h: newH,
          });
        }

        return;
      }

      const newH = clamp(
        originH + (ev.clientY - startY) / rect.height,
        0.01,
        1 - annotation.y,
      );

      updateAnnotation(page.id, annotation.id, {
        w: newW,
        h: newH,
      });
    });
  };

  // Freehand drawing
  const startDraw = (
    event: ReactPointerEvent<HTMLDivElement>,
    pageIndex: number,
  ) => {
    if (tool !== "draw") return;

    const page = pages[pageIndex];
    if (!page) return;

    event.preventDefault();
    setSelectedPage(pageIndex);

    const rect = event.currentTarget.getBoundingClientRect();

    const toPoint = (clientX: number, clientY: number): Point => ({
      x: clamp((clientX - rect.left) / rect.width),
      y: clamp((clientY - rect.top) / rect.height),
    });

    let points: Point[] = [toPoint(event.clientX, event.clientY)];

    setLiveStroke({ pageId: page.id, points });

    trackPointer(
      (ev) => {
        const next = toPoint(ev.clientX, ev.clientY);
        const last = points[points.length - 1];

        if (Math.hypot(next.x - last.x, next.y - last.y) < 0.002) {
          return;
        }

        points = [...points, next];
        setLiveStroke({ pageId: page.id, points });
      },
      () => {
        setLiveStroke(null);

        if (points.length < 2) {
          points = [
            points[0],
            { x: points[0].x + 0.001, y: points[0].y },
          ];
        }

        commit();

        addAnnotation(page.id, {
          id: uid(),
          type: "draw",
          x: 0,
          y: 0,
          points,
        });
      },
    );
  };

  // Click on a page: place a new item or deselect
  const handleCanvasClick = (
    event: MouseEvent<HTMLDivElement>,
    pageIndex: number,
  ) => {
    const page = pages[pageIndex];
    if (!page) return;

    setSelectedPage(pageIndex);

    if (tool === "select") {
      setSelected(null);
      setEditingId(null);
      return;
    }

    if (tool === "image" || tool === "draw") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const px = clamp((event.clientX - rect.left) / rect.width);
    const py = clamp((event.clientY - rect.top) / rect.height);

    const id = uid();
    let annotation: Annotation;

    switch (tool) {
      case "text":
        annotation = {
          id,
          type: "text",
          x: Math.min(px, 0.9),
          y: Math.min(py, 0.95),
          text: "Text",
        };
        break;

      case "signature":
        annotation = {
          id,
          type: "signature",
          x: Math.min(px, 0.8),
          y: Math.min(py, 0.94),
          text: "Signature",
        };
        break;

      case "note": {
        const w = 0.25;
        const h = 0.08;
        annotation = {
          id,
          type: "note",
          x: Math.min(px, 1 - w),
          y: Math.min(py, 1 - h),
          w,
          h,
          text: "Note",
        };
        break;
      }

      case "highlight": {
        const w = 0.25;
        const h = 0.03;
        annotation = {
          id,
          type: "highlight",
          x: Math.min(px, 1 - w),
          y: Math.min(py, 1 - h),
          w,
          h,
        };
        break;
      }

      case "rectangle": {
        const w = 0.2;
        const h = 0.08;
        annotation = {
          id,
          type: "rectangle",
          x: Math.min(px, 1 - w),
          y: Math.min(py, 1 - h),
          w,
          h,
        };
        break;
      }

      case "line": {
        const w = 0.2;
        const h = 0.06;
        annotation = {
          id,
          type: "line",
          x: Math.min(px, 1 - w),
          y: Math.min(py, 1 - h),
          w,
          h,
        };
        break;
      }

      default:
        return;
    }

    commit();
    addAnnotation(page.id, annotation);

    setSelected({ pageId: page.id, id });

    if (
      annotation.type === "text" ||
      annotation.type === "signature" ||
      annotation.type === "note"
    ) {
      setEditingId(id);
    }

    setTool("select");
    setError("");
  };

  const finishEdit = (
    pageId: string,
    annotationId: string,
    value: string,
  ) => {
    setEditingId(null);

    if (!value.trim()) {
      removeAnnotation(pageId, annotationId, false);
    }
  };

  /* ---------------------------------------------------------------
   * Effects
   * ------------------------------------------------------------- */

  // Keyboard shortcuts: undo, redo, delete, escape
  useEffect(() => {
    if (!editorOpen) return;

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return;
      }

      const mod = event.ctrlKey || event.metaKey;
      const key = event.key.toLowerCase();

      if (mod && key === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
      } else if (mod && key === "y") {
        event.preventDefault();
        redo();
      } else if (
        (event.key === "Delete" || event.key === "Backspace") &&
        selected
      ) {
        event.preventDefault();
        removeAnnotation(selected.pageId, selected.id);
      } else if (event.key === "Escape") {
        setSelected(null);
        setEditingId(null);
        setTool("select");
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  });

  // Keep the active thumbnail visible in the sidebar (vertical on desktop,
  // horizontal strip on mobile)
  useEffect(() => {
    if (!editorOpen) return;

    const aside = sidebarRef.current;
    const thumb = thumbRefs.current[selectedPage];

    if (!aside || !thumb) return;

    const a = aside.getBoundingClientRect();
    const t = thumb.getBoundingClientRect();

    let dx = 0;
    let dy = 0;

    if (t.top < a.top + 8) dy = t.top - a.top - 8;
    else if (t.bottom > a.bottom - 8) dy = t.bottom - a.bottom + 8;

    if (t.left < a.left + 8) dx = t.left - a.left - 8;
    else if (t.right > a.right - 8) dx = t.right - a.right + 8;

    if (dx || dy) {
      aside.scrollBy({ left: dx, top: dy, behavior: "smooth" });
    }
  }, [selectedPage, editorOpen]);

  // Highlight the page that is currently visible while scrolling
  const syncSelectedFromScroll = () => {
    if (Date.now() < scrollLockRef.current) return;

    const root = scrollRef.current;
    if (!root) return;

    const rootRect = root.getBoundingClientRect();

    let best = 0;
    let bestVisible = -1;

    pageRefs.current.forEach((element, index) => {
      if (!element) return;

      const rect = element.getBoundingClientRect();

      const visible = Math.max(
        0,
        Math.min(rect.bottom, rootRect.bottom) -
          Math.max(rect.top, rootRect.top),
      );

      if (visible > bestVisible) {
        bestVisible = visible;
        best = index;
      }
    });

    setSelectedPage((old) => (old === best ? old : best));
  };

  const scrollToPage = (index: number) => {
    if (index < 0 || index >= pages.length) return;

    const root = scrollRef.current;
    const element = pageRefs.current[index];

    setSelectedPage(index);

    if (!root || !element) return;

    scrollLockRef.current = Date.now() + 700;

    const top =
      element.getBoundingClientRect().top -
      root.getBoundingClientRect().top +
      root.scrollTop -
      12;

    root.scrollTo({ top, behavior: "smooth" });
  };

  /* ---------------------------------------------------------------
   * File selection
   * ------------------------------------------------------------- */

  const addFiles = async (incoming: FileList | File[]) => {
    if (busy) return;

    const selectedFiles = Array.from(incoming);

    if (!selectedFiles.length) return;

    setError("");
    setResult(null);

    const accepted: PdfFileItem[] = [];
    const rejected: string[] = [];

    try {
      for (const file of selectedFiles) {
        if (files.length + accepted.length >= MAX_FILES) {
          rejected.push(`Maximum ${MAX_FILES} PDF files allowed.`);
          break;
        }

        try {
          await validatePdfFile(file);

          const duplicate = [...files, ...accepted].some(
            (item) =>
              item.file.name === file.name &&
              item.file.size === file.size &&
              item.file.lastModified === file.lastModified,
          );

          if (duplicate) {
            rejected.push(`${file.name}: already added.`);
            continue;
          }

          const preview = await renderPdfPage(file, 1, 0.28);

          accepted.push({
            id: uid(),
            file,
            thumbnail: preview.thumbnail,
            pageCount: preview.pageCount,
          });
        } catch (e) {
          rejected.push(
            `${file.name}: ${
              e instanceof Error ? e.message : "Invalid PDF"
            }`,
          );
        }
      }

      const newTotal =
        totalBytes +
        accepted.reduce((sum, item) => sum + item.file.size, 0);

      if (newTotal > MAX_TOTAL_BYTES) {
        setError("Combined PDF size cannot exceed 200 MB.");
        return;
      }

      if (accepted.length) {
        setFiles((old) => [...old, ...accepted]);
      }

      if (rejected.length) {
        setError(rejected.slice(0, 3).join(" • "));
      }
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not add PDFs.",
      );
    }
  };

  const removeFile = (index: number) => {
    setFiles((old) => old.filter((_, i) => i !== index));
    setResult(null);
  };

  const moveFile = (from: number, to: number) => {
    if (from === to || to < 0 || to >= files.length) {
      return;
    }

    setFiles((old) => {
      const next = [...old];
      const [item] = next.splice(from, 1);

      next.splice(to, 0, item);

      return next;
    });

    setResult(null);
  };

  /* ---------------------------------------------------------------
   * Editor
   * ------------------------------------------------------------- */

  const openEditor = async () => {
    if (files.length < 2) {
      setError("Please select at least two PDF files.");
      return;
    }

    setBusy(true);
    setProgress(0);
    setStatus("Preparing PDF pages...");
    setError("");

    try {
      const allPages: EditorPage[] = [];

      const totalPages = files.reduce(
        (sum, item) => sum + item.pageCount,
        0,
      );

      if (totalPages > MAX_PAGES) {
        throw new PdfToolError(
          "too-many-pages",
          `Maximum ${MAX_PAGES} pages are supported.`,
        );
      }

      let completed = 0;

      for (const item of files) {
        for (
          let pageNumber = 1;
          pageNumber <= item.pageCount;
          pageNumber++
        ) {
          const rendered = await renderPdfPage(
            item.file,
            pageNumber,
            EDITOR_SCALE,
          );

          allPages.push({
            id: uid(),
            file: item.file,
            pageNumber,
            thumbnail: rendered.thumbnail,
            width: rendered.width,
            height: rendered.height,
            annotations: [],
          });

          completed++;

          setProgress(Math.round((completed / totalPages) * 100));
          setStatus(
            `Rendering page ${completed} of ${totalPages}...`,
          );
        }
      }

      setPages(allPages);
      setSelectedPage(0);
      setSelected(null);
      setEditingId(null);
      setPast([]);
      setFuture([]);
      setZoom(1);
      pageRefs.current = [];
      thumbRefs.current = [];

      setEditorOpen(true);
      setProgress(100);
      setStatus("Editor ready");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not prepare PDF pages.",
      );
    } finally {
      setBusy(false);
    }
  };

  const addMoreEditorPdfs = async (incoming: FileList | File[]) => {
    if (busy) return;

    const selectedFiles = Array.from(incoming);

    if (!selectedFiles.length) return;

    setBusy(true);
    setProgress(0);
    setStatus("Adding PDF pages...");
    setError("");

    try {
      const addedPages: EditorPage[] = [];

      for (const file of selectedFiles) {
        await validatePdfFile(file);

        const first = await renderPdfPage(file, 1, 0.28);

        if (
          pages.length + addedPages.length + first.pageCount >
          MAX_PAGES
        ) {
          throw new PdfToolError(
            "too-many-pages",
            `Maximum ${MAX_PAGES} pages are supported.`,
          );
        }

        for (
          let pageNumber = 1;
          pageNumber <= first.pageCount;
          pageNumber++
        ) {
          const rendered = await renderPdfPage(
            file,
            pageNumber,
            EDITOR_SCALE,
          );

          addedPages.push({
            id: uid(),
            file,
            pageNumber,
            thumbnail: rendered.thumbnail,
            width: rendered.width,
            height: rendered.height,
            annotations: [],
          });

          setProgress(
            Math.round((pageNumber / first.pageCount) * 100),
          );
        }
      }

      const firstNewPageIndex = pages.length;

      commit();
      setPages((old) => [...old, ...addedPages]);
      setStatus("Pages added");

      setTimeout(() => scrollToPage(firstNewPageIndex), 150);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not add PDF pages.",
      );
    } finally {
      setBusy(false);
    }
  };

  const removePage = (index: number) => {
    commit();

    setPages((old) => old.filter((_, i) => i !== index));

    setSelectedPage((old) => {
      const adjusted = old > index ? old - 1 : old;
      return Math.max(0, Math.min(adjusted, pages.length - 2));
    });

    setSelected(null);
    setEditingId(null);
    setResult(null);
  };

  const movePage = (from: number, to: number) => {
    if (to < 0 || to >= pages.length || from === to) {
      return;
    }

    commit();

    setPages((old) => {
      const next = [...old];
      const [item] = next.splice(from, 1);

      next.splice(to, 0, item);

      return next;
    });

    setSelectedPage(to);
    setResult(null);

    setTimeout(() => scrollToPage(to), 100);
  };

  const addImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file || !currentPage) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setError("Please choose a JPG or PNG image.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setError("Image size cannot exceed 15 MB.");
      return;
    }

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () =>
          reject(new Error("Could not read image."));

        reader.readAsDataURL(file);
      });

      const dims = await new Promise<{ w: number; h: number }>(
        (resolve, reject) => {
          const img = new Image();

          img.onload = () =>
            resolve({ w: img.naturalWidth, h: img.naturalHeight });
          img.onerror = () =>
            reject(new Error("Could not read image."));

          img.src = dataUrl;
        },
      );

      let w = 0.3;
      let h =
        w *
        (dims.h / dims.w) *
        (currentPage.width / currentPage.height);

      if (h > 0.6) {
        w = (w * 0.6) / h;
        h = 0.6;
      }

      const id = uid();

      commit();

      addAnnotation(currentPage.id, {
        id,
        type: "image",
        x: (1 - w) / 2,
        y: 0.15,
        w,
        h,
        imageData: dataUrl,
        imageType: file.type === "image/png" ? "png" : "jpg",
      });

      setSelected({ pageId: currentPage.id, id });
      setTool("select");
      setError("");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not add image.",
      );
    }
  };

  /* ---------------------------------------------------------------
   * Export
   * ------------------------------------------------------------- */

  const exportPdf = async () => {
    if (!pages.length) {
      setError("There are no pages to export.");
      return;
    }

    setBusy(true);
    setProgress(0);
    setStatus("Creating your merged PDF...");
    setError("");

    try {
      const output = await PDFDocument.create();

      const sourceCache = new Map<File, PDFDocument>();

      const font = await output.embedFont(StandardFonts.Helvetica);
      const italicFont = await output.embedFont(
        StandardFonts.TimesRomanItalic,
      );

      for (let i = 0; i < pages.length; i++) {
        const item = pages[i];

        let source = sourceCache.get(item.file);

        if (!source) {
          source = await PDFDocument.load(
            await item.file.arrayBuffer(),
          );

          sourceCache.set(item.file, source);
        }

        const [copiedPage] = await output.copyPages(source, [
          item.pageNumber - 1,
        ]);

        output.addPage(copiedPage);

        const { width, height } = copiedPage.getSize();

        for (const annotation of item.annotations) {
          const ax = annotation.x * width;
          const topY = height - annotation.y * height;
          const aw = (annotation.w ?? 0) * width;
          const ah = (annotation.h ?? 0) * height;

          if (annotation.type === "text" && annotation.text) {
            copiedPage.drawText(annotation.text, {
              x: ax,
              y: topY - TEXT_SIZE * 0.78,
              size: TEXT_SIZE,
              font,
              color: rgb(0.05, 0.1, 0.2),
            });
          }

          if (annotation.type === "signature" && annotation.text) {
            copiedPage.drawText(annotation.text, {
              x: ax,
              y: topY - SIGN_SIZE * 0.78,
              size: SIGN_SIZE,
              font: italicFont,
              color: rgb(0.05, 0.1, 0.35),
            });
          }

          if (annotation.type === "note") {
            copiedPage.drawRectangle({
              x: ax,
              y: topY - ah,
              width: aw,
              height: ah,
              color: rgb(1, 0.96, 0.7),
              borderColor: rgb(0.8, 0.65, 0.2),
              borderWidth: 1,
            });

            if (annotation.text) {
              copiedPage.drawText(annotation.text, {
                x: ax + 4,
                y: topY - 4 - NOTE_SIZE * 0.78,
                size: NOTE_SIZE,
                lineHeight: NOTE_SIZE + 2,
                font,
                color: rgb(0.2, 0.2, 0.1),
                maxWidth: Math.max(10, aw - 8),
              });
            }
          }

          if (annotation.type === "highlight") {
            copiedPage.drawRectangle({
              x: ax,
              y: topY - ah,
              width: aw,
              height: ah,
              color: rgb(1, 0.9, 0.1),
              opacity: 0.35,
              borderWidth: 0,
            });
          }

          if (annotation.type === "rectangle") {
            copiedPage.drawRectangle({
              x: ax,
              y: topY - ah,
              width: aw,
              height: ah,
              borderColor: rgb(0.1, 0.3, 0.8),
              borderWidth: 2,
              opacity: 0,
            });
          }

          if (annotation.type === "line") {
            copiedPage.drawLine({
              start: { x: ax, y: topY },
              end: { x: ax + aw, y: topY - ah },
              thickness: 2,
              color: rgb(0.1, 0.3, 0.8),
              lineCap: LineCapStyle.Round,
            });
          }

          if (annotation.type === "draw" && annotation.points) {
            const pts = annotation.points;

            for (let p = 1; p < pts.length; p++) {
              copiedPage.drawLine({
                start: {
                  x: (annotation.x + pts[p - 1].x) * width,
                  y: height - (annotation.y + pts[p - 1].y) * height,
                },
                end: {
                  x: (annotation.x + pts[p].x) * width,
                  y: height - (annotation.y + pts[p].y) * height,
                },
                thickness: 2,
                color: rgb(0.1, 0.3, 0.8),
                lineCap: LineCapStyle.Round,
              });
            }
          }

          if (annotation.type === "image" && annotation.imageData) {
            const bytes = dataUrlToBytes(annotation.imageData);

            const embedded =
              annotation.imageType === "png"
                ? await output.embedPng(bytes)
                : await output.embedJpg(bytes);

            copiedPage.drawImage(embedded, {
              x: ax,
              y: topY - ah,
              width: aw,
              height: ah,
            });
          }
        }

        setProgress(Math.round(((i + 1) / pages.length) * 100));
        setStatus(`Exporting page ${i + 1} of ${pages.length}...`);
      }

      const bytes = await output.save();

      const pdfBlob = new Blob([bytes as BlobPart], {
        type: "application/pdf",
      });

      setResult(pdfBlob);

      setProgress(100);
      setStatus("Download Started");

      downloadBlob(pdfBlob, "toolaxiis-merged.pdf");

      await new Promise((resolve) => window.setTimeout(resolve, 900));
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not export the PDF.",
      );
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setFiles([]);
    setPages([]);
    setSelectedPage(0);
    setSelected(null);
    setEditingId(null);
    setPast([]);
    setFuture([]);
    setZoom(1);

    setEditorOpen(false);
    setResult(null);

    setProgress(0);
    setError("");
    setTool("select");

    pageRefs.current = [];
    thumbRefs.current = [];

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  const tools: {
    id: Tool;
    label: string;
    icon: string;
  }[] = [
    { id: "select", label: "Select", icon: "↖" },
    { id: "text", label: "Text", icon: "T" },
    { id: "image", label: "Image", icon: "▧" },
    { id: "signature", label: "Sign", icon: "✍" },
    { id: "draw", label: "Draw", icon: "✎" },
    { id: "highlight", label: "Highlight", icon: "▰" },
    { id: "rectangle", label: "Rectangle", icon: "□" },
    { id: "line", label: "Line", icon: "／" },
    { id: "note", label: "Note", icon: "▤" },
  ];

  const downloadButtonClass =
    "rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:py-2.5 sm:text-sm";

  const headerButtonClass =
    "rounded-lg border px-2.5 py-2 text-xs font-semibold disabled:opacity-30 sm:px-3 sm:text-sm";

  /* ---------------------------------------------------------------
   * Render
   * ------------------------------------------------------------- */

  return (
    <div className="space-y-6">
      {/* Single hidden PDF input, always mounted */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        multiple
        className="hidden"
        onChange={(event) => {
          if (event.target.files) {
            if (editorOpen) {
              void addMoreEditorPdfs(event.target.files);
            } else {
              void addFiles(event.target.files);
            }
          }

          event.target.value = "";
        }}
      />

      {/* Loading and progress overlay */}
      {busy && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto mb-5 size-14 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <h3 className="text-lg font-bold text-slate-900">
              {status || "Working on your PDF..."}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Please keep this tab open while processing.
            </p>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-2 text-sm font-semibold text-blue-700">
              {progress}%
            </p>
          </div>
        </div>
      )}

      {/* Initial PDF selection: only visible before any file is chosen */}
      {!editorOpen && files.length === 0 && (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node,
              )
            ) {
              setDragging(false);
            }
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);

            void addFiles(event.dataTransfer.files);
          }}
          className={`rounded-2xl border-2 border-dashed p-6 text-center transition sm:p-8 ${
            dragging
              ? "border-blue-600 bg-blue-50"
              : "border-slate-300 bg-slate-50"
          }`}
        >
          <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-red-100 text-3xl text-red-600">
            ▤
          </div>

          <h3 className="mt-4 text-xl font-bold text-slate-900">
            Drop your PDF files here
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Select multiple PDFs to combine them into one document.
          </p>

          <button
            type="button"
            disabled={busy}
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            Choose PDF files
          </button>

          <p className="mt-3 text-xs text-slate-500">
            Up to {MAX_FILES} files · 200 MB combined
          </p>
        </div>
      )}

      {/* Selected files list (replaces the upload box once PDFs are loaded) */}
      {!editorOpen && files.length > 0 && (
        <section
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            if (event.dataTransfer.files.length > 0) {
              event.preventDefault();
              void addFiles(event.dataTransfer.files);
            }
          }}
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Selected PDF files
              </h3>

              <p className="text-sm text-slate-500">
                {files.length} files · {formatBytes(totalBytes)}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg border px-3 py-2 text-sm font-semibold"
              >
                + Add more
              </button>

              <button
                type="button"
                onClick={reset}
                className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600"
              >
                Remove all
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {files.map((item, index) => (
              <div
                key={item.id}
                draggable
                onDragStart={() => {
                  fileDragRef.current = index;
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  if (fileDragRef.current === null) return;

                  event.preventDefault();

                  const from = fileDragRef.current;

                  if (from !== null) {
                    moveFile(from, index);
                  }

                  fileDragRef.current = null;
                }}
                className="group relative min-w-0 cursor-grab rounded-xl border border-slate-200 bg-slate-50 p-3 active:cursor-grabbing"
              >
                <span className="absolute left-2 top-2 z-10 grid size-7 place-items-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {index + 1}
                </span>

                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label={`Remove ${item.file.name}`}
                  className="absolute right-2 top-2 z-10 grid size-7 place-items-center rounded-full bg-white text-red-600 shadow hover:bg-red-50"
                >
                  ×
                </button>

                <div className="flex h-36 items-center justify-center overflow-hidden rounded-lg bg-white">
                  <img
                    src={item.thumbnail}
                    alt={`Preview of ${item.file.name}`}
                    className="h-full max-w-full object-contain"
                  />
                </div>

                <p className="mt-3 truncate text-sm font-semibold text-slate-800">
                  {item.file.name}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {item.pageCount} pages · {formatBytes(item.file.size)}
                </p>

                <div className="mt-2 flex justify-end gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveFile(index, index - 1)}
                    className="rounded border px-2 py-1 text-xs disabled:opacity-30"
                  >
                    ↑
                  </button>

                  <button
                    type="button"
                    disabled={index === files.length - 1}
                    onClick={() => moveFile(index, index + 1)}
                    className="rounded border px-2 py-1 text-xs disabled:opacity-30"
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-56 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-slate-500 transition hover:border-blue-500 hover:bg-blue-50"
            >
              <span className="text-4xl">+</span>

              <span className="mt-2 text-sm font-semibold">
                Add more PDFs
              </span>
            </button>
          </div>

          <button
            type="button"
            disabled={files.length < 2 || busy}
            onClick={() => void openEditor()}
            className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-4 text-lg font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Merge Files →
          </button>
        </section>
      )}

      {/* PDF editor */}
      {editorOpen && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Editor header: undo / redo / download on top */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3 sm:gap-3 sm:p-4">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                PDF Editor
              </h2>

              <p className="text-xs text-slate-500 sm:text-sm">
                {pages.length} pages · Page {selectedPage + 1} selected
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={undo}
                disabled={!past.length}
                title="Undo (Ctrl+Z)"
                className={headerButtonClass}
              >
                ↶ <span className="hidden sm:inline">Undo</span>
              </button>

              <button
                type="button"
                onClick={redo}
                disabled={!future.length}
                title="Redo (Ctrl+Y)"
                className={headerButtonClass}
              >
                ↷ <span className="hidden sm:inline">Redo</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditorOpen(false);
                  setPages([]);
                  setSelectedPage(0);
                  setSelected(null);
                  setEditingId(null);
                  setPast([]);
                  setFuture([]);
                  pageRefs.current = [];
                  thumbRefs.current = [];
                  setResult(null);
                }}
                className={headerButtonClass}
              >
                Back
                <span className="hidden sm:inline"> to PDFs</span>
              </button>

              <button
                type="button"
                disabled={!pages.length || busy}
                onClick={() => void exportPdf()}
                className={downloadButtonClass}
              >
                Download PDF ↓
              </button>
            </div>
          </div>

          {/* Editing toolbar (scrolls sideways on small screens) */}
          <div className="flex items-center gap-2 overflow-x-auto border-b bg-slate-50 p-2 sm:p-3">
            {tools.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTool(item.id);
                  setEditingId(null);

                  if (item.id === "image") {
                    imageInputRef.current?.click();
                  }
                }}
                className={`shrink-0 rounded-lg border px-2.5 py-2 text-xs font-semibold transition sm:px-3 sm:text-sm ${
                  tool === item.id
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </button>
            ))}

            <button
              type="button"
              disabled={!selected}
              onClick={() => {
                if (selected) {
                  removeAnnotation(selected.pageId, selected.id);
                }
              }}
              className="ml-auto shrink-0 rounded-lg border border-red-200 bg-white px-2.5 py-2 text-xs font-semibold text-red-600 disabled:opacity-30 sm:px-3 sm:text-sm"
            >
              Delete<span className="hidden sm:inline"> selected</span>
            </button>

            <input
              ref={imageInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={addImage}
            />
          </div>

          {/* Fixed-height workspace like Word / PowerPoint */}
          <div className="grid h-[80vh] min-h-[420px] grid-rows-[auto_minmax(0,1fr)] lg:h-[78vh] lg:grid-cols-[220px_minmax(0,1fr)] lg:grid-rows-1">
            {/* Page thumbnails: horizontal strip on mobile, vertical list on desktop */}
            <aside
              ref={sidebarRef}
              className="relative overflow-x-auto overflow-y-hidden border-b bg-slate-50 p-2 lg:overflow-x-hidden lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-3"
            >
              <div className="mb-3 hidden items-center justify-between lg:flex">
                <h3 className="text-sm font-bold text-slate-700">
                  Pages
                </h3>

                <span className="text-xs text-slate-500">
                  {pages.length}
                </span>
              </div>

              <div className="flex gap-2 lg:grid lg:grid-cols-2">
                {pages.map((page, index) => (
                  <div
                    key={page.id}
                    ref={(element) => {
                      thumbRefs.current[index] = element;
                    }}
                    draggable
                    onDragStart={() => {
                      pageDragRef.current = index;
                    }}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault();

                      const from = pageDragRef.current;

                      if (from !== null) {
                        movePage(from, index);
                      }

                      pageDragRef.current = null;
                    }}
                    className={`relative w-16 shrink-0 cursor-grab rounded-lg border p-1 lg:w-auto lg:p-1.5 ${
                      selectedPage === index
                        ? "border-blue-600 bg-blue-50 ring-2 ring-blue-300"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => scrollToPage(index)}
                      className="block w-full"
                    >
                      <img
                        src={page.thumbnail}
                        alt={`Page ${index + 1}`}
                        className="mx-auto h-14 w-full object-contain lg:h-24"
                        draggable={false}
                      />

                      <span
                        className={`mt-1 block text-center text-[10px] font-semibold lg:text-xs ${
                          selectedPage === index
                            ? "text-blue-700"
                            : "text-slate-600"
                        }`}
                      >
                        {index + 1}
                        <span className="hidden lg:inline">
                          {" "}
                          (Page)
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => removePage(index)}
                      aria-label={`Delete page ${index + 1}`}
                      className="absolute right-0.5 top-0.5 grid size-5 place-items-center rounded-full bg-white text-xs text-red-600 shadow lg:right-1 lg:top-1 lg:size-6 lg:text-base"
                    >
                      ×
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-20 shrink-0 rounded-lg border border-dashed border-slate-300 bg-white px-2 py-3 text-xs font-semibold text-slate-600 hover:border-blue-500 lg:col-span-2 lg:w-auto lg:px-3 lg:text-sm"
                >
                  + Add PDF pages
                </button>
              </div>
            </aside>

            {/* Right side: fixed navigation bar + scrolling pages */}
            <div className="flex min-h-0 min-w-0 flex-col bg-slate-100">
              {/* Fixed bar (outside the scroll area) */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 shadow-sm">
                <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                  Page {pages.length ? selectedPage + 1 : 0} of{" "}
                  {pages.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={zoom <= ZOOM_STEPS[0]}
                    aria-label="Zoom out"
                    className="grid size-8 place-items-center rounded-lg border bg-white text-base font-bold disabled:opacity-30"
                  >
                    −
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    title="Fit to screen"
                    className="min-w-12 rounded-lg border bg-white px-2 py-1.5 text-xs font-semibold"
                  >
                    {Math.round(zoom * 100)}%
                  </button>

                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                    aria-label="Zoom in"
                    className="grid size-8 place-items-center rounded-lg border bg-white text-base font-bold disabled:opacity-30"
                  >
                    +
                  </button>

                  <span className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" />

                  <button
                    type="button"
                    disabled={selectedPage === 0}
                    onClick={() => scrollToPage(selectedPage - 1)}
                    className="rounded-lg border bg-white px-2.5 py-1.5 text-xs disabled:opacity-30 sm:px-3 sm:text-sm"
                  >
                    ←<span className="hidden sm:inline"> Previous</span>
                  </button>

                  <button
                    type="button"
                    disabled={selectedPage >= pages.length - 1}
                    onClick={() => scrollToPage(selectedPage + 1)}
                    className="rounded-lg border bg-white px-2.5 py-1.5 text-xs disabled:opacity-30 sm:px-3 sm:text-sm"
                  >
                    <span className="hidden sm:inline">Next </span>→
                  </button>
                </div>
              </div>

              {/* Scrolling pages */}
              <div
                ref={scrollRef}
                onScroll={syncSelectedFromScroll}
                className="min-h-0 flex-1 space-y-4 overflow-auto p-3 sm:space-y-6 sm:p-5"
              >
                {pages.length > 0 ? (
                  <>
                    {pages.map((page, index) => (
                      <div
                        key={page.id}
                        ref={(element) => {
                          pageRefs.current[index] = element;
                        }}
                        className={`mx-auto rounded-lg bg-white p-1.5 shadow-lg sm:p-2 ${
                          selectedPage === index
                            ? "ring-2 ring-blue-400"
                            : ""
                        }`}
                        style={{
                          // Whole page fits the screen height at 100% zoom
                          width: `calc(min(100%, ${(
                            FIT_HEIGHT_VH *
                            (page.width / page.height)
                          ).toFixed(2)}vh) * ${zoom})`,
                        }}
                      >
                        <div className="mb-1 flex items-center justify-between px-1 py-0.5">
                          <span className="text-xs font-semibold text-slate-500">
                            Page {index + 1}
                          </span>

                          <span className="text-xs text-slate-400">
                            {page.annotations.length > 0
                              ? `${page.annotations.length} items`
                              : ""}
                          </span>
                        </div>

                        {/* Page canvas */}
                        <div
                          data-page-canvas
                          onClick={(event) =>
                            handleCanvasClick(event, index)
                          }
                          onPointerDown={(event) =>
                            startDraw(event, index)
                          }
                          className={`relative mx-auto w-full overflow-hidden [container-type:inline-size] ${
                            tool === "select" || tool === "image"
                              ? "cursor-default"
                              : "cursor-crosshair"
                          }`}
                          style={{
                            touchAction:
                              tool === "draw" ? "none" : "auto",
                          }}
                        >
                          <img
                            src={page.thumbnail}
                            alt={`PDF page ${index + 1}`}
                            className="block h-auto w-full select-none"
                            draggable={false}
                          />

                          {/* Live drawing stroke */}
                          {liveStroke?.pageId === page.id && (
                            <svg
                              className="pointer-events-none absolute inset-0 h-full w-full"
                              viewBox="0 0 1 1"
                              preserveAspectRatio="none"
                            >
                              <path
                                d={liveStroke.points
                                  .map(
                                    (p, i) =>
                                      `${i ? "L" : "M"}${p.x} ${p.y}`,
                                  )
                                  .join(" ")}
                                fill="none"
                                stroke="#1a4dcc"
                                strokeWidth={2}
                                vectorEffect="non-scaling-stroke"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}

                          {page.annotations.map((annotation) => {
                            const isSelected =
                              selected?.id === annotation.id;
                            const isEditing =
                              editingId === annotation.id;

                            // Freehand drawing
                            if (
                              annotation.type === "draw" &&
                              annotation.points
                            ) {
                              const d = annotation.points
                                .map(
                                  (p, i) =>
                                    `${i ? "L" : "M"}${p.x} ${p.y}`,
                                )
                                .join(" ");

                              return (
                                <svg
                                  key={annotation.id}
                                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                                  viewBox="0 0 1 1"
                                  preserveAspectRatio="none"
                                >
                                  <g
                                    transform={`translate(${annotation.x} ${annotation.y})`}
                                  >
                                    {isSelected && (
                                      <path
                                        d={d}
                                        fill="none"
                                        stroke="rgba(59,130,246,0.3)"
                                        strokeWidth={9}
                                        vectorEffect="non-scaling-stroke"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    )}

                                    <path
                                      d={d}
                                      fill="none"
                                      stroke="#1a4dcc"
                                      strokeWidth={2}
                                      vectorEffect="non-scaling-stroke"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />

                                    <path
                                      d={d}
                                      fill="none"
                                      stroke="transparent"
                                      strokeWidth={14}
                                      vectorEffect="non-scaling-stroke"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      style={{
                                        pointerEvents:
                                          tool === "select"
                                            ? "stroke"
                                            : "none",
                                        cursor: "move",
                                        touchAction: "none",
                                      }}
                                      onPointerDown={(event) =>
                                        startDrag(event, page, annotation)
                                      }
                                      onClick={(event) =>
                                        event.stopPropagation()
                                      }
                                    />
                                  </g>
                                </svg>
                              );
                            }

                            const hasBox =
                              annotation.w !== undefined &&
                              annotation.h !== undefined;

                            const isTextual =
                              annotation.type === "text" ||
                              annotation.type === "signature" ||
                              annotation.type === "note";

                            return (
                              <div
                                key={annotation.id}
                                onPointerDown={
                                  isEditing
                                    ? undefined
                                    : (event) =>
                                        startDrag(event, page, annotation)
                                }
                                onClick={(event) =>
                                  event.stopPropagation()
                                }
                                onDoubleClick={() => {
                                  if (isTextual && tool === "select") {
                                    commit();
                                    setSelected({
                                      pageId: page.id,
                                      id: annotation.id,
                                    });
                                    setEditingId(annotation.id);
                                  }
                                }}
                                className={`group absolute ${
                                  tool === "select"
                                    ? isEditing
                                      ? "cursor-text"
                                      : "cursor-move"
                                    : "pointer-events-none"
                                } ${
                                  isSelected
                                    ? "outline outline-2 outline-blue-500"
                                    : "hover:outline hover:outline-1 hover:outline-blue-300"
                                }`}
                                style={{
                                  left: `${annotation.x * 100}%`,
                                  top: `${annotation.y * 100}%`,
                                  touchAction: "none",
                                  ...(hasBox
                                    ? {
                                        width: `${(annotation.w ?? 0) * 100}%`,
                                        height: `${(annotation.h ?? 0) * 100}%`,
                                      }
                                    : {}),
                                }}
                              >
                                {/* Text */}
                                {annotation.type === "text" &&
                                  (isEditing ? (
                                    <input
                                      autoFocus
                                      defaultValue={annotation.text}
                                      onFocus={(event) =>
                                        event.currentTarget.select()
                                      }
                                      onChange={(event) =>
                                        updateAnnotation(
                                          page.id,
                                          annotation.id,
                                          { text: event.target.value },
                                        )
                                      }
                                      onBlur={(event) =>
                                        finishEdit(
                                          page.id,
                                          annotation.id,
                                          event.currentTarget.value,
                                        )
                                      }
                                      onKeyDown={(event) => {
                                        event.stopPropagation();
                                        if (
                                          event.key === "Enter" ||
                                          event.key === "Escape"
                                        ) {
                                          event.currentTarget.blur();
                                        }
                                      }}
                                      className="bg-white/90 leading-none text-[#0d1a33] outline-none"
                                      style={{
                                        fontSize: fontSizeFor(TEXT_SIZE, page),
                                        width: `${Math.max(4, (annotation.text?.length ?? 0) + 1)}ch`,
                                      }}
                                    />
                                  ) : (
                                    <span
                                      className="block whitespace-pre leading-none text-[#0d1a33]"
                                      style={{
                                        fontSize: fontSizeFor(TEXT_SIZE, page),
                                      }}
                                    >
                                      {annotation.text}
                                    </span>
                                  ))}

                                {/* Signature */}
                                {annotation.type === "signature" &&
                                  (isEditing ? (
                                    <input
                                      autoFocus
                                      defaultValue={annotation.text}
                                      onFocus={(event) =>
                                        event.currentTarget.select()
                                      }
                                      onChange={(event) =>
                                        updateAnnotation(
                                          page.id,
                                          annotation.id,
                                          { text: event.target.value },
                                        )
                                      }
                                      onBlur={(event) =>
                                        finishEdit(
                                          page.id,
                                          annotation.id,
                                          event.currentTarget.value,
                                        )
                                      }
                                      onKeyDown={(event) => {
                                        event.stopPropagation();
                                        if (
                                          event.key === "Enter" ||
                                          event.key === "Escape"
                                        ) {
                                          event.currentTarget.blur();
                                        }
                                      }}
                                      className="bg-white/90 font-serif italic leading-none text-[#0d1a59] outline-none"
                                      style={{
                                        fontSize: fontSizeFor(SIGN_SIZE, page),
                                        width: `${Math.max(4, (annotation.text?.length ?? 0) + 1)}ch`,
                                      }}
                                    />
                                  ) : (
                                    <span
                                      className="block whitespace-pre font-serif italic leading-none text-[#0d1a59]"
                                      style={{
                                        fontSize: fontSizeFor(SIGN_SIZE, page),
                                      }}
                                    >
                                      {annotation.text}
                                    </span>
                                  ))}

                                {/* Note */}
                                {annotation.type === "note" && (
                                  <div
                                    className="h-full w-full overflow-hidden border border-[#ccaa33] bg-[#fff5b3] text-[#333319]"
                                    style={{
                                      fontSize: fontSizeFor(NOTE_SIZE, page),
                                      padding: `${(4 / page.width) * 100}cqw`,
                                    }}
                                  >
                                    {isEditing ? (
                                      <textarea
                                        autoFocus
                                        defaultValue={annotation.text}
                                        onFocus={(event) =>
                                          event.currentTarget.select()
                                        }
                                        onChange={(event) =>
                                          updateAnnotation(
                                            page.id,
                                            annotation.id,
                                            { text: event.target.value },
                                          )
                                        }
                                        onBlur={(event) =>
                                          finishEdit(
                                            page.id,
                                            annotation.id,
                                            event.currentTarget.value,
                                          )
                                        }
                                        onKeyDown={(event) => {
                                          event.stopPropagation();
                                          if (event.key === "Escape") {
                                            event.currentTarget.blur();
                                          }
                                        }}
                                        className="h-full w-full resize-none bg-transparent leading-tight outline-none"
                                        style={{ fontSize: "inherit" }}
                                      />
                                    ) : (
                                      <p className="whitespace-pre-wrap break-words leading-tight">
                                        {annotation.text}
                                      </p>
                                    )}
                                  </div>
                                )}

                                {/* Highlight */}
                                {annotation.type === "highlight" && (
                                  <div
                                    className="h-full w-full"
                                    style={{
                                      background: "rgba(255,230,26,0.4)",
                                    }}
                                  />
                                )}

                                {/* Rectangle */}
                                {annotation.type === "rectangle" && (
                                  <div
                                    className="h-full w-full border-blue-600"
                                    style={{
                                      borderStyle: "solid",
                                      borderWidth: `${(2 / page.width) * 100}cqw`,
                                    }}
                                  />
                                )}

                                {/* Line */}
                                {annotation.type === "line" && (
                                  <svg
                                    className="h-full w-full overflow-visible"
                                    viewBox="0 0 100 100"
                                    preserveAspectRatio="none"
                                  >
                                    <line
                                      x1="0"
                                      y1="0"
                                      x2="100"
                                      y2="100"
                                      stroke="#1a4dcc"
                                      strokeWidth={2}
                                      vectorEffect="non-scaling-stroke"
                                      strokeLinecap="round"
                                    />
                                  </svg>
                                )}

                                {/* Image */}
                                {annotation.type === "image" &&
                                  annotation.imageData && (
                                    <img
                                      src={annotation.imageData}
                                      alt="Inserted image"
                                      draggable={false}
                                      className="h-full w-full select-none object-fill"
                                    />
                                  )}

                                {/* Resize handle */}
                                {hasBox && isSelected && !isEditing && (
                                  <span
                                    onPointerDown={(event) =>
                                      startResize(event, page, annotation)
                                    }
                                    className="absolute -bottom-2 -right-2 size-4 cursor-nwse-resize rounded-full border-2 border-white bg-blue-600 shadow"
                                    style={{ touchAction: "none" }}
                                  />
                                )}

                                {/* Delete button */}
                                {isSelected && !isEditing && (
                                  <button
                                    type="button"
                                    onPointerDown={(event) =>
                                      event.stopPropagation()
                                    }
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      removeAnnotation(
                                        page.id,
                                        annotation.id,
                                      );
                                    }}
                                    className="absolute -right-3 -top-3 size-5 rounded-full bg-red-600 text-xs leading-5 text-white"
                                    aria-label="Remove item"
                                  >
                                    ×
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    <p className="mx-auto max-w-xl px-2 pb-2 text-center text-xs text-slate-500">
                      Tool select karo aur page par click/tap karo. Item
                      ko drag karke move karo, double-click se text edit
                      karo, corner handle se resize karo.
                    </p>
                  </>
                ) : (
                  <div className="flex min-h-80 items-center justify-center text-slate-500">
                    No pages remaining. Add another PDF to continue.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t p-3 sm:p-4">
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border px-4 py-2 text-sm font-semibold text-red-600"
            >
              Start over
            </button>

            <button
              type="button"
              disabled={!pages.length || busy}
              onClick={() => void exportPdf()}
              className="min-w-40 rounded-xl bg-blue-600 px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 sm:min-w-48 sm:px-8 sm:py-4 sm:text-lg"
            >
              Download PDF ↓
            </button>
          </div>
        </section>
      )}

      {/* Export result */}
      {result && (
        <section className="rounded-2xl border border-green-200 bg-green-50 p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-green-100 text-xl text-green-700">
              ✓
            </span>

            <div>
              <h3 className="font-bold text-green-900">
                Your PDF download has started!
              </h3>

              <p className="text-sm text-green-800">
                {pages.length} pages · {formatBytes(result.size)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              downloadBlob(result, "toolaxiis-merged.pdf")
            }
            className="mt-4 w-full rounded-xl bg-green-700 px-5 py-3 font-bold text-white hover:bg-green-800"
          >
            Download PDF Again
          </button>

          <button
            type="button"
            onClick={() => setResult(null)}
            className="mt-3 w-full text-sm font-semibold text-green-800 hover:underline"
          >
            Continue editing
          </button>
        </section>
      )}

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <p className="text-center text-xs leading-5 text-slate-500">
        Your PDFs are processed locally in your browser. Files are not
        uploaded to a server.
      </p>
    </div>
  );
}