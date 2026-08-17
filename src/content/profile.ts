/**
 * Everything personal about the site lives here.
 * Edit this file to update the site — you shouldn't need to touch the components.
 */

export const profile = {
  name: "Kyle Donaire",
  role: "Software Engineer",
  location: "Remote",
  // One or two sentences. This shows directly under your name.
  tagline:
    "I build web applications/System Software end to end — from the data model to the last pixel.",
  // The longer version. A short paragraph or two for the About section.
  about: [
    "I'm a software engineer focused on building products that are fast, accessible, and pleasant to use. I care about clear abstractions, tests that catch real bugs, and interfaces that don't make people think.",
    "Right now I'm most interested in Python, TypeScript, React, and the infrastructure that keeps them running in production.",
  ],
  email: "ask.kyle06@gmail.com",
  // Set any of these to null to hide the link.
  links: {
    github: "https://github.com/Thkdv",
    linkedin: "https://www.linkedin.com/in/kyle-donaire-5a23412ab/",
    // Drop a PDF at public/resume.pdf, or set to null to hide the button.
    resume: "https://drive.google.com/file/d/1sZKE9X4mrlF8ggexEWJoHFfqwYQ2kfF_/view?usp=sharing",
  },
} as const;

export type Project = {
  name: string;
  description: string;
  /** Short tech tags, e.g. ["TypeScript", "Postgres"] */
  tech: string[];
  /** Live demo or product URL. Use null if there isn't one. */
  url: string | null;
  /** Source code URL. Use null if it's private. */
  repo: string | null;
  /** Pulled to the top and given a wider card. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "YouTube Automation Pipeline",
    description:
      "An end-to-end pipeline that turns a single spreadsheet row into a published video: Claude drafts the script, a swappable TTS provider narrates it, FFmpeg assembles and captions the cut, and scheduled jobs upload it to the right channel. Instrumented with per-video cost measured from real API usage, which surfaced a 93% saving on narration.",
    tech: ["Python", "Claude API", "FFmpeg", "YouTube Data API", "GCP"],
    url: null,
    repo: "https://github.com/Thkdv/youtube-automation",
    featured: true,
  },
  {
    name: "Hive",
    description:
      "A task and schedule tracker for students — capture coursework, manage class schedules, and take the busywork out of keeping up with a semester.",
    tech: ["JavaScript", "HTML", "CSS"],
    url: null,
    repo: "https://github.com/Thkdv/Hive",
  },
  {
    name: "Uniform Inventory & Kiosk Ordering",
    description:
      "A Python kiosk application for real-time uniform inventory, sizing, and order placement, with a restricted admin portal for pricing and restocking. Cut student wait times by 35% against the paper process it replaced.",
    tech: ["Python", "OOP"],
    url: null,
    repo: null,
  },
];

export type Job = {
  company: string;
  title: string;
  /** e.g. "Jan 2024" */
  start: string;
  /** Use "Present" for your current role. */
  end: string;
  location?: string;
  /** Bullet points. Start each with a verb and include a number where you can. */
  highlights: string[];
  tech?: string[];
};

export const experience: Job[] = [
  {
    company: "Atlas Global Media Group Limited",
    title: "Junior Systems and Automation Developer",
    start: "Mar 2026",
    end: "Present",
    location: "Remote · London, UK",
    highlights: [
      "Architected a multi-stage AI content pipeline — Claude for scripts, ElevenLabs for narration, FFmpeg for assembly — producing upload-ready videos from a single topic input with no manual editing.",
      "Instrumented the pipeline with per-video cost tracking measured from actual API token and TTS character usage, replacing estimated figures with real spend by channel and identifying a 93% reduction on narration.",
      "Built the voiceover layer behind a provider-agnostic interface, making vendor switching a one-line config change — validated in production when the primary provider hit a billing outage mid-run.",
      "Traced a latent OAuth defect where any component requesting a subset of granted scopes silently stripped the rest on refresh, causing intermittent permission failures across unrelated components.",
      "Deployed unattended automation via cron on a GCP Linux VM with retry and backoff, duplicate detection, and pre-flight health checks that block billable operations when a dependency is down.",
      "Built a spreadsheet-driven content queue so non-technical teammates could trigger the full pipeline and route finished output to the correct channel themselves.",
    ],
    tech: ["Python", "Claude API", "FFmpeg", "OAuth 2.0", "GCP", "Linux"],
  },
];

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "Java", "C++", "HTML", "CSS"],
  },
  {
    label: "Frameworks & Databases",
    items: ["Django", "React", "PostgreSQL", "WordPress (custom themes, ACF)"],
  },
  {
    label: "APIs & Integrations",
    items: [
      "Claude API",
      "ElevenLabs",
      "YouTube Data API v3",
      "Google Drive & Sheets APIs",
      "OAuth 2.0",
      "REST",
    ],
  },
  {
    label: "Cloud & DevOps",
    items: ["Google Cloud Platform", "Linux (Ubuntu)", "Cron", "FFmpeg", "Git"],
  },
  {
    label: "Reliability",
    items: [
      "Root-cause analysis",
      "Defensive system design",
      "Production incident diagnosis",
      "API cost instrumentation",
    ],
  },
];

export type School = {
  school: string;
  degree: string;
  start: string;
  end: string;
  detail?: string;
};

export const education: School[] = [
  {
    school: "De La Salle University — Dasmariñas",
    degree: "B.S. in Computer Science",
    start: "2024",
    end: "2029",
    detail: "Currently in my second year. Expected graduation June 2029.",
  },
  {
    school: "Lyceum of the Philippines — Cavite",
    degree: "STEM Strand",
    start: "2022",
    end: "2024",
    detail: "GPA 92% (3.50).",
  },
];
