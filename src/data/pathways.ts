import { Pathway } from "@/types/learning";

export const PATHWAYS: Pathway[] = [
  {
    id: "pathway-ai-beginner",
    slug: "ai-beginner",
    number: 1,
    title: "AI Beginner",
    subtitle: "Build a rock-solid foundation from zero coding experience",
    level: "Beginner",
    targetAudience: "Absolute beginners, first-time learners, and curious citizens",
    estimatedEffort: "4 steps · Self-paced",
    description:
      "Start with plain-language AI fundamentals, understand how generative AI and language models work, explore everyday AI tools, and finish with responsible AI principles.",
    steps: [
      {
        stepNumber: 1,
        label: "Introduction to Artificial Intelligence",
        courseSlug: "elements-of-ai-introduction",
        whyThisStep: "Understand what AI actually is without math or coding jargon.",
      },
      {
        stepNumber: 2,
        label: "Understanding Generative AI",
        courseSlug: "google-introduction-to-generative-ai",
        whyThisStep: "Learn how modern generative models differ from classic machine learning.",
      },
      {
        stepNumber: 3,
        label: "Introduction to AI Tools & Everyday Literacy",
        courseSlug: "yuva-ai-for-all-indiaai",
        whyThisStep: "See practical everyday AI workflows and structured prompting.",
      },
      {
        stepNumber: 4,
        label: "Responsible AI Fundamentals",
        courseSlug: "microsoft-embrace-responsible-ai-principles",
        whyThisStep: "Learn fairness, privacy, safety, and accountability from day one.",
      },
    ],
  },
  {
    id: "pathway-prompt-engineering",
    slug: "prompt-engineering-practitioner",
    number: 2,
    title: "Become a Prompt Engineering Practitioner",
    subtitle: "Move from casual chatting to reliable, structured AI instructions",
    level: "Beginner",
    targetAudience: "Students, writers, analysts, and developers using LLMs daily",
    estimatedEffort: "4 steps · Self-paced",
    description:
      "Master how large language models interpret instructions, practice core prompt patterns, apply developer-grade techniques, and learn how to prevent hallucinations.",
    steps: [
      {
        stepNumber: 1,
        label: "Understanding Large Language Models",
        courseSlug: "google-introduction-to-large-language-models",
        whyThisStep: "Grasp how LLMs process context and why prompt framing matters.",
      },
      {
        stepNumber: 2,
        label: "Introduction to Prompt Engineering",
        courseSlug: "microsoft-prompt-engineering-fundamentals-and-advanced",
        whyThisStep: "Watch guided video lessons on cues, few-shot, and chain-of-thought.",
      },
      {
        stepNumber: 3,
        label: "Effective Prompt Design & Practical Patterns",
        courseSlug: "deeplearning-chatgpt-prompt-engineering-for-developers",
        whyThisStep: "Practice summarizing, inferring, transforming, and iterative refinement.",
      },
      {
        stepNumber: 4,
        label: "Structured & Advanced Prompting Workbook",
        courseSlug: "anthropic-prompt-engineering-interactive-tutorial",
        whyThisStep: "Master XML separation, role assignment, and hallucination reduction.",
      },
    ],
  },
  {
    id: "pathway-intro-ml",
    slug: "introduction-to-machine-learning",
    number: 3,
    title: "Introduction to Machine Learning",
    subtitle: "From your first Python line to training real ML & deep learning models",
    level: "Intermediate",
    targetAudience: "Aspiring engineers, STEM students, and data enthusiasts",
    estimatedEffort: "4 steps · Self-paced",
    description:
      "Build core Python fluency, practice tabular ML in cloud notebooks, deepen your engineering intuition with Google's crash course, and explore deep learning.",
    steps: [
      {
        stepNumber: 1,
        label: "Python Fundamentals",
        courseSlug: "kaggle-learn-python",
        whyThisStep: "Write core Python logic and data structures inside interactive notebooks.",
      },
      {
        stepNumber: 2,
        label: "Machine Learning Fundamentals",
        courseSlug: "kaggle-intro-to-machine-learning",
        whyThisStep: "Train, validate, and tune your first decision trees and random forests.",
      },
      {
        stepNumber: 3,
        label: "Applied ML Engineering",
        courseSlug: "google-machine-learning-crash-course",
        whyThisStep: "Master regression, classification, feature data, and neural network basics.",
      },
      {
        stepNumber: 4,
        label: "AI Algorithms & Neural Foundations",
        courseSlug: "cs50-introduction-to-ai-with-python",
        whyThisStep: "Go deeper with Harvard's search, probability, ML, and neural projects.",
      },
    ],
  },
  {
    id: "pathway-ai-for-students",
    slug: "ai-for-students",
    number: 4,
    title: "AI for Students",
    subtitle: "Study smarter, stay safe online, and uphold academic integrity",
    level: "Beginner",
    targetAudience: "High school, undergraduate, and postgraduate learners",
    estimatedEffort: "4 steps · Self-paced",
    description:
      "Equip yourself with essential digital safety, foundational AI literacy, practical academic study skills, and ethical guidelines for research and coursework.",
    steps: [
      {
        stepNumber: 1,
        label: "Digital & Online Safety Essentials",
        courseSlug: "khan-academy-internet-safety",
        whyThisStep: "Protect your accounts, privacy, and academic identity online.",
      },
      {
        stepNumber: 2,
        label: "AI Fundamentals for Youth & Learners",
        courseSlug: "yuva-ai-for-all-indiaai",
        whyThisStep: "Learn core AI concepts and how AI supports learning & planning.",
      },
      {
        stepNumber: 3,
        label: "AI for Academic Productivity & Study",
        courseSlug: "khan-academy-ai-for-education",
        whyThisStep: "Use AI as an interactive tutor while maintaining academic integrity.",
      },
      {
        stepNumber: 4,
        label: "Responsible & Ethical AI in Education",
        courseSlug: "unesco-open-learning-ai-resources",
        whyThisStep: "Explore global human-centered principles for AI in education.",
      },
    ],
  },
  {
    id: "pathway-ai-professional-skills",
    slug: "ai-and-professional-skills",
    number: 5,
    title: "AI and Professional Skills",
    subtitle: "Boost workplace productivity, career readiness, and responsible adoption",
    level: "Beginner",
    targetAudience: "Job seekers, early-career professionals, and business teams",
    estimatedEffort: "4 steps · Self-paced",
    description:
      "Combine generative AI literacy with workplace communication tools, business workflow adoption, employability credentials, and ethical governance.",
    steps: [
      {
        stepNumber: 1,
        label: "Generative AI Fundamentals",
        courseSlug: "google-introduction-to-generative-ai",
        whyThisStep: "Build clear vocabulary on how generative AI works and its limits.",
      },
      {
        stepNumber: 2,
        label: "AI for Workplace Productivity",
        courseSlug: "microsoft-learn-work-smarter-with-ai",
        whyThisStep: "Apply AI assistants to drafting, summarizing, and everyday analysis.",
      },
      {
        stepNumber: 3,
        label: "AI for Business & Employability",
        courseSlug: "hp-life-ai-for-business-professionals",
        whyThisStep: "Earn a free certificate applying AI to real business workflows.",
      },
      {
        stepNumber: 4,
        label: "Responsible AI & Career Readiness",
        courseSlug: "kaggle-intro-to-ai-ethics",
        whyThisStep: "Spot bias and communicate AI limitations professionally.",
      },
    ],
  },
];

export const PATHWAY_MAP = Object.fromEntries(
  PATHWAYS.map((p) => [p.slug, p])
) as Record<string, Pathway>;
