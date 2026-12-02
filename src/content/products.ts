import {
  BarChart3,
  Bot,
  FileSearch,
  type LucideIcon,
  MessagesSquare,
  Radar,
} from "lucide-react";

/**
 * HireBridge360 Intelligence product ecosystem.
 *
 * GUARDRAIL: `status` must reflect reality.
 *  - "available"      only for verified, operational capabilities
 *  - "in-development" for features currently being built
 *  - "coming-soon"    for planned products not yet in development
 *
 * Statuses below are deliberately conservative until HireBridge360 confirms
 * which capabilities are operational. Change one word to update the whole site.
 */
export type ProductStatus = "available" | "in-development" | "coming-soon";

export const statusMeta: Record<ProductStatus, { label: string; description: string }> = {
  available: {
    label: "Available",
    description: "Operational and used in our recruitment work today.",
  },
  "in-development": {
    label: "In development",
    description: "Being built and tested within our recruitment workflows.",
  },
  "coming-soon": {
    label: "Coming soon",
    description: "Planned as part of the HireBridge360 Intelligence roadmap.",
  },
};

export type Product = {
  id: string;
  name: string;
  icon: LucideIcon;
  status: ProductStatus;
  /** Where in the hiring lifecycle the product sits */
  stage: string;
  summary: string;
  description: string;
  features: string[];
};

export const products: Product[] = [
  {
    id: "talent-sourcing",
    name: "AI Talent Sourcing",
    icon: Radar,
    status: "in-development",
    stage: "Discover",
    summary: "Find relevant candidates faster across talent pools and databases.",
    description:
      "Designed to help recruiters move from a role brief to a relevant candidate pool quickly, by searching on skills and experience rather than exact keywords.",
    features: [
      "Intelligent candidate discovery",
      "Resume database search",
      "Skills and experience matching",
      "Role-based candidate recommendations",
      "Talent pool discovery",
    ],
  },
  {
    id: "resume-intelligence",
    name: "AI Resume Intelligence",
    icon: FileSearch,
    status: "in-development",
    stage: "Evaluate",
    summary: "Turn unstructured resumes into structured, comparable candidate profiles.",
    description:
      "Built to read resumes the way an experienced recruiter would: extracting skills, experience and career progression into a consistent profile that can be compared against a role.",
    features: [
      "Automated resume parsing",
      "Experience and skill extraction",
      "Candidate-job matching",
      "Relevant candidate ranking",
      "Structured candidate profiles",
    ],
  },
  {
    id: "screening-assistant",
    name: "AI Screening Assistant",
    icon: MessagesSquare,
    status: "coming-soon",
    stage: "Screen",
    summary: "Structure early screening so recruiters spend time on the right conversations.",
    description:
      "Planned to support the first stage of screening with structured questions and concise summaries, giving recruiters a consistent starting point for human-led assessment.",
    features: [
      "Initial candidate screening",
      "Structured screening questions",
      "Candidate evaluation summaries",
      "Interview readiness insights",
      "Screening workflow assistance",
    ],
  },
  {
    id: "intelligence-dashboard",
    name: "Recruitment Intelligence Dashboard",
    icon: BarChart3,
    status: "coming-soon",
    stage: "Track",
    summary: "See every open role, stage and bottleneck in one place.",
    description:
      "Planned to give hiring teams a shared, live view of pipeline progress and recruitment performance, so decisions are based on what is actually happening.",
    features: [
      "Hiring pipeline visibility",
      "Recruitment funnel analytics",
      "Time-to-hire tracking",
      "Source effectiveness",
      "Recruitment performance insights",
      "Hiring progress visualisation",
    ],
  },
  {
    id: "recruitment-copilot",
    name: "AI Recruitment Copilot",
    icon: Bot,
    status: "coming-soon",
    stage: "Coordinate",
    summary: "An assistant for the everyday work around every hire.",
    description:
      "Planned to take on routine recruitment tasks such as drafting job descriptions, candidate messages and interview logistics, so recruiters can focus on judgement and relationships.",
    features: [
      "Job description creation",
      "Candidate communication assistance",
      "Interview coordination support",
      "Recruiter productivity workflows",
      "Recruitment process assistance",
    ],
  },
];
