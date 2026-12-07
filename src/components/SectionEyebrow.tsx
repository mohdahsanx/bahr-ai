interface SectionEyebrowProps {
  number: string;
  label: string;
  tone?: "teal" | "indigo" | "amber";
  centered?: boolean;
}

const TONE_MAP = {
  teal: {
    line: "bg-teal-700/40",
    text: "text-teal-800",
    number: "text-teal-700",
  },
  indigo: {
    line: "bg-indigo-700/40",
    text: "text-indigo-800",
    number: "text-indigo-700",
  },
  amber: {
    line: "bg-amber-700/40",
    text: "text-amber-900",
    number: "text-amber-800",
  },
};

export function SectionEyebrow({
  number,
  label,
  tone = "teal",
  centered = false,
}: SectionEyebrowProps) {
  const styles = TONE_MAP[tone];

  return (
    <div
      className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] ${
        centered ? "justify-center" : ""
      }`}
    >
      <span aria-hidden="true" className={`h-px w-6 ${styles.line}`} />
      <span className={styles.number}>{number}</span>
      <span aria-hidden="true" className="text-slate-300">
        —
      </span>
      <span className={styles.text}>{label}</span>
    </div>
  );
}
