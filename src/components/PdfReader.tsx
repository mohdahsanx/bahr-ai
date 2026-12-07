import { useCallback, useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import type { PDFDocumentProxy } from "pdfjs-dist";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  List,
  Maximize2,
  Minimize2,
  RotateCcw,
  ScrollText,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { StudyChapter } from "../types/learning";
import { publicUrl } from "../utils/assets";

// Serve worker strictly from local bundled static asset
pdfjsLib.GlobalWorkerOptions.workerSrc = publicUrl("assets/pdfjs/pdf.worker.min.mjs");

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  zoom: number;
  eager?: boolean;
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  targetWidth,
  zoom,
  eager = false,
}: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isVisible, setIsVisible] = useState(eager);
  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    if (eager) {
      setIsVisible(true);
      return;
    }
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
        }
      },
      { rootMargin: "450px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  useEffect(() => {
    if (!isVisible) return;
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    async function drawPage() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      setRendering(true);
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const safeWidth = Math.max(260, targetWidth);
        const fitScale = safeWidth / baseViewport.width;
        const scale = fitScale * zoom;
        const viewport = page.getViewport({ scale });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });
        await renderTask.promise;
      } catch (err) {
        if (err instanceof Error && err.name === "RenderingCancelledException") {
          return;
        }
      } finally {
        if (!cancelled) {
          setRendering(false);
        }
      }
    }

    drawPage();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNumber, targetWidth, zoom, isVisible]);

  return (
    <div
      ref={wrapperRef}
      id={`pdf-page-${pageNumber}`}
      data-page-number={pageNumber}
      className="relative mx-auto flex min-h-[320px] items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm"
    >
      {(!isVisible || rendering) && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/60 text-xs font-medium text-slate-500">
          Rendering page {pageNumber}…
        </div>
      )}
      <canvas ref={canvasRef} className="block max-w-full rounded-lg" />
      <span className="pointer-events-none absolute bottom-2 right-2.5 rounded bg-slate-900/75 px-2 py-0.5 text-[11px] font-medium text-white">
        p. {pageNumber}
      </span>
    </div>
  );
}

interface PdfReaderProps {
  pdfUrl: string;
  pdfFileName: string;
  title: string;
  expectedPageCount: number;
  tableOfContents: StudyChapter[];
  activePage: number;
  onPageChange: (page: number) => void;
}

export function PdfReader({
  pdfUrl,
  pdfFileName,
  title,
  expectedPageCount,
  tableOfContents,
  activePage,
  onPageChange,
}: PdfReaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(expectedPageCount);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [viewMode, setViewMode] = useState<"single" | "scroll">("single");
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showMobileToc, setShowMobileToc] = useState<boolean>(false);
  const [pageInput, setPageInput] = useState<string>(String(activePage));
  const [containerWidth, setContainerWidth] = useState<number>(760);

  useEffect(() => {
    setPageInput(String(activePage));
  }, [activePage]);

  // Measure viewport width cleanly for responsive fit-to-width scaling
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateWidth = () => {
      const padding = window.innerWidth < 640 ? 24 : 48;
      const available = el.clientWidth - padding;
      setContainerWidth(Math.max(260, Math.min(available, 860)));
    };
    updateWidth();

    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(el);
    window.addEventListener("resize", updateWidth);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, [isFullscreen]);

  // Load PDF document whenever pdfUrl changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPdfDoc(null);

    const loadingTask = pdfjsLib.getDocument({
      url: pdfUrl,
      withCredentials: false,
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          doc.cleanup();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load the study volume inside the interactive reader.",
        );
        setLoading(false);
      });

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
    };
  }, [pdfUrl]);

  // Keep fullscreen state synchronized with native browser Escape exits
  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const goToPage = useCallback(
    (target: number) => {
      const clamped = Math.max(1, Math.min(numPages, target));
      onPageChange(clamped);
      setPageInput(String(clamped));

      if (viewMode === "scroll") {
        const pageEl = viewportRef.current?.querySelector(
          `#pdf-page-${clamped}`,
        ) as HTMLElement | null;
        pageEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        viewportRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    },
    [numPages, onPageChange, viewMode],
  );

  // Scroll to active page when switching into scroll mode or clicking TOC
  useEffect(() => {
    if (viewMode === "scroll" && pdfDoc) {
      const pageEl = viewportRef.current?.querySelector(
        `#pdf-page-${activePage}`,
      ) as HTMLElement | null;
      pageEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activePage, viewMode, pdfDoc]);

  // Keyboard navigation when reader is focused / hovered
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        if (activePage < numPages) goToPage(activePage + 1);
      } else if (e.key === "ArrowLeft") {
        if (activePage > 1) goToPage(activePage - 1);
      } else if (e.key === "Escape" && isFullscreen && !document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePage, numPages, goToPage, isFullscreen]);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    if (isFullscreen) {
      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    } else {
      setIsFullscreen(true);
      if (el.requestFullscreen) {
        await el.requestFullscreen().catch(() => {});
      }
    }
  };

  const handlePageJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(pageInput, 10);
    if (!Number.isNaN(parsed)) {
      goToPage(parsed);
    } else {
      setPageInput(String(activePage));
    }
  };

  const zoomPercent = Math.round(zoom * 100);

  return (
    <div
      ref={containerRef}
      aria-label={`PDF Reader for ${title}`}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-slate-100"
          : "flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      }
    >
      {/* Reader Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 bg-slate-50 px-3 py-2.5 sm:px-4">
        {/* Left: Page Navigation */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => goToPage(activePage - 1)}
            disabled={activePage <= 1 || loading}
            aria-label="Previous page"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <form onSubmit={handlePageJumpSubmit} className="flex items-center gap-1.5">
            <label htmlFor="pdf-page-jump" className="sr-only">
              Jump to page number
            </label>
            <input
              id="pdf-page-jump"
              type="number"
              min={1}
              max={numPages}
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={() => {
                const parsed = parseInt(pageInput, 10);
                if (!Number.isNaN(parsed)) goToPage(parsed);
                else setPageInput(String(activePage));
              }}
              className="w-12 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center text-xs font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
            />
            <span className="text-xs font-medium text-slate-500">
              / {numPages}
            </span>
          </form>

          <button
            type="button"
            onClick={() => goToPage(activePage + 1)}
            disabled={activePage >= numPages || loading}
            aria-label="Next page"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Center: Zoom & Mode Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out"
              title="Zoom out"
              className="rounded-md p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[48px] text-center text-xs font-semibold text-slate-700">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in"
              title="Zoom in"
              className="rounded-md p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom to fit width"
                title="Fit width"
                className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setViewMode((m) => (m === "single" ? "scroll" : "single"))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
            title="Switch between single-page and continuous scroll reading"
          >
            {viewMode === "single" ? (
              <>
                <ScrollText className="h-3.5 w-3.5 text-teal-700" />
                <span>Scroll All</span>
              </>
            ) : (
              <>
                <FileText className="h-3.5 w-3.5 text-teal-700" />
                <span>Single Page</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowMobileToc((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 lg:hidden"
          >
            <List className="h-3.5 w-3.5 text-teal-700" />
            <span>Contents</span>
          </button>
        </div>

        {/* Right: Fullscreen, Open Tab & Download */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open PDF in new browser tab"
            className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>New Tab</span>
          </a>

          <a
            href={pdfUrl}
            download={pdfFileName}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
        </div>
      </div>

      {/* Mobile Collapsible TOC Drawer inside Reader */}
      {showMobileToc && (
        <div className="min-w-0 border-b border-slate-200 bg-slate-50/80 p-3 lg:hidden">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Jump to Section
          </p>
          <div className="flex max-h-56 flex-col gap-1 overflow-y-auto">
            {tableOfContents.map((item) => (
              <button
                key={`${item.pageNumber}-${item.label}`}
                type="button"
                onClick={() => {
                  goToPage(item.pageNumber);
                  setShowMobileToc(false);
                }}
                className={`flex w-full min-w-0 items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs leading-snug transition ${
                  activePage === item.pageNumber
                    ? "bg-teal-700 font-semibold text-white"
                    : "bg-white text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                }`}
              >
                <span className="min-w-0 flex-1 break-words">{item.label}</span>
                <span className="shrink-0 opacity-80">p. {item.pageNumber}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Document Viewport */}
      <div
        ref={viewportRef}
        className={
          isFullscreen
            ? "flex-1 overflow-auto bg-slate-100 p-3 sm:p-6"
            : "h-[640px] overflow-auto bg-slate-100/90 p-3 sm:h-[780px] sm:p-6"
        }
      >
        {loading && (
          <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-3 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-700 border-t-transparent" />
            <p className="text-sm font-medium text-slate-700">
              Loading {title}…
            </p>
            <p className="text-xs text-slate-500">
              Preparing {expectedPageCount} pages in the BAHR-AI interactive reader
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="mx-auto my-8 max-w-md rounded-xl border border-amber-200 bg-amber-50 p-6 text-center">
            <p className="text-sm font-semibold text-slate-900">
              Interactive reader unavailable on this view
            </p>
            <p className="mt-1.5 text-xs text-slate-600">{error}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              <a
                href={pdfUrl}
                download={pdfFileName}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Browser
              </a>
            </div>
          </div>
        )}

        {!loading && !error && pdfDoc && viewMode === "single" && (
          <div className="flex flex-col items-center">
            <PdfPageCanvas
              pdfDoc={pdfDoc}
              pageNumber={activePage}
              targetWidth={containerWidth}
              zoom={zoom}
              eager
            />
          </div>
        )}

        {!loading && !error && pdfDoc && viewMode === "scroll" && (
          <div className="flex flex-col items-center gap-5">
            {Array.from({ length: numPages }, (_, idx) => idx + 1).map((pageNum) => (
              <PdfPageCanvas
                key={pageNum}
                pdfDoc={pdfDoc}
                pageNumber={pageNum}
                targetWidth={containerWidth}
                zoom={zoom}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
