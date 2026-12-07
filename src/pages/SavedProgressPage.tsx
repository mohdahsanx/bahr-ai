import { Link } from "react-router-dom";
import { COURSES } from "@/data/courses";
import { CourseCard } from "@/components/CourseCard";
import { CourseProgressEntry } from "@/hooks/useLearningState";
import { Bookmark, CheckCircle2, Clock, Info, Trash2 } from "lucide-react";

interface SavedProgressPageProps {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  getProgress: (id: string) => CourseProgressEntry;
  onToggleSave: (id: string) => void;
  onResetProgress: () => void;
}

export function SavedProgressPage({
  savedIds,
  isSaved,
  getProgress,
  onToggleSave,
  onResetProgress,
}: SavedProgressPageProps) {
  const savedCourses = COURSES.filter((c) => savedIds.includes(c.id));
  const inProgressCourses = COURSES.filter(
    (c) => getProgress(c.id).status === "in_progress"
  );
  const completedCourses = COURSES.filter(
    (c) => getProgress(c.id).status === "completed"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Personal Study Workspace
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            My Saved Courses &amp; Progress
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Keep track of bookmarked courses, embedded modules you have watched, and external
            courses you have started.
          </p>
        </div>

        {(savedCourses.length > 0 ||
          inProgressCourses.length > 0 ||
          completedCourses.length > 0) && (
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reset Local Progress
          </button>
        )}
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-stone-200 bg-white p-4 text-xs text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
        <p>
          <strong>Local Browser Tracking:</strong> Saved courses and completion status are stored
          on this device&rsquo;s browser. For externally hosted courses (such as Kaggle, Microsoft
          Learn, Elements of AI, or HP LIFE), official quiz grades and certificates are tracked
          inside your account on that provider&rsquo;s website.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Bookmark className="h-4 w-4 text-teal-700" />
            Saved Courses
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {savedCourses.length}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Clock className="h-4 w-4 text-amber-600" />
            In Progress
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {inProgressCourses.length}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Completed on Device
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {completedCourses.length}
          </p>
        </div>
      </div>

      {/* Empty State */}
      {savedCourses.length === 0 &&
      inProgressCourses.length === 0 &&
      completedCourses.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Your learning list is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Bookmark any free course or check off modules while watching embedded lectures to build
            your personal study list.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/courses"
              className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Browse Free Courses
            </Link>
            <Link
              to="/pathways"
              className="rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-stone-50"
            >
              Choose a Learning Pathway
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {inProgressCourses.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">In Progress</h2>
              <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {inProgressCourses.map((c) => (
                  <CourseCard
                    key={c.id}
                    course={c}
                    isSaved={isSaved(c.id)}
                    progressStatus={getProgress(c.id).status}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            </section>
          )}

          {savedCourses.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">Saved Courses</h2>
              <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {savedCourses.map((c) => (
                  <CourseCard
                    key={c.id}
                    course={c}
                    isSaved={isSaved(c.id)}
                    progressStatus={getProgress(c.id).status}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            </section>
          )}

          {completedCourses.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Completed (Marked on Device)
              </h2>
              <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {completedCourses.map((c) => (
                  <CourseCard
                    key={c.id}
                    course={c}
                    isSaved={isSaved(c.id)}
                    progressStatus={getProgress(c.id).status}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
