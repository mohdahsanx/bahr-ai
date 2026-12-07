import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { CATEGORIES } from "@/data/categories";
import { COURSES } from "@/data/courses";
import { CourseCard } from "@/components/CourseCard";
import { ProgressStatus } from "@/hooks/useLearningState";
import { CategoryId, CourseLevel, IntegrationMode } from "@/types/learning";
import { Filter, Search, X } from "lucide-react";

interface CoursesCatalogPageProps {
  isSaved: (id: string) => boolean;
  getProgress: (id: string) => { status: ProgressStatus };
  onToggleSave: (id: string) => void;
}

const LEVELS: Array<"ALL" | CourseLevel> = ["ALL", "Beginner", "Intermediate", "Advanced"];
const MODES: Array<{ value: "ALL" | IntegrationMode; label: string }> = [
  { value: "ALL", label: "All Formats" },
  { value: "embedded", label: "Watch Here (Embedded)" },
  { value: "direct", label: "Open Curriculum" },
  { value: "external", label: "Official External Course" },
];

export function CoursesCatalogPage({
  isSaved,
  getProgress,
  onToggleSave,
}: CoursesCatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const selectedCategory = (searchParams.get("category") ?? "ALL") as "ALL" | CategoryId;
  const selectedLevel = (searchParams.get("level") ?? "ALL") as "ALL" | CourseLevel;
  const selectedMode = (searchParams.get("mode") ?? "ALL") as "ALL" | IntegrationMode;
  const freeCertOnly = searchParams.get("cert") === "free";

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "ALL" || value === "false") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (selectedCategory !== "ALL" && course.categoryId !== selectedCategory) return false;
      if (selectedLevel !== "ALL" && course.level !== selectedLevel) return false;
      if (selectedMode !== "ALL" && course.integrationMode !== selectedMode) return false;
      if (
        freeCertOnly &&
        course.certificateType !== "Free Certificate" &&
        course.certificateType !== "Free Digital Badge"
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        course.title,
        course.provider,
        course.description,
        ...course.tags,
        ...course.objectives,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory, selectedLevel, selectedMode, freeCertOnly]);

  const hasActiveFilters =
    Boolean(query) ||
    selectedCategory !== "ALL" ||
    selectedLevel !== "ALL" ||
    selectedMode !== "ALL" ||
    freeCertOnly;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-stone-200 pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
          Free Courses Library · ₹0 Always
        </span>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          FREE COURSES — Learn AI. Build Skills. Prepare for the Future.
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          Explore {COURSES.length} verified free AI, Python, machine learning, prompt engineering,
          ethics, and digital literacy courses. Watch embedded video courses right on this platform
          or launch external provider portals with full transparency.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="mt-6 space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder="Search by topic, provider (Google, Microsoft, Kaggle, CS50, MIT)..."
              aria-label="Search courses"
              className="w-full rounded-xl border border-stone-300 bg-stone-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by difficulty level"
              value={selectedLevel}
              onChange={(e) => updateParam("level", e.target.value)}
              className="rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:border-teal-600 focus:outline-none"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "ALL" ? "All Levels" : lvl}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by integration format"
              value={selectedMode}
              onChange={(e) => updateParam("mode", e.target.value)}
              className="rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:border-teal-600 focus:outline-none"
            >
              {MODES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-stone-50">
              <input
                type="checkbox"
                checked={freeCertOnly}
                onChange={(e) => updateParam("cert", e.target.checked ? "free" : "false")}
                className="h-4 w-4 rounded border-stone-300 text-teal-700 focus:ring-teal-600"
              />
              <span>Free Certificate / Badge</span>
            </label>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5" />
            Categories:
          </span>
          <button
            type="button"
            onClick={() => updateParam("category", "ALL")}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              selectedCategory === "ALL"
                ? "bg-slate-900 text-white"
                : "bg-stone-100 text-slate-700 hover:bg-stone-200"
            }`}
          >
            All ({COURSES.length})
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateParam("category", cat.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "border-teal-700 bg-teal-700 text-white"
                    : "border-stone-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50"
                }`}
              >
                {cat.id}: {cat.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Results Count + Clear */}
        <div className="flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-slate-600">
          <span>
            Showing <strong className="text-slate-900">{filteredCourses.length}</strong> of{" "}
            {COURSES.length} free resources
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-900"
            >
              <X className="h-3.5 w-3.5" />
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-slate-900">
            No matching courses found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search query or selecting a broader category or level.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-4 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isSaved={isSaved(course.id)}
              progressStatus={getProgress(course.id).status}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </div>
  );
}
