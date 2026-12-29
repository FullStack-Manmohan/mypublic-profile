/**
 * Curated executive & production systems showcase.
 * Strictly senior engineering, healthcare/HIPAA, consumer-scale leadership, and SaaS platforms.
 */

export const allProjects = [
  {
    name: "MauiRegistry.com",
    tagline: "Public health registry & research data platform (UH / RCUH)",
    domain: "UH / RCUH · Public Health",
    metric: "~3,000 enrolled participants",
    visualType: "architecture",
    architectureNodes: ["Public Intake Portal", "Consent & Validation API", "RBAC Staff Console", "Audit-Logged Store"],
    url: "https://www.mauiregistry.com",
    caseStudySlug: "maui-registry",
    tech: ["TypeScript", "React", "Next.js", "Node.js", "Firebase", "RBAC & Audit Logs"],
    description:
      "Public-facing registry and internal research operations platform supporting Maui wildfire survivors. Owned architecture, stakeholder roadmap with Principal Investigators, HIPAA-aligned access controls, validated data pipelines, and cloud operations.",
  },
  {
    name: "HIA.LLC — Maui Wildfire Survivor Study",
    tagline: "Longitudinal medical research dashboard (UH / RCUH)",
    domain: "UH / RCUH · HIPAA Research",
    metric: "5 production systems owned",
    visualType: "architecture",
    architectureNodes: ["Participant Lookup", "Clinical Visit Tracking", "PDF Report Pipeline", "HIPAA Audit Trail"],
    url: "https://www.hia.llc",
    caseStudySlug: "hia-llc",
    tech: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "HIPAA Workflows"],
    description:
      "Production operations dashboard used daily by research coordinators managing PHI, clinical visit tracking, consent workflows, and report uploads. Built with strict least-privilege RBAC, audit logging, and operational SOPs.",
  },
  {
    name: "Prime Lab — Near Ecosystem (180 App)",
    tagline: "Distributed engineering leadership at consumer scale (Contract via Upwork)",
    domain: "Leadership · Consumer Mobile & Web",
    metric: "40+ engineers · 2M+ users",
    visualType: "image",
    image: "/images/primelab.png",
    url: "https://www.upwork.com/freelancers/manmohanyadav",
    caseStudySlug: "prime-lab",
    tech: ["Engineering Management", "React", "React Native", "Android", "Multi-TZ Releases"],
    description:
      "Led a distributed engineering organization of 40+ developers across React, React Native, and native Android shipping consumer web and mobile products reaching 2M+ users, including NFT creation and Web3 workflows.",
  },
  {
    name: "UpTecHunt",
    tagline: "0-to-1 global freelancing marketplace & escrow platform",
    domain: "Founder · Marketplace Architecture",
    metric: "500+ freelancer profiles",
    visualType: "image",
    image: "/images/uptechunt.png",
    url: "https://www.uptechunt.com/",
    tech: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Redis"],
    description:
      "Architected and built a two-sided talent marketplace from zero to production: job posting, freelancer vetting and onboarding, structured proposals, wallet-escrow workflows, and internal operations dashboards.",
  },
  {
    name: "TempElite",
    tagline: "Healthcare staffing marketplace for RNs and MRI technologists",
    domain: "HealthTech · Two-Sided Platform",
    metric: "Vetted clinical staffing network",
    visualType: "image",
    image: "/images/temp-elite.png",
    url: "https://tempelite.com",
    tech: ["Next.js", "React", "Node.js", "MongoDB", "Redis", "RBAC"],
    description:
      "Full-stack staffing platform connecting credentialed healthcare professionals with medical facilities: structured onboarding, verification workflows, job postings, role-based access, and placement tracking.",
  },
  {
    name: "Property Recruitment Partners",
    tagline: "Enterprise strata & property recruitment platform",
    domain: "B2B SaaS · Recruitment",
    metric: "End-to-end production delivery",
    visualType: "architecture",
    architectureNodes: ["Candidate Portal", "Employer Workflows", "Next.js SSR Frontend", "Node & MongoDB API"],
    url: "https://propertyrecruitmentpartners.com.au",
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "Redis"],
    description:
      "Full-stack recruitment platform built for an Australian property and strata recruitment firm — owning architecture, candidate/employer workflows, API design, and production deployment.",
  },
];

export const featuredProjects = allProjects;

export const githubUrl = "https://github.com/FullStack-Manmohan";
