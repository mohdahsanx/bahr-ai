import { ArrowRight, BookOpen, Download, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { STUDY_VOLUMES } from "../data/studyModules";
import { SectionEyebrow } from "./SectionEyebrow";

interface StudyModulesSectionProps {
  compactHeader?: boolean;
}

export function StudyModulesSection({ compactHeader = false }: StudyModulesSectionProps) {
  return (
    <section
      id="study-modules"
      className="border-y border-stone-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            {!compactHeader ? (
              <SectionEyebrow number="05" label="Explore Our Study Modules" tone="teal" />
            ) : (
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-800">
                IPNIA Study Series · Original Digital Modules
              </p>
            )}
            <h2
              className={`mt-2 font-display font-bold tracking-tight text-slate-900 ${
                compactHeader ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
              }`}
            >
              BAHR-AI STUDY MODULES
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              <strong className="font-bold text-slate-800">
                Explore AI Through Four Structured Learning Volumes
              </strong>{" "}
              — the IPNIA Study Series complements our 32 curated free courses with
              integrated browser reading and offline PDF access.
            </p>
          </div>
          {!compactHeader && (
            <Link
              to="/study-modules"
              className="editorial-link group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800"
            >
              <span>Open Study Library</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STUDY_VOLUMES.map((volume) => (
            <article
              key={volume.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
            >
              {/* Actual Page 1 PDF Cover — preserved original aspect ratio */}
              <Link
                to={`/study-modules/${volume.slug}`}
                className="relative block border-b border-stone-200/80 bg-[#0c1220] p-4"
              >
                <div className="mx-auto aspect-[2/3] w-full max-w-[220px] overflow-hidden rounded-lg shadow-lg ring-1 ring-white/10">
                  <img
                    src={volume.coverImageUrl}
                    alt={`${volume.volumeNumber}: ${volume.title} original cover`}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <span className="absolute left-3.5 top-3.5 rounded-full bg-slate-900/90 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white ring-1 ring-white/25">
                  {volume.volumeNumber}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-bold uppercase tracking-wider text-teal-800">
                    IPNIA Series
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <FileText className="h-3.5 w-3.5 text-slate-400" />
                    {volume.pageCount} pages
                  </span>
                </div>

                <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900">
                  <Link
                    to={`/study-modules/${volume.slug}`}
                    className="transition-colors hover:text-teal-800"
                  >
                    {volume.title}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {volume.summary}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-5">
                  <Link
                    to={`/study-modules/${volume.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-teal-800"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read Module</span>
                  </Link>
                  <a
                    href={volume.pdfUrl}
                    download={volume.pdfFileName}
                    aria-label={`Download ${volume.volumeNumber} PDF`}
                    title={`Download ${volume.volumeNumber} (${volume.pageCount} pages)`}
                    className="inline-flex items-center justify-center rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:bg-white hover:text-teal-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
