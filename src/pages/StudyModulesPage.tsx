import { ArrowLeft, BookOpen, Download, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { StudyModulesSection } from "../components/StudyModulesSection";
import { STUDY_VOLUMES } from "../data/studyModules";

export function StudyModulesPage() {
  const totalPages = STUDY_VOLUMES.reduce((sum, vol) => sum + vol.pageCount, 0);

  return (
    <div className="bg-slate-50 pb-16">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-teal-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                IPNIA Study Series · Four Structured AI Learning Volumes
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                BAHR-AI STUDY MODULES
              </h1>
              <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-slate-600">
                Read all four IPNIA structured AI learning volumes directly inside the
                BAHR-AI interactive reader or download complete PDF study guides for offline learning.
                These volumes complement our 32 curated free external courses as a self-contained study track.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <BookOpen className="h-4 w-4 text-teal-700" />
                4 Original Volumes
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <FileText className="h-4 w-4 text-teal-700" />
                {totalPages} Verified Pages
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <Download className="h-4 w-4 text-teal-700" />
                Free Online &amp; Offline PDF Access
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 4-Volume Grid */}
      <StudyModulesSection compactHeader />

      {/* Quick Chapter Overview per Volume */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Volume Sequence &amp; Reading Progression
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Follow the series sequentially from foundational prompt engineering to specialized domain workflows,
            or open any volume directly to read and download.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {STUDY_VOLUMES.map((vol) => (
              <div
                key={vol.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-teal-700">
                    <span>{vol.volumeNumber}</span>
                    <span className="text-slate-500">{vol.pageCount} pages</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                    {vol.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    For {vol.audience}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-slate-600">
                    {vol.learningAreas.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-3">
                  <Link
                    to={`/study-modules/${vol.slug}`}
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    Open Interactive Reader →
                  </Link>
                  <a
                    href={vol.pdfUrl}
                    download={vol.pdfFileName}
                    className="ml-auto text-xs font-medium text-slate-600 hover:text-slate-900"
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
