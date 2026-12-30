"use client";

import { useEffect, useRef, useState } from "react";
import MagicalGlowReveal from "./magical-glow-reveal";

interface ProjectItem {
  id: number;
  address: string;
  title: string;
  category: string;
  description: string;
  isPrivate?: boolean;
  isProprietary?: boolean;
  metrics: { value: string; label: string }[];
  accent: string;
  highlights: { title: string; detail: string }[];
  stack: string[];
  outcome: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    address: "01",
    title: "AI Dev Assistant",
    category: "Personal Project",
    description:
      "Built a developer tool in Next.js, TypeScript, and Tailwind CSS using the Groq API to explain, debug, and generate code snippets. Includes local interaction history and Next.js REST API routes for handling prompt actions.",
    isPrivate: true,
    metrics: [
      { value: "Groq API", label: "Code actions" },
      { value: "Next.js & Node", label: "API routes" },
      { value: "TS & Tailwind", label: "Vercel deploy" },
    ],
    accent: "#10b981",
    highlights: [
      {
        title: "Explain, Debug & Generate Modes",
        detail: "Quick prompt-based actions with real-time responses for everyday coding tasks.",
      },
      {
        title: "Saved Prompt History",
        detail: "Stores previous queries locally so past explanations and snippets are easy to revisit.",
      },
      {
        title: "Secure Next.js API Routes",
        detail: "Handles Groq API requests server-side so keys are never exposed in the browser.",
      },
    ],
    stack: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Groq API", "Node.js", "Vercel"],
    outcome: "Fast, focused developer utility deployed on Vercel for explaining and debugging code.",
  },
  {
    id: 2,
    address: "02",
    title: "Project Management Hub",
    category: "Personal Project",
    description:
      "Full-stack project tracker built with Next.js 15, React, TypeScript, Prisma, and Neon PostgreSQL. Includes active sprints, backlog triage, bug prioritization, Gantt timelines, estimates, and role-based access via Auth.js v5.",
    isPrivate: true,
    metrics: [
      { value: "Next.js 15 & TS", label: "Framework" },
      { value: "Prisma & Neon", label: "PostgreSQL DB" },
      { value: "Auth.js v5", label: "Role-based auth" },
    ],
    accent: "#059669",
    highlights: [
      {
        title: "Sprints, Backlog & Roadmap",
        detail: "Organizes tasks across active sprints, backlog triage, bug priority queues, and Gantt timelines.",
      },
      {
        title: "Estimates & Status Tracking",
        detail: "Tracks work estimates, progress states, and completion workflows across team tasks.",
      },
      {
        title: "Role-Based Access (Auth.js v5)",
        detail: "Secures project data with user authentication and permission-based views backed by Neon PostgreSQL.",
      },
    ],
    stack: ["Next.js 15", "React", "TypeScript", "Prisma", "Neon PostgreSQL", "Auth.js v5", "Tailwind CSS"],
    outcome: "End-to-end sprint and roadmap workspace with database persistence and role-based security.",
  },
  {
    id: 3,
    address: "03",
    title: "Noteved Learning Platform",
    category: "Softree Technology",
    description:
      "Educational platform built at Softree Technology with Next.js, React.js, TypeScript, Node.js, MongoDB, and MySQL. Features a responsive student dashboard, subject-wise study materials, and interactive entrance exam practice.",
    isProprietary: true,
    metrics: [
      { value: "Next.js & TS", label: "Frontend stack" },
      { value: "Node.js & REST", label: "API layer" },
      { value: "MongoDB & MySQL", label: "Databases" },
    ],
    accent: "#10b981",
    highlights: [
      {
        title: "Student Dashboard",
        detail: "Gives students quick access to study resources, schedules, and examination activities.",
      },
      {
        title: "Subject-Wise Materials & Practice",
        detail: "Organizes educational content and interactive practice questions for entrance exam preparation.",
      },
      {
        title: "Responsive & API-Driven UI",
        detail: "Built reusable components connected to REST APIs that adapt cleanly across desktop, tablet, and mobile.",
      },
    ],
    stack: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Node.js", "REST APIs", "MongoDB", "MySQL"],
    outcome: "Consistent, responsive learning experience helping students prepare across all screen sizes.",
  },
  {
    id: 4,
    address: "04",
    title: "Site Pages to PDF",
    category: "Softree Technology",
    description:
      "Custom SharePoint Online SPFx Application Customizer built with React.js, TypeScript, and a Fluent UI Panel. Uses PnP JS, SPHttpClient, and SharePoint REST APIs to pick a Document Library, convert Site Pages using html2canvas & jsPDF, and upload the PDF.",
    isProprietary: true,
    metrics: [
      { value: "SPFx & Fluent UI", label: "SharePoint Online" },
      { value: "PnP JS & REST", label: "SPHttpClient API" },
      { value: "html2canvas + jsPDF", label: "PDF & upload" },
    ],
    accent: "#10b981",
    highlights: [
      {
        title: "SPFx Application Customizer",
        detail: "Adds a one-click Pages to PDF option directly inside SharePoint Online site pages.",
      },
      {
        title: "Fluent UI Document Library Picker",
        detail: "Lets users open a clean side panel, select the target Document Library, and start conversion.",
      },
      {
        title: "PDF Export & Direct SharePoint Upload",
        detail: "Fetches page content via SPHttpClient & SharePoint REST APIs, converts with html2canvas + jsPDF, and uploads directly.",
      },
    ],
    stack: ["SPFx", "React.js", "TypeScript", "Fluent UI", "PnP JS", "SPHttpClient", "SharePoint REST API", "html2canvas", "jsPDF"],
    outcome: "Automates exporting and archiving SharePoint Site Pages directly into Document Libraries.",
  },
];

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % PROJECTS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused, active]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(false);
    if (touchStartX.current === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 40) {
      setActive((prev) =>
        deltaX < 0
          ? (prev + 1) % PROJECTS.length
          : (prev - 1 + PROJECTS.length) % PROJECTS.length
      );
    }
  };

  return (
    <section
      id="projects"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="scroll-mt-28 mx-auto mt-8 max-w-5xl px-6 md:mt-12 lg:px-0"
    >
      <div className="py-2 sm:py-4">
        {/* Header Title Row */}
        <div className="flex items-baseline justify-between border-b border-slate-200 pb-3 mb-5">
          <div>
            <div className="font-sans text-xs tracking-[0.18em] text-slate-500 font-semibold uppercase">
              My Projects
            </div>
            <h3 className="font-syne text-2xl font-extrabold uppercase leading-none tracking-tight md:text-3xl mt-1.5">
              <span className="inline-block text-slate-900 mr-2">
                <MagicalGlowReveal>Things I've</MagicalGlowReveal>
              </span>
              <span className="inline-block text-outline-orange">
                <MagicalGlowReveal delay={150}>Built</MagicalGlowReveal>
              </span>
            </h3>
          </div>
        </div>

        {/* Project Tabs Grid (Full Width) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
          {PROJECTS.map((p, idx) => {
            const isActive = active === idx;
            return (
              <button
                key={p.id}
                onClick={() => setActive(idx)}
                className="group relative flex-1 overflow-hidden rounded-lg border px-3.5 py-2.5 text-left transition-all hover:scale-[1.01] shadow-2xs cursor-pointer"
                style={{
                  borderColor: isActive ? p.accent : "#e2e8f0",
                  background: isActive ? "#f8fafc" : "#ffffff",
                  boxShadow: isActive ? "0 4px 12px rgba(15, 23, 42, 0.06)" : "none",
                }}
              >
                <div
                  className="font-sans text-[10px] tracking-wide uppercase font-semibold"
                  style={{ color: isActive ? "#047857" : "#64748b" }}
                >
                  Project {p.address}
                </div>
                <div
                  className="mt-0.5 truncate text-xs sm:text-sm font-semibold transition-colors"
                  style={{ color: isActive ? "#0f172a" : "#475569" }}
                >
                  {p.title}
                </div>
                {isActive && (
                  <span
                    key={`project-progress-${active}-${isPaused ? "paused" : "live"}`}
                    className={`absolute bottom-0 left-0 h-[2px] ${
                      isPaused ? "w-full" : "animate-[projectSlideFill_5s_linear_forwards]"
                    }`}
                    style={{ background: p.accent }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Horizontal Slide Carousel Viewport */}
        <div
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch"
              >
                {/* Left Column: Project Details Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-sans text-[11px] uppercase tracking-widest text-emerald-700 font-semibold">
                        Project {project.address} · {project.category}
                      </span>
                      <h4 className="font-serif text-2xl font-semibold italic text-slate-900 md:text-3xl">
                        {project.title}
                      </h4>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    {/* Highlights metrics readout grid */}
                    <div className="grid grid-cols-3 gap-2.5 w-full">
                      {project.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="rounded-lg border border-slate-200 bg-slate-100/80 p-2.5 flex flex-col justify-between transition-all duration-300 hover:border-slate-300"
                        >
                          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-sans truncate">
                            {m.label}
                          </span>
                          <span className="font-mono text-xs font-bold mt-1.5 text-emerald-700">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack & Outcome */}
                  <div className="border-t border-slate-200 pt-3 flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                      Tech Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-snug pt-0.5">
                      <strong className="text-slate-900 font-semibold">Outcome:</strong> {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Right Column: Clear White Overview Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-3">
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Key Features Built
                    </span>
                    <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                      {project.category}
                    </span>
                  </div>

                  {/* Plain-English Highlights */}
                  <div className="flex flex-col flex-1 justify-between gap-2.5">
                    {project.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-slate-200 bg-slate-100/75 p-3 flex items-start gap-2.5 flex-1"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-xs font-bold">
                          ✓
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {item.title}
                          </div>
                          <div className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Switcher Bar (prevents having to scroll back up to switch projects) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs">
          <button
            onClick={() => setActive((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length)}
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 pl-1.5 pr-3.5 py-1.5 font-mono text-xs font-semibold text-slate-700 hover:border-emerald-500/50 hover:bg-emerald-50/50 hover:text-emerald-700 transition-all cursor-pointer"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 group-hover:border-emerald-300 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </span>
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-1.5">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setActive(idx)}
                aria-label={`Switch to ${p.title}`}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                  active === idx
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {p.address}
              </button>
            ))}
          </div>

          <button
            onClick={() => setActive((prev) => (prev + 1) % PROJECTS.length)}
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 pl-3.5 pr-1.5 py-1.5 font-mono text-xs font-semibold text-slate-700 hover:border-emerald-500/50 hover:bg-emerald-50/50 hover:text-emerald-700 transition-all cursor-pointer"
          >
            <span>Next</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 group-hover:border-emerald-300 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes projectSlideFill {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
