import { Link, useParams } from "react-router-dom";
import { PATHWAYS, PATHWAY_MAP } from "@/data/pathways";
import { COURSE_MAP } from "@/data/courses";
import { CourseProgressEntry } from "@/hooks/useLearningState";
import { IntegrationBadge, LevelBadge } from "@/components/IntegrationBadge";
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Info } from "lucide-react";

interface PathwaysPageProps {
  getProgress: (id: string) => CourseProgressEntry;
}

export function PathwaysPage({ getProgress }: PathwaysPageProps) {
  const { slug } = useParams<{ slug?: string }>();
  const activePathway = slug ? PATHWAY_MAP[slug] : undefined;

  if (slug && !activePathway) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">Pathway not found</h1>
        <Link
          to="/pathways"
          className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          View All Learning Pathways
        </Link>
      </div>
    );
  }

  // Single Pathway Roadmap View
  if (activePathway) {
    const completedCount = activePathway.steps.filter((s) => {
      const c = COURSE_MAP[s.courseSlug];
      return c ? getProgress(c.id).status === "completed" : false;
    }).length;

    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          to="/pathways"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Learning Pathways
        </Link>

        <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-bold text-indigo-800">
              Pathway {activePathway.number}
            </span>
            <LevelBadge level={activePathway.level} />
            <span className="text-xs font-medium text-slate-500">
              {activePathway.estimatedEffort}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900">
            {activePathway.title}
          </h1>
          <p className="mt-2 text-base text-slate-600">{activePathway.description}</p>
          <p className="mt-2 text-xs text-slate-500">
            <strong>Best for:</strong> {activePathway.targetAudience}
          </p>

          <div className="mt-5 flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all"
                style={{
                  width: `${Math.round((completedCount / activePathway.steps.length) * 100)}%`,
                }}
              />
            </div>
            <span className="text-xs font-semibold text-slate-700">
              {completedCount} / {activePathway.steps.length} steps completed locally
            </span>
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
            <span>
              This is a curated learning journey built by BAHR-AI from verified free courses across
              independent providers—not a single provider&rsquo;s combined credential.
            </span>
          </div>
        </div>

        {/* Steps */}
        <div className="mt-8 space-y-5">
          {activePathway.steps.map((step) => {
            const course = COURSE_MAP[step.courseSlug];
            if (!course) return null;
            const status = getProgress(course.id).status;

            return (
              <div
                key={step.stepNumber}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                        status === "completed"
                          ? "bg-emerald-600 text-white"
                          : "bg-indigo-700 text-white"
                      }`}
                    >
                      {status === "completed" ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        step.stepNumber
                      )}
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                        Step {step.stepNumber} · {step.label}
                      </span>
                      <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                        {course.title}
                      </h2>
                      <p className="text-xs font-medium text-slate-500">
                        {course.provider} · {course.durationLabel}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">{step.whyThisStep}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <IntegrationBadge mode={course.integrationMode} compact />
                        <LevelBadge level={course.level} />
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/courses/${course.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    <span>{status === "completed" ? "Review Step" : "Start Step"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // All Pathways Directory View
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-200 pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
          <Compass className="h-4 w-4" />
          Curated Learning Journeys
        </span>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          AI Learning Pathways
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          Follow step-by-step pathways organized from beginner literacy to prompt engineering,
          machine learning, student skills, and workplace employability. Each pathway sequences
          verified free resources from independent institutions.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {PATHWAYS.map((pathway) => {
          const completedCount = pathway.steps.filter((s) => {
            const c = COURSE_MAP[s.courseSlug];
            return c ? getProgress(c.id).status === "completed" : false;
          }).length;

          return (
            <article
              key={pathway.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-bold text-indigo-800">
                    Pathway {pathway.number}
                  </span>
                  <div className="flex items-center gap-2">
                    <LevelBadge level={pathway.level} />
                    <span className="text-xs text-slate-500">{pathway.estimatedEffort}</span>
                  </div>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  {pathway.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">{pathway.description}</p>
                <p className="mt-2 text-xs text-slate-500">
                  <strong>Target learners:</strong> {pathway.targetAudience}
                </p>

                <ol className="mt-5 space-y-2.5 border-t border-stone-100 pt-4">
                  {pathway.steps.map((step) => {
                    const course = COURSE_MAP[step.courseSlug];
                    const done = course ? getProgress(course.id).status === "completed" : false;
                    return (
                      <li key={step.stepNumber} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                            done
                              ? "bg-emerald-600 text-white"
                              : "bg-indigo-100 text-indigo-800"
                          }`}
                        >
                          {done ? "✓" : step.stepNumber}
                        </span>
                        <div>
                          <span className="font-semibold text-slate-900">{step.label}</span>
                          {course && (
                            <span className="block text-xs text-slate-500">
                              {course.title} · {course.provider}
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
                <span className="text-xs font-medium text-slate-600">
                  {completedCount} of {pathway.steps.length} completed locally
                </span>
                <Link
                  to={`/pathways/${pathway.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800"
                >
                  <span>Open Pathway</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
