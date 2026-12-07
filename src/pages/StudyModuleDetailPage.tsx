import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  ListOrdered,
  Users,
} from "lucide-react";
import { PdfReader } from "../components/PdfReader";
import { getStudyVolumeBySlug, STUDY_VOLUMES } from "../data/studyModules";

export function StudyModuleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const volume = getStudyVolumeBySlug(slug);
  const [activePage, setActivePage] = useState<number>(1);

  useEffect(() => {
    setActivePage(1);
  }, [slug]);

  if (!volume) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Study module not found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested IPNIA study volume could not be located in the BAHR-AI library.
        </p>
        <Link
          to="/study-modules"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Study Modules
        </Link>
      </div>
    );
  }

  const currentIdx = STUDY_VOLUMES.findIndex((item) => item.id === volume.id);
  const prevVolume = currentIdx > 0 ? STUDY_VOLUMES[currentIdx - 1] : undefined;
  const nextVolume =
    currentIdx >= 0 && currentIdx < STUDY_VOLUMES.length - 1
      ? STUDY_VOLUMES[currentIdx + 1]
      : undefined;

  return (
    <div className="bg-slate-50 pb-16">
      {/* Header Overview */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/study-modules"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-teal-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Study Modules
            </Link>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
              {volume.seriesName} · {volume.volumeNumber}
            </span>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Original Cover Thumbnail */}
            <div className="lg:col-span-3">
              <div className="mx-auto max-w-[230px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-2.5 shadow-md lg:max-w-none">
                <div className="aspect-[2/3] w-full overflow-hidden rounded-xl">
                  <img
                    src={volume.coverImageUrl}
                    alt={`${volume.volumeNumber}: ${volume.title} original cover`}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Volume Details & Learning Focus */}
            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                <span className="rounded-md bg-slate-900 px-2.5 py-1 font-semibold text-white">
                  {volume.volumeNumber} of 4
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-teal-700" />
                  {volume.pageCount} pages
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-teal-700" />
                  {volume.audience}
                </span>
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {volume.title}
              </h1>

              {volume.internalTitle && (
                <p className="mt-1.5 text-sm font-medium text-teal-800">
                  Full Edition Title: {volume.internalTitle}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {volume.description}
              </p>

              {/* Key Learning Areas */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Learning Objectives
                </h2>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {volume.learningAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#interactive-reader"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
                >
                  <BookOpen className="h-4 w-4" />
                  Read in Browser
                </a>
                <a
                  href={volume.pdfUrl}
                  download={volume.pdfFileName}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-700"
                >
                  <Download className="h-4 w-4" />
                  Download PDF ({volume.pageCount} pages)
                </a>
                <a
                  href={volume.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Full PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Verified TOC Sidebar + Interactive PDF Reader */}
      <section
        id="interactive-reader"
        className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Desktop Verified TOC Sidebar */}
          <aside className="hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4 lg:block">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <ListOrdered className="h-4 w-4 text-teal-700" />
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-slate-900">
                Table of Contents
              </h2>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Select any chapter below to jump directly to its page inside the PDF reader.
            </p>

            <nav aria-label="Volume chapters" className="mt-3 space-y-1">
              {volume.tableOfContents.map((chapter) => {
                const isActive = activePage === chapter.pageNumber;
                return (
                  <button
                    key={`${chapter.pageNumber}-${chapter.label}`}
                    type="button"
                    onClick={() => setActivePage(chapter.pageNumber)}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs leading-snug transition ${
                      isActive
                        ? "bg-teal-700 font-semibold text-white shadow-sm"
                        : "text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                    }`}
                  >
                    <span>{chapter.label}</span>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium ${
                        isActive
                          ? "bg-teal-800 text-teal-50"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      p. {chapter.pageNumber}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Interactive PDF.js Reader */}
          <div className="lg:col-span-8">
            <PdfReader
              pdfUrl={volume.pdfUrl}
              pdfFileName={volume.pdfFileName}
              title={`${volume.volumeNumber}: ${volume.title}`}
              expectedPageCount={volume.pageCount}
              tableOfContents={volume.tableOfContents}
              activePage={activePage}
              onPageChange={setActivePage}
            />
          </div>
        </div>

        {/* Previous / Next Volume Navigation */}
        <div className="mt-10 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2">
          <div>
            {prevVolume ? (
              <Link
                to={`/study-modules/${prevVolume.slug}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300 hover:shadow-md"
              >
                <ArrowLeft className="h-5 w-5 shrink-0 text-teal-700" />
                <div className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Previous Module · {prevVolume.volumeNumber}
                  </span>
                  <span className="mt-0.5 block truncate font-display text-sm font-bold text-slate-900">
                    {prevVolume.title}
                  </span>
                </div>
              </Link>
            ) : (
              <Link
                to="/study-modules"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300"
              >
                <ArrowLeft className="h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Series Overview
                  </span>
                  <span className="mt-0.5 block font-display text-sm font-bold text-slate-900">
                    View All Four Study Volumes
                  </span>
                </div>
              </Link>
            )}
          </div>

          <div>
            {nextVolume ? (
              <Link
                to={`/study-modules/${nextVolume.slug}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-right shadow-sm transition hover:border-teal-300 hover:shadow-md"
              >
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Next Module · {nextVolume.volumeNumber}
                  </span>
                  <span className="mt-0.5 block truncate font-display text-sm font-bold text-slate-900">
                    {nextVolume.title}
                  </span>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-teal-700" />
              </Link>
            ) : (
              <Link
                to="/courses"
                className="flex items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-right shadow-sm transition hover:border-teal-400"
              >
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-teal-700">
                    Continue Learning
                  </span>
                  <span className="mt-0.5 block truncate font-display text-sm font-bold text-slate-900">
                    Explore All 32 Free External Courses
                  </span>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-teal-700" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
