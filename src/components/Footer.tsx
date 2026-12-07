import { Link } from "react-router-dom";
import { CATEGORIES } from "@/data/categories";
import { STUDY_VOLUMES } from "@/data/studyModules";
import { publicUrl } from "@/utils/assets";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center rounded-lg bg-[#0d1224] px-2.5 py-1.5 shadow-sm ring-1 ring-slate-200/80">
                <img
                  src={publicUrl("assets/branding/bahr-ai-horizon-logo.png")}
                  alt="BAHR-AI Horizon Logo"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                  BAHR-AI
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-teal-700">
                  A Digital Education Initiative · AI-Ready Learning Platform
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-700">
              Quality AI education should not be a privilege. Our mission is to make AI learning
              accessible to everyone through free educational resources and an affordable
              ₹1-per-course learning model.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-500">
              All curated free courses belong to their respective creators, universities, and
              public institutions. External courses open directly on official provider portals.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
              Platform
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/courses" className="editorial-link hover:text-teal-800">
                  Free Courses Library →
                </Link>
              </li>
              <li>
                <Link to="/pathways" className="editorial-link hover:text-teal-800">
                  Learning Pathways →
                </Link>
              </li>
              <li>
                <Link to="/study-modules" className="editorial-link font-bold text-slate-800 hover:text-teal-800">
                  BAHR-AI Study Modules →
                </Link>
                <ul className="mt-2 space-y-1.5 border-l border-stone-200 pl-3 text-xs text-slate-500">
                  {STUDY_VOLUMES.map((vol) => (
                    <li key={vol.id}>
                      <Link
                        to={`/study-modules/${vol.slug}`}
                        className="transition-colors hover:text-teal-800 hover:underline"
                      >
                        {vol.volumeNumber}: {vol.title.split(":")[0]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <Link to="/my-learning" className="editorial-link hover:text-teal-800">
                  Saved &amp; Local Progress →
                </Link>
              </li>
              <li>
                <Link to="/#one-rupee-vision" className="editorial-link hover:text-amber-800">
                  ₹1 Learning Model →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
              Course Categories
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-600">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/courses?category=${cat.id}`}
                    className="transition-colors hover:text-teal-800 hover:underline"
                  >
                    {cat.code}: {cat.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-stone-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>BAHR-AI — A Digital Education Initiative · Zero paywalls on free resources.</p>
          <p>Progress saved locally on your browser unless completed on an external provider.</p>
        </div>
      </div>
    </footer>
  );
}
