import { CategoryInfo } from "@/types/learning";

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "A",
    code: "Category A",
    title: "Introduction to Artificial Intelligence",
    shortTitle: "Intro to AI",
    description:
      "Beginner-friendly foundations covering how AI works, machine learning basics, neural networks, and AI's real-world evolution.",
    accentBg: "bg-teal-50",
    accentText: "text-teal-800",
    accentBorder: "border-teal-200",
  },
  {
    id: "B",
    code: "Category B",
    title: "Generative AI",
    shortTitle: "Generative AI",
    description:
      "Courses on large language models, generative AI applications, AI agents, and how modern foundation models work.",
    accentBg: "bg-indigo-50",
    accentText: "text-indigo-800",
    accentBorder: "border-indigo-200",
  },
  {
    id: "C",
    code: "Category C",
    title: "Prompt Engineering",
    shortTitle: "Prompt Engineering",
    description:
      "Practical techniques for writing clear instructions, structured prompts, few-shot examples, and reliable AI workflows.",
    accentBg: "bg-violet-50",
    accentText: "text-violet-800",
    accentBorder: "border-violet-200",
  },
  {
    id: "D",
    code: "Category D",
    title: "AI for Students",
    shortTitle: "AI for Students",
    description:
      "Resources focused on AI-assisted studying, academic productivity, critical evaluation, and responsible learning in schools and universities.",
    accentBg: "bg-sky-50",
    accentText: "text-sky-800",
    accentBorder: "border-sky-200",
  },
  {
    id: "E",
    code: "Category E",
    title: "Machine Learning and Data Science",
    shortTitle: "ML & Data Science",
    description:
      "Hands-on pathways covering Python programming, data analysis, classical machine learning, and deep learning.",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-800",
    accentBorder: "border-emerald-200",
  },
  {
    id: "F",
    code: "Category F",
    title: "AI for Professionals and Employability",
    shortTitle: "AI for Work",
    description:
      "Workplace productivity, business strategy, industry readiness, and employability skills for an AI-enabled economy.",
    accentBg: "bg-amber-50",
    accentText: "text-amber-800",
    accentBorder: "border-amber-200",
  },
  {
    id: "G",
    code: "Category G",
    title: "Responsible AI, Ethics and Privacy",
    shortTitle: "Responsible AI",
    description:
      "Algorithmic fairness, bias mitigation, AI safety, transparency, data privacy, and ethical deployment practices.",
    accentBg: "bg-rose-50",
    accentText: "text-rose-800",
    accentBorder: "border-rose-200",
  },
  {
    id: "H",
    code: "Category H",
    title: "Digital Literacy",
    shortTitle: "Digital Literacy",
    description:
      "Essential computing skills, internet safety, phishing awareness, cybersecurity fundamentals, and everyday digital confidence.",
    accentBg: "bg-slate-100",
    accentText: "text-slate-800",
    accentBorder: "border-slate-300",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryInfo["id"], CategoryInfo>;
