/**
 * Executive case studies — focused on technical ownership, system architecture,
 * team & stakeholder leadership, compliance governance, and measurable outcomes.
 */

export const caseStudies = [
  {
    slug: "maui-registry",
    title: "MauiRegistry.com",
    subtitle: "Public Health Registry & Data Operations Platform",
    tagline: "End-to-end technical ownership for a community health registry enrolling ~3,000 Maui wildfire survivors",
    liveUrl: "https://www.mauiregistry.com",
    client: "Research Corporation of the University of Hawai'i (RCUH) / UHERO",
    context: "Public-health registry requiring a trusted public enrollment portal and a secure internal operations system for university researchers and program staff.",
    role: "Technical Owner & Lead Engineer — architecture, roadmap alignment with Principal Investigators, HIPAA-aligned security model, full-stack build, and production operations (no separate PM, QA, or DevOps team).",
    metrics: [
      { value: "~3,000", label: "Enrolled study participants" },
      { value: "5", label: "Production systems owned across program" },
      { value: "Zero", label: "Separate PM, QA, or DevOps headcount" },
    ],
    architectureNodes: [
      "Public Enrollment & Consent Portal (Next.js / React)",
      "Validated Intake & Data-Upload Pipeline (Node.js / TypeScript)",
      "Role-Based Staff Operations & Reporting Console",
      "Audit-Logged Cloud Database & Backups (Firebase / PostgreSQL)",
    ],
    tech: ["TypeScript", "React", "Next.js", "Node.js", "Firebase / Firestore", "REST APIs", "RBAC", "Audit Logging", "Vercel"],
    overview:
      "As sole technical owner across UHERO's Maui wildfire public-health systems, I partnered directly with Principal Investigators and operations staff to turn evolving research protocols into a trustworthy public registry and internal data-management platform serving ~3,000 enrolled participants.",
    challenge:
      "The research team needed rapid delivery under intense public visibility while meeting strict privacy and auditability expectations. Manual spreadsheet workflows were error-prone and created operational bottlenecks for non-technical program coordinators.",
    phases: [
      {
        title: "Stakeholder alignment & technical roadmap",
        description:
          "Worked directly with Principal Investigators and program leads — with no intermediate PM layer — to prioritize study protocol changes, define consent/survey flows, and sequence releases against real enrollment milestones.",
      },
      {
        title: "Security governance & HIPAA-aligned architecture",
        description:
          "Designed least-privilege role-based access control (RBAC) separating public enrollment, staff coordination, and administrative views, paired with audit-friendly logging for sensitive actions.",
      },
      {
        title: "Automated data-validation pipelines",
        description:
          "Replaced manual spreadsheet handling with validated upload workflows and self-service admin tooling so research coordinators can import, verify, and report on study data without engineering intervention.",
      },
      {
        title: "Production reliability & operational SOPs",
        description:
          "Owned cloud releases, uptime monitoring, user-access troubleshooting, and authored the day-to-day SOPs and guides staff rely on to run registry operations reliably.",
      },
    ],
    outcome:
      "MauiRegistry.com runs in production serving ~3,000 wildfire-affected participants, enabling non-technical research staff to manage enrollment, consent, and reporting safely with full audit visibility.",
  },
  {
    slug: "hia-llc",
    title: "HIA.LLC — Maui Wildfire Survivor Study",
    subtitle: "Clinical & Longitudinal Research Operations Dashboard",
    tagline: "HIPAA-aligned operations platform supporting participant tracking, clinical visits, and report workflows",
    liveUrl: "https://www.hia.llc",
    client: "Research Corporation of the University of Hawai'i (RCUH) / UHERO",
    context: "Longitudinal medical and public-health study supporting Maui wildfire survivors, where research coordinators handle PHI and clinical reports daily.",
    role: "Technical Owner & Lead Full-Stack Engineer — system design, RBAC/audit security architecture, full-stack implementation, cloud deployment, and operational documentation.",
    metrics: [
      { value: "PHI-Safe", label: "Role-based access & audit logging" },
      { value: "End-to-End", label: "Architecture through production support" },
      { value: "Self-Serve", label: "Staff reporting & PDF upload workflows" },
    ],
    architectureNodes: [
      "Authenticated Coordinator Dashboard (React / Next.js)",
      "Visit Tracking, Consent & PDF Report Ingestion API",
      "Role-Scoped Authorization & Activity Audit Log",
      "Encrypted Data Storage & Automated Export Layer",
    ],
    tech: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Firebase / Firestore", "RBAC", "HIPAA-Aware Workflows"],
    overview:
      "Architected and operate the internal study operations platform used daily by researchers and coordinators managing longitudinal health tracking, participant lookup, clinical visit coordination, and PDF report distribution.",
    challenge:
      "Clinical and research coordinators needed fast lookup, structured consent tracking, and safe report uploads across multiple permission tiers — without risking unauthorized PHI exposure or broken data exports.",
    phases: [
      {
        title: "Discovery, workflow modeling & prototyping",
        description:
          "Mapped real-world coordinator workflows and permission boundaries (admin, research staff, restricted views) in Figma and interactive prototypes before locking backend schemas.",
      },
      {
        title: "Access control & compliance governance",
        description:
          "Implemented strict role-based authorization, session controls, and immutable audit trails across participant records and report uploads to support compliance reviews.",
      },
      {
        title: "Data integrity & operational reporting",
        description:
          "Built validated PDF report upload pipelines, structured survey/visit tracking, and clean analytics-ready exports so researchers spend time on science rather than manual reconciliation.",
      },
      {
        title: "Documentation & production support",
        description:
          "Established release verification, monitoring, incident response, and plain-language SOPs so new research staff onboard cleanly.",
      },
    ],
    outcome:
      "Delivered a dependable, audit-ready operations platform used daily across study teams, dramatically cutting manual spreadsheet friction while keeping sensitive participant data tightly governed.",
  },
  {
    slug: "prime-lab",
    title: "Prime Lab — Near Ecosystem (180 App)",
    subtitle: "Leading a Distributed Organization of 40+ Engineers at Consumer Scale",
    tagline: "Multi-team engineering management, architecture governance, and release coordination for apps serving 2M+ users",
    liveUrl: "https://www.upwork.com/freelancers/manmohanyadav",
    client: "Prime Lab / Near-Funded Program (Contract Engagement via Upwork)",
    context: "High-velocity, Near Protocol-funded engineering program building consumer mobile and web products across globally distributed squads.",
    role: "Team Lead Manager, Mobile & Web Development (Contract via Upwork) — people leadership for 40+ engineers across React, React Native, and native Android squads.",
    metrics: [
      { value: "40+", label: "Distributed engineers led" },
      { value: "2M+", label: "Consumer app users reached" },
      { value: "3", label: "Platforms (React, React Native, Android)" },
    ],
    image: "/images/primelab.png",
    tech: ["Engineering Management", "Distributed Teams", "React", "React Native", "Native Android", "Architecture Reviews", "Release Coordination"],
    overview:
      "Brought in on a long-term contract engagement (documented on Upwork) to lead engineering execution across Prime Lab's frontend and mobile teams — scaling delivery processes, technical standards, and release cadence for consumer applications serving over 2M users.",
    challenge:
      "Rapidly growing squads across multiple time zones lacked consistent code-review bars, onboarding workflows, and cross-platform release coordination — creating architecture drift and schedule risk across simultaneous web and mobile launches.",
    phases: [
      {
        title: "Engineering standards & onboarding structure",
        description:
          "Established repeatable onboarding, PR review criteria, and architectural guidelines across React, React Native, and native Android teams so new engineers ramped quickly without degrading codebase quality.",
      },
      {
        title: "Sprint cadence & multi-timezone execution",
        description:
          "Ran structured sprint planning, technical triage, and cross-squad dependency tracking across distributed engineers to keep launches predictable.",
      },
      {
        title: "Architecture governance & hands-on unblocking",
        description:
          "Facilitated architecture reviews and deep troubleshooting sessions on consumer-scale mobile and Web3/NFT features, keeping technical debt visible and manageable.",
      },
      {
        title: "Mentorship & executive stakeholder alignment",
        description:
          "Mentored junior and mid-level developers into stronger owners while keeping program stakeholders clearly informed on scope, delivery risks, and release readiness.",
      },
    ],
    outcome:
      "Coordinated reliable delivery across 40+ engineers supporting consumer products with 2M+ users (including the Android NFTMakerApp), establishing durable code-review and release discipline across distributed squads.",
  },
];

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((cs) => cs.slug === slug) ?? null;
}

export function getAllCaseStudySlugs() {
  return caseStudies.map((cs) => cs.slug);
}
