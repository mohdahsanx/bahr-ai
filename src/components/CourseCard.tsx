import { Link } from "react-router-dom";
import { Course } from "@/types/learning";
import { CATEGORY_MAP } from "@/data/categories";
import { ProgressStatus } from "@/hooks/useLearningState";
import {
  CertificateBadge,
  IntegrationBadge,
  LevelBadge,
} from "@/components/IntegrationBadge";
import { ArrowRight, Bookmark, CheckCircle2, Clock } from "lucide-react";

interface CourseCardProps {
  course: Course;
  isSaved: boolean;
  progressStatus: ProgressStatus;
  onToggleSave: (courseId: string) => void;
}

export function CourseCard({
  course,
  isSaved,
  progressStatus,
  onToggleSave,
}: CourseCardProps) {
  const category = CATEGORY_MAP[course.categoryId];

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${category.accentBg} ${category.accentText} ${category.accentBorder}`}
          >
            {category.code} · {category.shortTitle}
          </span>
          <button
            type="button"
            onClick={() => onToggleSave(course.id)}
            aria-label={isSaved ? `Remove ${course.title} from saved` : `Save ${course.title}`}
            className={`rounded-lg p-1.5 transition ${
              isSaved
                ? "bg-teal-50 text-teal-700 ring-1 ring-teal-200"
                : "text-slate-400 hover:bg-stone-100 hover:text-slate-700"
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>

        <p className="mt-3.5 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
          {course.provider}
        </p>

        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-teal-800">
          <Link to={`/courses/${course.slug}`} className="focus:outline-none">
            {course.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {course.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <IntegrationBadge mode={course.integrationMode} compact />
          <LevelBadge level={course.level} />
          <CertificateBadge type={course.certificateType} />
        </div>
      </div>

      <div className="mt-5 border-t border-stone-100 pt-4">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {course.durationLabel}
          </span>
          {progressStatus === "completed" && (
            <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Completed
            </span>
          )}
          {progressStatus === "in_progress" && (
            <span className="font-bold text-teal-700">In progress</span>
          )}
        </div>

        <Link
          to={`/courses/${course.slug}`}
          className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-teal-700"
        >
          <span>{course.integrationMode === "embedded" ? "Watch & Learn" : "View Course"}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
