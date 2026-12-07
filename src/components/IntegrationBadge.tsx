import { IntegrationMode, CertificateType, CourseLevel } from "@/types/learning";
import { PlayCircle, BookOpen, ExternalLink, Award } from "lucide-react";

const MODE_CONFIG: Record<
  IntegrationMode,
  { label: string; shortLabel: string; className: string; icon: typeof PlayCircle }
> = {
  embedded: {
    label: "Embedded Video Course",
    shortLabel: "Watch Here",
    className: "bg-emerald-50 text-emerald-800 border-emerald-200",
    icon: PlayCircle,
  },
  direct: {
    label: "Open Curriculum + Source",
    shortLabel: "Open Curriculum",
    className: "bg-indigo-50 text-indigo-800 border-indigo-200",
    icon: BookOpen,
  },
  external: {
    label: "Official External Course",
    shortLabel: "External Portal",
    className: "bg-slate-100 text-slate-700 border-slate-200",
    icon: ExternalLink,
  },
};

export function IntegrationBadge({
  mode,
  compact = false,
}: {
  mode: IntegrationMode;
  compact?: boolean;
}) {
  const cfg = MODE_CONFIG[mode];
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{compact ? cfg.shortLabel : cfg.label}</span>
    </span>
  );
}

const LEVEL_CLASSES: Record<CourseLevel, string> = {
  Beginner: "bg-teal-50 text-teal-800 border-teal-200",
  Intermediate: "bg-amber-50 text-amber-800 border-amber-200",
  Advanced: "bg-rose-50 text-rose-800 border-rose-200",
};

export function LevelBadge({ level }: { level: CourseLevel }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${LEVEL_CLASSES[level]}`}
    >
      {level}
    </span>
  );
}

export function CertificateBadge({ type }: { type: CertificateType }) {
  const isFreeCert = type === "Free Certificate" || type === "Free Digital Badge";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        isFreeCert
          ? "bg-amber-50 text-amber-900 border-amber-200"
          : "bg-stone-100 text-stone-700 border-stone-200"
      }`}
    >
      <Award className="h-3 w-3 shrink-0" />
      <span>{type}</span>
    </span>
  );
}
