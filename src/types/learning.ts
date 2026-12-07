export type CategoryId = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type IntegrationMode = "embedded" | "direct" | "external";

export type CertificateType =
  | "Free Certificate"
  | "Free Digital Badge"
  | "Paid / Optional Exam"
  | "No Formal Certificate";

export interface CourseModule {
  title: string;
  summary: string;
  youtubeId?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  provider: string;
  providerDomain: string;
  categoryId: CategoryId;
  level: CourseLevel;
  language: string;
  durationLabel: string;
  isDurationVerified: boolean;
  description: string;
  objectives: string[];
  modules: CourseModule[];
  integrationMode: IntegrationMode;
  officialUrl: string;
  youtubeId?: string;
  youtubePlaylistId?: string;
  license?: string;
  attributionText: string;
  registrationRequired: boolean;
  registrationNote: string;
  certificateType: CertificateType;
  certificateDetails: string;
  tags: string[];
}

export interface CategoryInfo {
  id: CategoryId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export interface PathwayStep {
  stepNumber: number;
  label: string;
  courseSlug: string;
  whyThisStep: string;
}

export interface Pathway {
  id: string;
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  level: CourseLevel;
  targetAudience: string;
  estimatedEffort: string;
  description: string;
  steps: PathwayStep[];
}

export interface StudyChapter {
  label: string;
  pageNumber: number;
}

export interface StudyVolume {
  id: string;
  volumeNumber: string;
  order: number;
  slug: string;
  seriesName: string;
  title: string;
  subtitle: string;
  internalTitle?: string;
  audience: string;
  pdfUrl: string;
  pdfFileName: string;
  coverImageUrl: string;
  pageCount: number;
  description: string;
  summary: string;
  learningAreas: string[];
  tableOfContents: StudyChapter[];
}
