import {
  BriefcaseBusiness,
  Crown,
  Code2,
  Factory,
  Layers,
  type LucideIcon,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";

export type Solution = {
  id: string;
  title: string;
  icon: LucideIcon;
  /** One line used on homepage cards */
  short: string;
  /** Headline used on the Solutions page */
  headline: string;
  intro: string;
  description: string;
  rolesLabel: string;
  roles: string[];
  benefits: string[];
};

export const solutions: Solution[] = [
  {
    id: "permanent-recruitment",
    title: "Permanent Recruitment",
    icon: Users,
    short: "Full-time hiring across functions and experience levels, from first hires to senior specialists.",
    headline: "Full-time hires who are right for the role and the team.",
    intro:
      "We help organisations identify and hire full-time professionals across functions and experience levels.",
    description:
      "Every search starts with a proper briefing on the role, the team and what success looks like in the first year. From there we source, screen and shortlist candidates against that brief, coordinate interviews with your hiring managers and stay involved through offer and joining, so the process doesn't stall at the last step.",
    rolesLabel: "What's included",
    roles: [
      "Talent sourcing",
      "Candidate screening",
      "Shortlisting",
      "Interview coordination",
      "Offer management support",
    ],
    benefits: [
      "A shortlist built around your brief, not keyword matches",
      "One point of contact from briefing to joining",
      "Candidates who have been spoken to and assessed before you meet them",
    ],
  },
  {
    id: "executive-search",
    title: "Executive Search",
    icon: Search,
    short: "Targeted, confidential search for strategic and business-critical positions.",
    headline: "Reaching the people who aren't looking.",
    intro:
      "We identify and engage experienced professionals for strategic and business-critical positions.",
    description:
      "The strongest candidates for senior roles are rarely active on job boards. Executive search maps the relevant talent market, approaches individuals directly and handles each conversation with discretion. When a search needs to stay confidential, for a replacement or a new function, we run it that way from the first call.",
    rolesLabel: "What's included",
    roles: [
      "Executive talent mapping",
      "Targeted talent identification",
      "Candidate engagement",
      "Confidential search support",
      "Leadership assessment coordination",
    ],
    benefits: [
      "Market mapping that shows who is out there, not just who applied",
      "Discreet outreach that protects your brand and the candidate",
      "Structured assessment coordination with your leadership team",
    ],
  },
  {
    id: "leadership-hiring",
    title: "Leadership Hiring",
    icon: Crown,
    short: "Recruitment for CXOs, VPs, directors and functional heads who shape the business.",
    headline: "Leaders who can carry the next stage of growth.",
    intro: "Recruitment for senior management and leadership positions.",
    description:
      "A leadership hire changes the direction of a team. We look beyond the CV at the scale a candidate has operated at, the kind of teams they have built and how they make decisions, and we bring that context into every shortlist so your interview time goes to the right people.",
    rolesLabel: "Positions we hire for",
    roles: [
      "CXO roles",
      "Vice Presidents",
      "Directors",
      "Functional Heads",
      "General Managers",
      "Business Unit Leaders",
    ],
    benefits: [
      "Shortlists with context on scope, scale and leadership style",
      "Careful candidate management through long, multi-round processes",
      "Support with offer conversations at senior levels",
    ],
  },
  {
    id: "technology-hiring",
    title: "Technology Hiring",
    icon: Code2,
    short: "Engineering, product, data, AI, cloud and security talent for tech-led teams.",
    headline: "Engineers and product people, assessed by people who understand the work.",
    intro: "Recruitment across technical and digital functions.",
    description:
      "Technology hiring depends on knowing the difference between a stack listed on a CV and real depth in it. Our screening looks at the problems candidates have actually solved, the systems they have worked on and how they think about trade-offs, so engineering leaders spend less time on mismatched interviews.",
    rolesLabel: "Positions we hire for",
    roles: [
      "Software Engineering",
      "Full Stack Development",
      "Backend and Frontend Engineering",
      "Product Management",
      "Data Science and Analytics",
      "Artificial Intelligence and Machine Learning",
      "Cloud and DevOps",
      "Cybersecurity",
      "Technology Leadership",
    ],
    benefits: [
      "Technical screening focused on real experience, not buzzwords",
      "Coverage from individual contributors to engineering leadership",
      "Faster loops with hiring managers through clear candidate summaries",
    ],
  },
  {
    id: "sales-hiring",
    title: "Sales and Business Development",
    icon: TrendingUp,
    short: "Revenue talent, from enterprise sellers and account managers to sales leadership.",
    headline: "People who can grow revenue in your market.",
    intro: "Recruitment for revenue-generating functions.",
    description:
      "Good sales hires match your sales motion: deal size, cycle length, customer type and territory. We screen for track record in comparable environments and for the habits that make sellers effective, so the people you meet have sold something like what you sell.",
    rolesLabel: "Positions we hire for",
    roles: [
      "Sales Leadership",
      "Business Development",
      "Enterprise Sales",
      "Account Management",
      "Partnerships",
      "Revenue Operations",
      "Regional Sales Management",
    ],
    benefits: [
      "Candidates matched to your sales motion and customer type",
      "Regional hiring across metro and emerging markets",
      "Hiring support from first sellers to sales leadership",
    ],
  },
  {
    id: "corporate-functions",
    title: "Corporate and Support Functions",
    icon: BriefcaseBusiness,
    short: "Finance, HR, marketing, legal, operations and procurement professionals.",
    headline: "The functions that keep a growing business running well.",
    intro: "Recruitment for essential business functions.",
    description:
      "Corporate functions need people who know their discipline and can work within your stage of growth, whether that means building processes from scratch or running them at scale. We hire across experience levels, from individual contributors to function heads.",
    rolesLabel: "Functions we hire for",
    roles: [
      "Finance and Accounts",
      "Human Resources",
      "Marketing",
      "Operations",
      "Legal and Compliance",
      "Procurement",
      "Administration",
    ],
    benefits: [
      "Candidates suited to your company's stage and pace",
      "Coverage across individual contributor and leadership roles",
      "Consistent screening standards across every function",
    ],
  },
  {
    id: "volume-hiring",
    title: "Volume and Frontline Hiring",
    icon: Factory,
    short: "Larger-scale and multi-location hiring for operations, retail and field teams.",
    headline: "Hiring at scale without losing quality.",
    intro: "Support for organisations with larger-scale hiring requirements.",
    description:
      "When many positions need filling across locations, the process has to be organised: clear role profiles, sourcing channels that suit each location, a consistent screening approach and close tracking of every candidate. We set that structure up with you and keep it running through the hiring drive.",
    rolesLabel: "What we support",
    roles: [
      "Frontline recruitment",
      "Operations hiring",
      "Retail and field teams",
      "Manufacturing workforce",
      "Location-specific hiring",
      "Multi-position recruitment",
    ],
    benefits: [
      "A structured process for multi-position and multi-location drives",
      "Sourcing adapted to metro, Tier 2 and Tier 3 locations",
      "Regular progress updates across every open position",
    ],
  },
  {
    id: "contract-staffing",
    title: "Contract and Third-Party Staffing",
    icon: Layers,
    short: "Flexible workforce support for projects, peaks and temporary requirements.",
    headline: "Flexible talent for projects and changing demand.",
    intro:
      "Recruitment and staffing support for organisations that need flexible workforce solutions.",
    description:
      "Some needs are time-bound: a product launch, a migration project or a seasonal peak. We help you find qualified professionals for contract and project-based engagements. Commercial and employment arrangements are agreed for each engagement, so we discuss the right structure with you up front.",
    rolesLabel: "What we support",
    roles: [
      "Contract staffing",
      "Project-based hiring",
      "Temporary workforce",
      "Third-party staffing arrangements",
    ],
    benefits: [
      "Access to professionals for defined periods and projects",
      "Engagement structure agreed with you for each requirement",
      "The same screening standards as permanent hiring",
    ],
  },
];

export const solutionById = (id: string) => solutions.find((s) => s.id === id);
