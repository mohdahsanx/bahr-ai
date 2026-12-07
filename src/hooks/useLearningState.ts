import { useState, useEffect, useCallback } from "react";

export type ProgressStatus = "not_started" | "in_progress" | "completed";

export interface CourseProgressEntry {
  status: ProgressStatus;
  completedModules: string[];
  updatedAt: string;
}

interface LearningStorageState {
  savedIds: string[];
  progress: Record<string, CourseProgressEntry>;
}

const STORAGE_KEY = "bahr_ai_learning_state_v1";
const LEGACY_STORAGE_KEY = "vidyaai_learning_state_v1";

const DEFAULT_STATE: LearningStorageState = {
  savedIds: [],
  progress: {},
};

function readStorage(): LearningStorageState {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LearningStorageState>;
    return {
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useLearningState() {
  const [state, setState] = useState<LearningStorageState>(() => readStorage());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode errors cleanly
    }
  }, [state]);

  const toggleSaveCourse = useCallback((courseId: string) => {
    setState((prev) => {
      const exists = prev.savedIds.includes(courseId);
      return {
        ...prev,
        savedIds: exists
          ? prev.savedIds.filter((id) => id !== courseId)
          : [...prev.savedIds, courseId],
      };
    });
  }, []);

  const setCourseStatus = useCallback((courseId: string, status: ProgressStatus) => {
    setState((prev) => {
      const existing = prev.progress[courseId] ?? {
        status: "not_started",
        completedModules: [],
        updatedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [courseId]: {
            ...existing,
            status,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const toggleModuleComplete = useCallback((courseId: string, moduleTitle: string, totalModules: number) => {
    setState((prev) => {
      const existing = prev.progress[courseId] ?? {
        status: "not_started",
        completedModules: [],
        updatedAt: new Date().toISOString(),
      };
      const hasModule = existing.completedModules.includes(moduleTitle);
      const nextModules = hasModule
        ? existing.completedModules.filter((m) => m !== moduleTitle)
        : [...existing.completedModules, moduleTitle];

      let nextStatus: ProgressStatus = existing.status;
      if (nextModules.length === 0) {
        nextStatus = "not_started";
      } else if (totalModules > 0 && nextModules.length >= totalModules) {
        nextStatus = "completed";
      } else {
        nextStatus = "in_progress";
      }

      return {
        ...prev,
        progress: {
          ...prev.progress,
          [courseId]: {
            status: nextStatus,
            completedModules: nextModules,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const isSaved = useCallback(
    (courseId: string) => state.savedIds.includes(courseId),
    [state.savedIds]
  );

  const getProgress = useCallback(
    (courseId: string): CourseProgressEntry =>
      state.progress[courseId] ?? {
        status: "not_started",
        completedModules: [],
        updatedAt: "",
      },
    [state.progress]
  );

  return {
    savedIds: state.savedIds,
    progress: state.progress,
    toggleSaveCourse,
    setCourseStatus,
    toggleModuleComplete,
    resetProgress,
    isSaved,
    getProgress,
  };
}
