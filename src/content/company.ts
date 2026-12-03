import { EXPERIENCE_YEARS } from "./site";
import {
  BrainCircuit,
  Clock3,
  Gauge,
  Layers3,
  type LucideIcon,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Target,
  UserRoundCheck,
  Users,
  Award,
  Heart,
  Lightbulb,
  Scale,
} from "lucide-react";

/* ---------- Credibility strip (homepage) ---------- */
export const credibility = [
  { label: `${EXPERIENCE_YEARS} years`, detail: "of recruitment experience" },
  { label: "AI-powered", detail: "recruitment workflows" },
  { label: "Pan-India", detail: "hiring capability" },
  { label: "Startup to enterprise", detail: "teams supported" },
];

/* ---------- Core differentiators ---------- */
export type Differentiator = { title: string; body: string; icon: LucideIcon };

export const differentiators: Differentiator[] = [
  {
    title: `${EXPERIENCE_YEARS} years of recruitment experience`,
    body: "A foundation built on more than fifteen years of recruitment and talent acquisition work across industries and business functions.",
    icon: Award,
  },
  {
    title: "AI-powered talent intelligence",
    body: "Technology that improves candidate discovery, resume analysis, talent matching and recruitment workflows.",
    icon: BrainCircuit,
  },
  {
    title: "Human-led recruitment",
    body: "Technology supports the process. Recruiter judgement and candidate relationships stay at the centre of it.",
    icon: UserRoundCheck,
  },
  {
    title: "Comprehensive hiring capabilities",
    body: "Specialised technology recruitment, senior management, executive search, volume hiring and corporate functions.",
    icon: Layers3,
  },
  {
    title: "Pan-India reach",
    body: "Recruitment support for businesses across metropolitan, Tier 2 and Tier 3 cities in India.",
    icon: MapPinned,
  },
  {
    title: "Faster hiring turnaround",
    body: "A focused approach designed to reduce hiring delays without compromising on candidate relevance and quality.",
    icon: Gauge,
  },
];

/* ---------- Why HireBridge360 (homepage) ---------- */
export const whyPoints = [
  { title: `${EXPERIENCE_YEARS} years of recruitment experience`, icon: Award },
  { title: "Human expertise combined with technology", icon: UserRoundCheck },
  { title: "Focused talent sourcing", icon: Target },
  { title: "AI-assisted recruitment workflows", icon: Sparkles },
  { title: "Responsive hiring support", icon: Clock3 },
  { title: "Broad industry and functional exposure", icon: Layers3 },
  { title: "Pan-India recruitment capabilities", icon: MapPinned },
  { title: "Faster, more efficient hiring processes", icon: Gauge },
];

/* ---------- Six-step process ---------- */
export const processSteps = [
  {
    title: "Understand",
    body: "We learn your hiring requirements, business objectives, role expectations and the profile of the ideal candidate.",
    output: "A clear role brief agreed with the hiring manager",
  },
  {
    title: "Discover",
    body: "We identify and source relevant candidates through talent networks, databases and targeted outreach.",
    output: "A focused pool of potential candidates",
  },
  {
    title: "AI-assisted screening",
    body: "Intelligent workflows support initial screening, resume analysis and candidate-job matching.",
    output: "Candidates ranked against the brief",
  },
  {
    title: "Human-led assessment",
    body: "Recruiters evaluate each candidate for relevant skills, experience, suitability and role alignment.",
    output: "Recruiter notes on every candidate",
  },
  {
    title: "Shortlisting and coordination",
    body: "We present suitable candidates and coordinate interviews with your hiring team.",
    output: "A shortlist and an interview schedule",
  },
  {
    title: "Hiring and onboarding support",
    body: "We support offer management, candidate communication and onboarding coordination.",
    output: "An accepted offer and a planned joining",
  },
];

/* ---------- About: journey timeline ----------
 * GUARDRAIL: these milestones describe the team's recruitment journey and
 * collective experience. HireBridge360 was formally incorporated in 2026; the
 * entity did not exist as a company before then. Verify the incorporation year
 * before publication.
 */
export const journey = [
  {
    year: "2010",
    title: "The beginning",
    body: "The recruitment journey begins, with a focus on connecting businesses with the right talent.",
  },
  {
    year: "2013",
    title: "Building recruitment expertise",
    body: "Experience widens across multiple industries and functional domains.",
  },
  {
    year: "2016",
    title: "Growing with businesses",
    body: "Deeper expertise in scaling teams for growing businesses and established organisations.",
  },
  {
    year: "2019",
    title: "High-growth talent solutions",
    body: "Stronger capability across technology, sales, product, leadership and corporate functions.",
  },
  {
    year: "2022",
    title: "Digital-first recruitment",
    body: "Modern recruitment technology, digital sourcing and data-driven hiring practices become part of the work.",
  },
  {
    year: "2024",
    title: "An AI-powered recruitment vision",
    body: "Work starts on a technology-led approach that combines human expertise with AI.",
  },
  {
    year: "2025",
    title: "Building the next generation of recruitment",
    body: "Focus on intelligent sourcing, automated workflows and scalable talent solutions.",
  },
  {
    year: "2026",
    title: "Formal incorporation",
    body: "The business vision comes together under the HireBridge360 brand as a Private Limited Company.",
  },
];

/* ---------- Values ---------- */
export const values = [
  {
    title: "People first",
    body: "Every hire affects a person's career and a team's future. We treat candidates and clients with the same care.",
    icon: Heart,
  },
  {
    title: "Integrity and transparency",
    body: "Honest feedback, accurate representation of roles and candidates, and no surprises.",
    icon: Scale,
  },
  {
    title: "Quality over quantity",
    body: "A short list of the right people is worth more than a long list of possible ones.",
    icon: ShieldCheck,
  },
  {
    title: "Continuous innovation",
    body: "We keep improving how we work, and use technology where it genuinely makes hiring better.",
    icon: Lightbulb,
  },
  {
    title: "Commitment to results",
    body: "We measure our work by the hires that join and succeed, not by the activity along the way.",
    icon: Target,
  },
];

/* ---------- Employers: engagement models ----------
 * GUARDRAIL: only models with `offered: true` are shown. Retained search and
 * project-based recruitment stay hidden until HireBridge360 confirms them.
 */
export const engagementModels = [
  {
    title: "Permanent Recruitment",
    body: "Full-time hiring for individual roles or small groups of roles, from briefing through to joining.",
    offered: true,
  },
  {
    title: "Executive Search",
    body: "A targeted, often confidential search for senior and business-critical positions.",
    offered: true,
  },
  {
    title: "Retained Search",
    body: "A dedicated, exclusive search engagement for critical leadership roles.",
    offered: false,
  },
  {
    title: "Volume Hiring",
    body: "Structured hiring drives for multiple positions across one or more locations.",
    offered: true,
  },
  {
    title: "Contract Staffing",
    body: "Flexible professionals for defined periods, with the arrangement agreed per engagement.",
    offered: true,
  },
  {
    title: "Project-Based Recruitment",
    body: "Recruitment support scoped around a specific project, team build or expansion.",
    offered: false,
  },
];

export const employerReasons = [
  { title: `${EXPERIENCE_YEARS} years of recruitment experience`, icon: Award },
  { title: "AI-assisted sourcing and screening", icon: Sparkles },
  { title: "Human-led candidate evaluation", icon: UserRoundCheck },
  { title: "Technology and leadership hiring expertise", icon: BrainCircuit },
  { title: "Pan-India recruitment capabilities", icon: MapPinned },
  { title: "Responsive recruitment support", icon: Clock3 },
  { title: "Focus on hiring quality and turnaround time", icon: Users },
];

/* ---------- Form options ---------- */
export const hiringRequirementOptions = [
  "Technology Hiring",
  "Senior Management Hiring",
  "Executive Search",
  "Manufacturing Recruitment",
  "Sales and Business Development",
  "Volume Hiring",
  "Contract Staffing",
  "Other",
] as const;

export const positionCountOptions = ["1", "2–5", "6–10", "11–25", "26–50", "50+"] as const;

export const experienceOptions = [
  "Fresher (0–1 years)",
  "1–3 years",
  "3–5 years",
  "5–8 years",
  "8–12 years",
  "12–18 years",
  "18+ years",
] as const;

export const functionalDomainOptions = [
  "Software Engineering",
  "Product Management",
  "Data, Analytics and AI",
  "Cloud, DevOps and Security",
  "Sales and Business Development",
  "Marketing",
  "Finance and Accounts",
  "Human Resources",
  "Operations",
  "Supply Chain and Procurement",
  "Manufacturing and Engineering",
  "Legal and Compliance",
  "General Management and Leadership",
  "Other",
] as const;
