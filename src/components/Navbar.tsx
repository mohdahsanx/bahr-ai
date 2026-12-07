import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Bookmark, Menu, X } from "lucide-react";
import { publicUrl } from "@/utils/assets";

interface NavbarProps {
  savedCount: number;
}

export function Navbar({ savedCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 py-1 text-[13px] xl:text-sm transition-colors ${
      isActive
        ? "font-bold text-teal-800"
        : "font-normal text-slate-600 hover:text-slate-900"
    }`;

  const renderLabel = (label: string, isActive: boolean) => (
    <>
      {isActive && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700"
        />
      )}
      <span>{label}</span>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 rounded-lg"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex items-center justify-center rounded-lg bg-[#0d1224] px-2 py-1 shadow-sm ring-1 ring-slate-200/80">
            <img
              src={publicUrl("assets/branding/bahr-ai-horizon-logo.png")}
              alt="BAHR-AI Horizon Logo"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </div>
          <div className="leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              BAHR-AI
            </span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.07em] text-teal-700 xl:text-[10px] xl:tracking-[0.1em]">
              A Digital Education Initiative
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-3 whitespace-nowrap lg:flex xl:gap-5"
        >
          <NavLink to="/" end className={navLinkClass}>
            {({ isActive }) => renderLabel("Home", isActive)}
          </NavLink>
          <NavLink to="/courses" className={navLinkClass}>
            {({ isActive }) => renderLabel("Free Courses", isActive)}
          </NavLink>
          <NavLink to="/pathways" className={navLinkClass}>
            {({ isActive }) => renderLabel("Learning Pathways", isActive)}
          </NavLink>
          <NavLink to="/study-modules" className={navLinkClass}>
            {({ isActive }) => renderLabel("Study Modules", isActive)}
          </NavLink>
          <NavLink to="/my-learning" className={navLinkClass}>
            {({ isActive }) => (
              <span className="inline-flex items-center gap-1.5">
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700"
                  />
                )}
                <Bookmark className="h-3.5 w-3.5 shrink-0" />
                <span>My Learning</span>
                {savedCount > 0 && (
                  <span className="rounded-full border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-[11px] font-bold text-teal-800">
                    {savedCount}
                  </span>
                )}
              </span>
            )}
          </NavLink>
          <Link
            to="/#one-rupee-vision"
            className="inline-flex items-center py-1 text-[13px] font-normal text-amber-800 transition-colors hover:text-amber-900 xl:text-sm"
          >
            ₹1 Vision
          </Link>
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            to="/courses"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-teal-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-teal-800 hover:shadow xl:px-5 xl:text-sm"
          >
            <span>Explore Free Library</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg p-2 text-slate-700 transition hover:bg-stone-100 lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 shadow-sm lg:hidden">
          <div className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-sm ${
                  isActive ? "bg-teal-50/70 font-bold text-teal-800" : "text-slate-700"
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              {({ isActive }) => renderLabel("Home", isActive)}
            </NavLink>
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-sm ${
                  isActive ? "bg-teal-50/70 font-bold text-teal-800" : "text-slate-700"
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              {({ isActive }) => renderLabel("Free Courses Library", isActive)}
            </NavLink>
            <NavLink
              to="/pathways"
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-sm ${
                  isActive ? "bg-teal-50/70 font-bold text-teal-800" : "text-slate-700"
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              {({ isActive }) => renderLabel("Learning Pathways", isActive)}
            </NavLink>
            <NavLink
              to="/study-modules"
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-sm ${
                  isActive ? "bg-teal-50/70 font-bold text-teal-800" : "text-slate-700"
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              {({ isActive }) => renderLabel("Study Modules", isActive)}
            </NavLink>
            <NavLink
              to="/my-learning"
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-sm ${
                  isActive ? "bg-teal-50/70 font-bold text-teal-800" : "text-slate-700"
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              {({ isActive }) =>
                renderLabel(`My Learning (${savedCount} saved)`, isActive)
              }
            </NavLink>
            <Link
              to="/#one-rupee-vision"
              className="rounded-lg px-2.5 py-2.5 text-sm text-amber-800 hover:bg-amber-50/60"
              onClick={() => setMobileOpen(false)}
            >
              ₹1 Learning Model Vision
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-teal-700 px-4 py-2.5 text-sm font-bold text-white"
            >
              <span>Browse Free Courses</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
