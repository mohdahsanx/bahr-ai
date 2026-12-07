import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { COURSE_MAP, COURSES } from "@/data/courses";
import { CATEGORY_MAP } from "@/data/categories";
import { PATHWAYS } from "@/data/pathways";
import { CourseProgressEntry, ProgressStatus } from "@/hooks/useLearningState";
import {
  CertificateBadge,
  IntegrationBadge,
  LevelBadge,
} from "@/components/IntegrationBadge";
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Info,
  PlayCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

interface CourseDetailPageProps {
  isSaved: (id: string) => boolean;
  getProgress: (id: string) => CourseProgressEntry;
  onToggleSave: (id: string) => void;
  onSetStatus: (id: string, status: ProgressStatus) => void;
  onToggleModule: (id: string, moduleTitle: string, totalModules: number) => void;
}

export function CourseDetailPage({
  isSaved,
  getProgress,
  onToggleSave,
  onSetStatus,
  onToggleModule,
}: CourseDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const course = slug ? COURSE_MAP[slug] : undefined;

  const [activeVideoId, setActiveVideoId] = useState<string | undefined>(undefined);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!course) return;
    const firstModuleVideo = course.modules.find((m) => m.youtubeId)?.youtubeId;
    setActiveVideoId(course.youtubeId ?? firstModuleVideo);
  }, [slug, course]);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">Course not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested course page does not exist in our curated library.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Free Courses
        </Link>
      </div>
    );
  }

  const category = CATEGORY_MAP[course.categoryId];
  const saved = isSaved(course.id);
  const progress = getProgress(course.id);

  const hasEmbed = Boolean(activeVideoId || course.youtubePlaylistId);
  const embedSrc = activeVideoId
    ? `https://www.youtube-nocookie.com/embed/${activeVideoId}?rel=0`
    : course.youtubePlaylistId
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${course.youtubePlaylistId}&rel=0`
    : null;

  const relatedPathways = PATHWAYS.filter((p) =>
    p.steps.some((s) => s.courseSlug === course.slug)
  );
  const relatedCourses = COURSES.filter(
    (c) => c.categoryId === course.categoryId && c.id !== course.id
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link to="/courses" className="inline-flex items-center gap-1 font-medium text-teal-700 hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" />
          Free Courses
        </Link>
        <span>/</span>
        <Link to={`/courses?category=${category.id}`} className="hover:text-slate-900">
          {category.code}: {category.shortTitle}
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-800">{course.title}</span>
      </nav>

      {/* Course Header */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${category.accentBg} ${category.accentText} ${category.accentBorder}`}
          >
            {category.code}: {category.title}
          </span>
          <IntegrationBadge mode={course.integrationMode} />
          <LevelBadge level={course.level} />
          <CertificateBadge type={course.certificateType} />
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Provided by {course.provider}
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl lg:text-4xl">
              {course.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              {course.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSave(course.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                saved
                  ? "border-teal-600 bg-teal-50 text-teal-800"
                  : "border-stone-300 bg-white text-slate-700 hover:bg-stone-50"
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
              <span>{saved ? "Saved" : "Save Course"}</span>
            </button>

            <a
              href={course.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (progress.status === "not_started") {
                  onSetStatus(course.id, "in_progress");
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
            >
              <span>
                {course.integrationMode === "external"
                  ? "Start Course Externally"
                  : "Open Official Source"}
              </span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-6 grid gap-3 border-t border-stone-100 pt-5 text-xs text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-teal-700" />
            <div>
              <span className="block font-semibold text-slate-900">Duration</span>
              <span>{course.durationLabel}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-teal-700" />
            <div>
              <span className="block font-semibold text-slate-900">Language</span>
              <span>{course.language}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-teal-700" />
            <div>
              <span className="block font-semibold text-slate-900">Access &amp; Sign-Up</span>
              <span>{course.registrationRequired ? "Free Account Required" : "No Login Required"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-teal-700" />
            <div>
              <span className="block font-semibold text-slate-900">Cost</span>
              <span>Free Course (₹0)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content + Sidebar */}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* FIRST PREFERENCE: Official Embedded Player */}
          {hasEmbed && embedSrc && (
            <section className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PlayCircle className="h-5 w-5 text-emerald-700" />
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Official Embedded Learning Player
                  </h2>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                  Authorized YouTube Embed
                </span>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950">
                <iframe
                  key={embedSrc}
                  src={embedSrc}
                  title={`${course.title} — Official Video Player`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {course.modules.some((m) => m.youtubeId) && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Select Video Lecture
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {course.modules
                      .filter((m) => Boolean(m.youtubeId))
                      .map((m) => {
                        const active = m.youtubeId === activeVideoId;
                        return (
                          <button
                            key={m.title}
                            type="button"
                            onClick={() => setActiveVideoId(m.youtubeId)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                              active
                                ? "border-teal-700 bg-teal-700 text-white"
                                : "border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100"
                            }`}
                          >
                            {m.title}
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* SECOND PREFERENCE: Direct Open-Source Curriculum Notice */}
          {course.integrationMode === "direct" && (
            <section className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" />
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Open-Licensed Curriculum Integration
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    This resource is published under an open license ({course.license ?? "Open License"}),
                    allowing us to integrate its structured curriculum and attribution directly.
                    Interactive notebooks and full lesson files open on{" "}
                    <span className="font-semibold">{course.providerDomain}</span>.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* THIRD PREFERENCE: Seamless External Course Access Notice */}
          {course.integrationMode === "external" && (
            <section className="rounded-2xl border border-stone-200 bg-amber-50/40 p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div className="flex-1">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Seamless External Course Access
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    To respect {course.provider}&rsquo;s hosting policies and interactive
                    environment, this course runs directly on{" "}
                    <strong className="text-slate-900">{course.providerDomain}</strong>. Clicking{" "}
                    <strong>Start Course on {course.provider}</strong> will open the official
                    course page in a new tab—you will be leaving BAHR-AI.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={course.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        if (progress.status === "not_started") {
                          onSetStatus(course.id, "in_progress");
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                    >
                      <span>Start Course on {course.provider}</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <span className="text-xs text-slate-500">
                      Official URL: {course.officialUrl}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Learning Objectives */}
          <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-slate-900">
              What You Will Learn
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Syllabus / Modules with Local Checklist */}
          <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Course Syllabus &amp; Modules
              </h2>
              <span className="text-xs text-slate-500">
                {progress.completedModules.length} of {course.modules.length} checked locally
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {course.modules.map((mod, idx) => {
                const checked = progress.completedModules.includes(mod.title);
                return (
                  <div
                    key={mod.title}
                    className={`flex items-start justify-between gap-3 rounded-xl border p-4 transition ${
                      checked
                        ? "border-emerald-200 bg-emerald-50/40"
                        : "border-stone-200 bg-stone-50/50"
                    }`}
                  >
                    <label className="flex flex-1 cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          onToggleModule(course.id, mod.title, course.modules.length)
                        }
                        className="mt-1 h-4 w-4 rounded border-stone-300 text-teal-700 focus:ring-teal-600"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          <span className="mr-1.5 text-slate-400">0{idx + 1}.</span>
                          {mod.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {mod.summary}
                        </p>
                      </div>
                    </label>
                    {mod.youtubeId && (
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(mod.youtubeId)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1 text-xs font-semibold text-teal-700 hover:bg-teal-50"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Play
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Personal Local Progress Card */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-slate-900">
              Your Learning Tracker
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {course.integrationMode === "external"
                ? `Progress below is saved locally in your browser as a personal study checklist. Official completion & quizzes are tracked on ${course.provider}'s site.`
                : "Progress below is saved locally in your browser so you can pick up where you left off."}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {(
                [
                  { id: "not_started", label: "Not Started" },
                  { id: "in_progress", label: "In Progress" },
                  { id: "completed", label: "Completed" },
                ] as const
              ).map((opt) => {
                const active = progress.status === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSetStatus(course.id, opt.id)}
                    className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-teal-700 bg-teal-700 text-white"
                        : "border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Access & Certificate Transparency */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-slate-900">
              Access &amp; Certificate Details
            </h2>
            <dl className="mt-3 space-y-3 text-xs">
              <div>
                <dt className="font-semibold text-slate-900">Registration</dt>
                <dd className="mt-0.5 leading-relaxed text-slate-600">
                  {course.registrationNote}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">
                  Certificate ({course.certificateType})
                </dt>
                <dd className="mt-0.5 leading-relaxed text-slate-600">
                  {course.certificateDetails}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Source Attribution &amp; License</dt>
                <dd className="mt-0.5 leading-relaxed text-slate-600">
                  {course.attributionText}
                  {course.license ? ` (${course.license})` : ""}
                </dd>
              </div>
            </dl>
          </div>

          {/* Part of Pathways */}
          {relatedPathways.length > 0 && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Included in Learning Pathways
              </h2>
              <ul className="mt-3 space-y-2">
                {relatedPathways.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/pathways/${p.slug}`}
                      className="block rounded-xl border border-indigo-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-indigo-800 hover:border-indigo-400"
                    >
                      Pathway {p.number}: {p.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related Courses */}
          {relatedCourses.length > 0 && (
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <h2 className="font-display text-base font-bold text-slate-900">
                More in {category.shortTitle}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {relatedCourses.map((rc) => (
                  <li key={rc.id}>
                    <Link
                      to={`/courses/${rc.slug}`}
                      className="block rounded-xl border border-stone-200 p-3 text-xs transition hover:border-teal-300 hover:bg-stone-50"
                    >
                      <span className="font-semibold text-slate-900">{rc.title}</span>
                      <span className="mt-0.5 block text-slate-500">{rc.provider}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
