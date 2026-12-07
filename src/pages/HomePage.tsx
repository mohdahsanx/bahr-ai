import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CATEGORIES } from "@/data/categories";
import { COURSES, COURSE_MAP } from "@/data/courses";
import { PATHWAYS } from "@/data/pathways";
import { STUDY_VOLUMES } from "@/data/studyModules";
import { CourseCard } from "@/components/CourseCard";
import { StudyModulesSection } from "@/components/StudyModulesSection";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ProgressStatus } from "@/hooks/useLearningState";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  PlayCircle,
  Search,
} from "lucide-react";

interface HomePageProps {
  isSaved: (id: string) => boolean;
  getProgress: (id: string) => { status: ProgressStatus };
  onToggleSave: (id: string) => void;
}

const FEATURED_SLUGS = [
  "yuva-ai-for-all-indiaai",
  "google-introduction-to-generative-ai",
  "microsoft-generative-ai-for-beginners",
  "elements-of-ai-introduction",
  "kaggle-intro-to-machine-learning",
  "hp-life-ai-for-business-professionals",
];

export function HomePage({ isSaved, getProgress, onToggleSave }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [expandedPathways, setExpandedPathways] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();

  const featuredCourses = FEATURED_SLUGS.map((slug) => COURSE_MAP[slug]).filter(Boolean);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : "/courses");
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail.trim()) return;
    setWaitlistSubmitted(true);
    setWaitlistEmail("");
  };

  const togglePathwayDetails = (pathwayId: string) => {
    setExpandedPathways((prev) => ({
      ...prev,
      [pathwayId]: !prev[pathwayId],
    }));
  };

  return (
    <div>
      {/* 01 · HERO SECTION & 02 · THREE FEATURE CARDS */}
      <section className="border-b border-stone-200 bg-gradient-to-b from-teal-50/55 via-white to-stone-50/90">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow number="01" label="Our Mission" tone="teal" centered />

            <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
              BAHR-AI — A Digital Education Initiative · AI-Ready Learning Platform
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Learn AI Without Financial <em className="italic text-teal-800">Barriers</em>.
            </h1>

            <blockquote className="mx-auto mt-6 max-w-2xl rounded-2xl border border-stone-200/90 border-l-4 border-l-teal-700 bg-white/95 px-6 py-5 text-left text-base leading-relaxed text-slate-700 shadow-sm sm:text-[17px]">
              “Quality AI education should not be a privilege. Our mission is to make AI learning
              accessible to everyone through free educational resources and an affordable
              ₹1-per-course learning model.”
            </blockquote>

            {/* Quick Course Search */}
            <form
              onSubmit={handleHeroSearch}
              className="mx-auto mt-7 flex max-w-2xl flex-col gap-2.5 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search free AI courses (Python, Prompting, Ethics)..."
                  aria-label="Search free AI courses"
                  className="w-full rounded-xl border border-stone-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-teal-800 hover:shadow"
              >
                <span>Find Courses</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </form>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition-all duration-200 hover:border-teal-700 hover:text-teal-800"
              >
                <BookOpen className="h-4 w-4 text-teal-700" />
                <span>Browse All {COURSES.length} Free Courses</span>
              </Link>
              <Link
                to="/pathways"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-stone-50/90 px-5 py-2.5 text-sm font-bold text-slate-800 transition-all duration-200 hover:border-indigo-400 hover:bg-white hover:text-indigo-800"
              >
                <Compass className="h-4 w-4 text-indigo-700" />
                <span>Explore 5 Learning Pathways</span>
              </Link>
            </div>

            {/* Concise Evidence-Based Ledger */}
            <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-stone-200/80 pt-5 text-xs font-medium text-slate-600">
              <span>
                <strong className="font-bold text-slate-900">{COURSES.length}</strong> Verified Free Courses
              </span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>
                <strong className="font-bold text-slate-900">{CATEGORIES.length}</strong> Core Categories
              </span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>
                <strong className="font-bold text-slate-900">{PATHWAYS.length}</strong> Learning Pathways
              </span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>
                <strong className="font-bold text-slate-900">{STUDY_VOLUMES.length}</strong> IPNIA Study Volumes
              </span>
            </div>
          </div>

          {/* 02 · THREE FEATURE CARDS */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="mb-4 flex items-center justify-between">
              <SectionEyebrow number="02" label="Learn for Free" tone="teal" />
              <span className="hidden text-xs text-slate-500 sm:inline">
                Zero paywalls · Direct provider attribution
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="flex h-full flex-col rounded-2xl border border-stone-200/90 border-t-2 border-t-emerald-600 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                    <PlayCircle className="h-4 w-4" />
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Watch &amp; Learn Here
                  </h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Official YouTube lectures from Harvard CS50, MIT, Google Cloud, Microsoft, Khan
                  Academy &amp; IndiaAI embedded directly on course pages.
                </p>
              </div>

              <div className="flex h-full flex-col rounded-2xl border border-stone-200/90 border-t-2 border-t-amber-600 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200/80">
                    <Award className="h-4 w-4" />
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Verified Free Access
                  </h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Every course clearly states registration requirements, certificate cost (free vs.
                  optional exam), and official provider attribution.
                </p>
              </div>

              <div className="flex h-full flex-col rounded-2xl border border-stone-200/90 border-t-2 border-t-teal-700 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800 ring-1 ring-teal-200/80">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Structured Pathways
                  </h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Follow 5 curated learning journeys for beginners, prompt practitioners, ML
                  learners, students, and working professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · FREE COURSES LIBRARY SECTION (8 CATEGORIES + FEATURED) */}
      <section id="free-courses" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <SectionEyebrow number="03" label="Explore the Learning Library" tone="teal" />
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              FREE COURSES — Learn AI. Build Skills. Prepare for the Future.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {COURSES.length} verified courses across 8 categories from Google, Microsoft Learn,
              IBM SkillsBuild, Kaggle, Hugging Face, NVIDIA, DeepLearning.AI, Khan Academy,
              SWAYAM Plus, IndiaAI, Harvard &amp; MIT.
            </p>
          </div>
          <Link
            to="/courses"
            className="editorial-link group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800"
          >
            <span>View full library</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* 8 Categories Grid */}
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = COURSES.filter((c) => c.categoryId === category.id).length;
            return (
              <Link
                key={category.id}
                to={`/courses?category=${category.id}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${category.accentBg} ${category.accentText} ${category.accentBorder}`}
                    >
                      {category.code}
                    </span>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                      {count} courses
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-teal-800">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {category.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 group-hover:text-teal-800">
                  <span>Explore category</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Featured Free Courses */}
        <div className="mt-14 border-t border-stone-200/80 pt-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                Featured Free Courses
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                High-impact starting points across embedded video courses and verified provider portals.
              </p>
            </div>
            <Link
              to="/courses"
              className="editorial-link group inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800"
            >
              <span>Filter &amp; search all {COURSES.length}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                isSaved={isSaved(course.id)}
                progressStatus={getProgress(course.id).status}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 04 · STRUCTURED LEARNING PATHWAYS */}
      <section className="border-y border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow number="04" label="Follow a Learning Pathway" tone="indigo" />
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Structured Learning Pathways
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Not sure where to start? Follow a step-by-step pathway curated from independent free
                providers.
              </p>
            </div>
            <Link
              to="/pathways"
              className="editorial-link group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-indigo-800"
            >
              <span>Explore all 5 pathways</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PATHWAYS.map((pathway) => {
              const isExpanded = Boolean(expandedPathways[pathway.id]);
              return (
                <article
                  key={pathway.id}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200/90 bg-stone-50/75 p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="uppercase tracking-wider text-indigo-700">
                        Pathway 0{pathway.number}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                          <Clock className="h-3 w-3" />
                          {pathway.estimatedEffort}
                        </span>
                        <span className="rounded-full border border-indigo-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-indigo-800">
                          {pathway.level}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-800">
                      <Link to={`/pathways/${pathway.slug}`} className="focus:outline-none">
                        {pathway.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {pathway.subtitle}
                    </p>

                    {/* Numbered Visual Journey Rail */}
                    <ol className="relative mt-5 space-y-3 border-l-2 border-indigo-200/80 pl-5 text-xs text-slate-700">
                      {pathway.steps.map((step) => (
                        <li key={step.stepNumber} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[29px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-indigo-300 bg-white text-[10px] font-bold text-indigo-800"
                          >
                            {step.stepNumber}
                          </span>
                          <span className="block font-bold text-slate-800">{step.label}</span>
                          {isExpanded && (
                            <span className="mt-1 block leading-relaxed text-slate-600">
                              {step.whyThisStep}
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-4">
                    <button
                      type="button"
                      onClick={() => togglePathwayDetails(pathway.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 transition hover:text-indigo-800"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="h-3.5 w-3.5" />
                          <span>Hide step rationale</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-3.5 w-3.5" />
                          <span>Preview step details</span>
                        </>
                      )}
                    </button>

                    <Link
                      to={`/pathways/${pathway.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900"
                    >
                      <span>Open roadmap</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 · BAHR-AI STUDY MODULES (IPNIA SERIES) */}
      <StudyModulesSection />

      {/* 06 · FREE COURSES vs ₹1 LEARNING MODEL */}
      <section id="one-rupee-vision" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow
            number="06"
            label="Affordable Education for Everyone"
            tone="amber"
            centered
          />
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Free Curated Courses Today, Structured ₹1 Courses Ahead.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            We keep free open courses and our upcoming ₹1 learning model strictly separate — there is
            never a paywall on any free resource.
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {/* ₹0 Free Courses Card */}
          <div className="flex h-full flex-col justify-between rounded-2xl border-2 border-teal-200 bg-white p-7 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-4">
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
                  Available Now
                </span>
                <span className="font-display text-2xl font-bold text-teal-700">₹0</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-900">FREE COURSES</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Existing high-quality AI, Python, prompt engineering, ethics, and digital literacy
                courses curated and integrated from trusted global and Indian institutions.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-stone-100 pt-4 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  <span>No payment or card details ever required for free library courses</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  <span>Direct embedded lectures + seamless official provider links</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  <span>Transparent certificate &amp; registration info on every course page</span>
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <Link
                to="/courses"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-teal-800 hover:shadow"
              >
                <span>Start Learning Free</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Proposed ₹1 Learning Model Card */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-200/90 bg-amber-50/45 p-7 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-amber-200/70 pb-4">
                <span className="rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                  Future Phase · Proposed Model
                </span>
                <span className="font-display text-2xl font-bold text-amber-800">₹1 / course</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                ₹1 LEARNING MODEL
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Upcoming original, hyper-affordable structured micro-courses designed for learners who
                want localized practice exercises, regional examples, and guided assessments at a
                symbolic ₹1 price point.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-amber-200/60 pt-4 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <span>Proposed nominal ₹1 model for future structured original tracks</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <span>Completely separate from the free external/embedded library</span>
                </li>
              </ul>
            </div>

            {waitlistSubmitted ? (
              <div className="mt-7 rounded-xl border border-emerald-200 bg-white p-4 text-sm font-medium text-emerald-800 shadow-sm">
                Thank you! Your interest in future ₹1 micro-courses has been noted locally.
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  required
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  placeholder="Enter email for ₹1 course launch updates"
                  aria-label="Email for ₹1 course launch updates"
                  className="flex-1 rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-amber-800 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-900"
                >
                  Notify Me
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
