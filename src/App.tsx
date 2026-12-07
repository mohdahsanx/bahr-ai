import { useEffect } from "react";
import { BrowserRouter, Route, Routes, Link, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/pages/HomePage";
import { CoursesCatalogPage } from "@/pages/CoursesCatalogPage";
import { CourseDetailPage } from "@/pages/CourseDetailPage";
import { PathwaysPage } from "@/pages/PathwaysPage";
import { SavedProgressPage } from "@/pages/SavedProgressPage";
import { StudyModulesPage } from "@/pages/StudyModulesPage";
import { StudyModuleDetailPage } from "@/pages/StudyModuleDetailPage";
import { useLearningState } from "@/hooks/useLearningState";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you requested could not be found.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
      >
        Return Home
      </Link>
    </div>
  );
}

export function App() {
  const {
    savedIds,
    isSaved,
    getProgress,
    toggleSaveCourse,
    setCourseStatus,
    toggleModuleComplete,
    resetProgress,
  } = useLearningState();

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900">
        <Navbar savedCount={savedIds.length} />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  isSaved={isSaved}
                  getProgress={getProgress}
                  onToggleSave={toggleSaveCourse}
                />
              }
            />
            <Route
              path="/courses"
              element={
                <CoursesCatalogPage
                  isSaved={isSaved}
                  getProgress={getProgress}
                  onToggleSave={toggleSaveCourse}
                />
              }
            />
            <Route
              path="/courses/:slug"
              element={
                <CourseDetailPage
                  isSaved={isSaved}
                  getProgress={getProgress}
                  onToggleSave={toggleSaveCourse}
                  onSetStatus={setCourseStatus}
                  onToggleModule={toggleModuleComplete}
                />
              }
            />
            <Route
              path="/pathways"
              element={<PathwaysPage getProgress={getProgress} />}
            />
            <Route
              path="/pathways/:slug"
              element={<PathwaysPage getProgress={getProgress} />}
            />
            <Route path="/study-modules" element={<StudyModulesPage />} />
            <Route path="/study-modules/:slug" element={<StudyModuleDetailPage />} />
            <Route
              path="/my-learning"
              element={
                <SavedProgressPage
                  savedIds={savedIds}
                  isSaved={isSaved}
                  getProgress={getProgress}
                  onToggleSave={toggleSaveCourse}
                  onResetProgress={resetProgress}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
