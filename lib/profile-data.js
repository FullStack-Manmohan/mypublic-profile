// Single source of truth for manmohanyadav.com — aligned with LinkedIn & PROFILE.md

export const resumeProfile = {
  name: "Manmohan Yadav",
  shortRole: "Engineering Manager & Technical Lead",
  title: "Engineering Manager · Technical Lead · Technical Project Manager",
  email: "fullstack.manmohan@gmail.com",
  phone: "+1 (808) 829-6213",
  phoneHref: "tel:+18088296213",
  location: "Honolulu, HI — Open to US Remote & Mainland Relocation",
  clearance: "US Citizen · Federal Base Security Clearance (Joint Base Pearl Harbor–Hickam / NOAA)",
  relocationHubs: [
    "US Remote",
    "Dallas / TX",
    "Seattle / WA",
    "California",
    "Oregon",
    "Midwest",
  ],
  authorization: "US Citizen — authorized to work in the United States without sponsorship",
  linkedin: "https://www.linkedin.com/in/manmohan-yadav",
  linkedinDisplay: "linkedin.com/in/manmohan-yadav",
  github: "https://github.com/FullStack-Manmohan",
  githubDisplay: "github.com/FullStack-Manmohan",
  upwork: "https://www.upwork.com/freelancers/manmohanyadav",
  website: "https://www.manmohanyadav.com",
};

export const heroProof = [
  { value: "40+", label: "Engineers led (Prime Lab)" },
  { value: "2M+", label: "Consumer app users" },
  { value: "5", label: "HIPAA production platforms" },
  { value: "10+", label: "Years shipping software" },
];

export const aboutSummary = {
  lead:
    "Engineering Manager, Technical Lead, and Technical Project Manager with 10+ years delivering regulated research systems, distributed engineering programs, and full-stack web platforms.",
  currentRole:
    "At the University of Hawai'i / Research Corporation of the University of Hawai'i (RCUH), I serve as Database Systems Developer & Technical Lead for NOAA Fisheries (Pacific Islands Fisheries Science Center — CIMAR, Protected Species Division at Joint Base Pearl Harbor–Hickam), managing frontend and backend engineers on federal database and data applications. Within RCUH / UHERO, I also serve as technical owner across five HIPAA-aligned production public-health platforms (MauiRegistry.com and HIA.LLC, ~3,000 enrolled participants).",
  leadership:
    "Previously led a distributed organization of 40+ engineers (contract via Upwork for Prime Lab, a Near-funded program) shipping consumer apps for 2M+ users, founded UpTecHunt (500+ freelancer profiles), and delivered 65 commercial engagements on Upwork (Top Rated Plus, 100% Job Success, 5.0 across 61 reviews).",
  target:
    "Targeting Engineering Manager, Technical Lead / Tech Lead Manager, or Technical Project / Program Manager (TPM) roles across 50–500 person US Remote teams or Hybrid teams with mainland relocation (Dallas/TX, Seattle/WA, California, Oregon, or Midwest). Working standard US mainland business hours.",
};

export const experience = [
  {
    id: "rcuh-unified",
    role: "Database Systems Developer & Technical Lead — NOAA Fisheries (PIFSC / CIMAR) & UHERO",
    company: "Research Corporation of the University of Hawai'i (RCUH) · University of Hawai'i",
    type: "Full-time",
    badgeNote: "Federal Base Clearance (JBPHH)",
    period: "Sep 2023 – Present",
    startDate: "2023-09-01",
    endDate: null,
    isCurrent: true,
    location: "Honolulu, HI · Joint Base Pearl Harbor–Hickam & Remote",
    description:
      "Progressive technical leadership across two University of Hawai'i / RCUH federal and public-health research divisions — leading engineering teams for NOAA Fisheries (CIMAR) and owning five HIPAA-aligned production systems for UHERO.",
    programs: [
      {
        name: "NOAA Fisheries — Pacific Islands Fisheries Science Center (CIMAR · Protected Species Division)",
        summary:
          "Internal RCUH leadership transfer on Joint Base Pearl Harbor–Hickam directing database architecture and full-stack data applications for federal marine conservation.",
        bullets: [
          "Manage frontend and backend developers — owning sprint planning, technical direction, code quality, architecture reviews, and cross-functional delivery timelines.",
          "Partner directly with federal marine scientists, quantitative ecologists, and division leads to modernize database holdings, data accessibility, and scientific reporting workflows.",
          "Establish data governance standards, system documentation, and technical project coordination across engineering and research teams.",
        ],
      },
      {
        name: "UHERO — Maui Wildfire Health Research Program (MauiRegistry.com & HIA.LLC)",
        summary:
          "Sole technical owner across five production public-health platforms (~3,000 enrolled participants) with no separate PM, QA, or DevOps team.",
        bullets: [
          "Partnered directly with Principal Investigators and clinicians to turn evolving study protocols into sprint roadmaps, participant consent portals, and real-time operations dashboards.",
          "Architected HIPAA-aligned security governance: role-based access control (RBAC), audit logging, and validated data-upload pipelines replacing manual spreadsheet operations.",
          "Authored operational SOPs and troubleshooting guides; owned cloud releases, monitoring, and incident resolution across TypeScript, React, Next.js, Node.js, PostgreSQL, Firebase, and Vercel.",
        ],
      },
    ],
    skills: [
      "Engineering Management",
      "Technical Leadership",
      "NOAA / Federal Data Systems",
      "Database Architecture",
      "HIPAA & RBAC Governance",
      "TypeScript",
      "React / Next.js",
      "Node.js",
      "PostgreSQL",
    ],
  },
  {
    id: "prime-lab",
    role: "Team Lead Manager, Mobile & Web Development",
    company: "Near Inc — Prime Lab (Near-Funded Program)",
    type: "Contract",
    badgeNote: "Contract via Upwork",
    period: "Dec 2021 – Mar 2023",
    startDate: "2021-12-01",
    endDate: "2023-03-31",
    isCurrent: false,
    location: "Remote · United States",
    description:
      "Contract engineering leadership engagement (documented on Upwork) leading a distributed organization of 40+ developers across React, React Native, and native Android shipping consumer web and mobile products serving 2M+ users.",
    highlights: [
      "Owned cross-team delivery execution: sprint planning, architecture reviews, multi-timezone release coordination, risk escalation, and executive stakeholder status reporting.",
      "Established code-review standards, engineering onboarding workflows, and mentorship tracks for junior and mid-level engineers across distributed squads.",
      "Delivered consumer-scale launches reaching 2M+ users, including Android NFTMakerApp and Web3 platform workflows.",
    ],
    skills: [
      "40+ Engineers Led",
      "Distributed Teams",
      "React",
      "React Native",
      "Android",
      "Release Management",
      "Architecture Reviews",
    ],
  },
  {
    id: "uptechunt",
    role: "Founder & Technical Product Lead",
    company: "UpTecHunt",
    type: "Founder",
    period: "May 2021 – Present",
    startDate: "2021-05-01",
    endDate: null,
    isCurrent: true,
    location: "Remote",
    description:
      "Founded and own product direction, system architecture, and full-stack engineering for a freelancing marketplace scaled to 500+ freelancer profiles.",
    highlights: [
      "Architected and delivered job posting, freelancer vetting and onboarding, proposals, wallet-escrow workflows, and internal operations dashboards.",
      "Built end-to-end on Next.js, React, Node.js, MongoDB, and Redis for low-overhead scaling and reliability.",
    ],
    skills: ["Product Strategy", "System Architecture", "Next.js", "Node.js", "MongoDB", "Redis"],
  },
  {
    id: "upwork",
    role: "Senior Full-Stack Developer & Technical Consultant",
    company: "Upwork (Independent Consulting)",
    type: "Advisory",
    badgeNote: "Part-time since 2021",
    period: "Aug 2012 – Present",
    startDate: "2012-08-01",
    endDate: null,
    isCurrent: true,
    location: "Remote · United States",
    description:
      "Top Rated Plus with 100% Job Success: 5.0 rating across 61 client reviews, 65 delivered engagements, and 1,200+ billed hours (including contract engineering leadership for Prime Lab).",
    highlights: [
      "Acted as client technical lead owning scoping, architecture, estimation, full-stack delivery, cloud deployment, and documentation handoff.",
      "Shipped SaaS dashboards, healthcare and recruitment portals, REST/GraphQL APIs, and Stripe/PayPal payment integrations.",
    ],
    skills: ["Technical Scoping", "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Stripe"],
  },
];

export const leadershipCapabilities = [
  {
    title: "Engineering Management & Team Scaling",
    description:
      "Hiring, onboarding, mentoring, and raising engineering execution bars across distributed frontend, backend, and mobile teams.",
    points: [
      "Led 40+ engineers across time zones (Prime Lab / 2M+ users)",
      "Managing frontend & backend engineers (NOAA Fisheries / CIMAR)",
      "Code-review standards, architecture reviews, and developer coaching",
    ],
  },
  {
    title: "Technical Project & Program Execution (TPM)",
    description:
      "Converting complex executive, clinical, and scientific requirements into clear roadmaps, predictable milestones, and calm releases.",
    points: [
      "Direct alignment with Principal Investigators, scientists & executives",
      "Scoping, estimation, dependency management & risk escalation",
      "Operational SOPs, runbooks, and release governance",
    ],
  },
  {
    title: "Federal, HIPAA & Data Systems Governance",
    description:
      "Designing privacy-first systems where access control, audit trails, and data integrity hold up under federal and clinical scrutiny.",
    points: [
      "Federal base security clearance & NOAA scientific database systems",
      "HIPAA-aligned RBAC, immutable audit trails & PHI protection",
      "Validated data-ingestion pipelines & self-service staff reporting",
    ],
  },
  {
    title: "Hands-On Full-Stack & Cloud Architecture",
    description:
      "Player-coach depth across modern TypeScript web platforms, relational and NoSQL databases, API design, and cloud CI/CD.",
    points: [
      "TypeScript, React, Next.js, Node.js, Express & NestJS",
      "PostgreSQL, MySQL, Oracle EDMS concepts, MongoDB, Redis & Firebase",
      "AWS, Vercel, GitHub Actions CI/CD, Stripe & Twilio integrations",
    ],
  },
];

export const technicalSkills = [
  {
    category: "Leadership & Management",
    skills: [
      "Engineering Management",
      "Technical Leadership",
      "People Management (40+)",
      "Mentoring & Onboarding",
      "Architecture Reviews",
      "Code-Review Standards",
    ],
  },
  {
    category: "Program & Delivery (TPM)",
    skills: [
      "Technical Project Management",
      "Technical Roadmaps",
      "Stakeholder Alignment",
      "Agile / Scrum & SDLC",
      "Release Coordination",
      "Risk & Scope Governance",
    ],
  },
  {
    category: "Frontend & Mobile",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "JavaScript (ES6+)",
      "Vue.js",
      "Tailwind CSS",
      "React Native",
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "GraphQL",
      "Python",
      "Stripe & Twilio",
    ],
  },
  {
    category: "Data & Cloud",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Firebase / Firestore",
      "MongoDB",
      "Redis",
      "AWS",
      "Vercel",
      "GitHub Actions CI/CD",
    ],
  },
  {
    category: "Security & Regulated Domains",
    skills: [
      "Federal Base Clearance (JBPHH)",
      "NOAA Research Systems",
      "HIPAA-Sensitive Data",
      "RBAC & Audit Logging",
      "Data Validation Pipelines",
      "Operational SOPs",
    ],
  },
];

export const keyAchievements = [
  "Managing frontend & backend engineers on enterprise database and data systems for NOAA Fisheries (PIFSC / CIMAR) at Joint Base Pearl Harbor–Hickam under UH / RCUH.",
  "Sole technical owner across five HIPAA-aligned production public-health platforms at UH / RCUH (~3,000 enrolled participants, including MauiRegistry.com).",
  "Led 40+ distributed engineers delivering consumer web and mobile products for 2M+ users (Prime Lab, contract via Upwork).",
  "Founded UpTecHunt (500+ freelancer profiles) and completed 65 commercial engagements with 100% Job Success and 5.0 rating across 61 reviews.",
];

export const executiveLinks = [
  { label: "MauiRegistry.com", url: "https://www.mauiregistry.com" },
  { label: "HIA.LLC", url: "https://www.hia.llc" },
  { label: "UpTecHunt", url: "https://www.uptechunt.com" },
  { label: "TempElite", url: "https://tempelite.com" },
  { label: "GitHub", url: "https://github.com/FullStack-Manmohan" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/manmohan-yadav" },
];

export const education = {
  degree: "Bachelor of Business Administration (BBA)",
  school: "NIIBMT, New Delhi",
  years: "2004 – 2008",
};
