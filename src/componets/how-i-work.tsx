"use client";

import { useEffect, useState } from "react";

const WORK_STEPS = [
  {
    id: "define",
    num: "01",
    phase: "DEFINE",
    title: "Understand & Plan",
    desc: "Break down requirements, map out user flows and data needs, and pick the right component structure before coding.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    badge: "Planning Phase",
    metrics: ["System Schema", "User Journey", "Tech Choice"]
  },
  {
    id: "layout",
    num: "02",
    phase: "STRUCTURE",
    title: "Component & Layout Specs",
    desc: "Turn Figma designs into responsive Tailwind layouts, define TypeScript types, and plan reusable component props.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-2.235 2.236l-.075.298a1 1 0 01-1.94 0l-.075-.298a3 3 0 00-2.236-2.235l-.298-.075a1 1 0 010-1.94l.298-.075a3 3 0 002.235-2.236l.075-.298a1 1 0 011.94 0l.075.298a3 3 0 002.236 2.235l.298.075a1 1 0 010 1.94l-.298.075zM14.59 5.236a2 2 0 00-1.49 1.49l-.05.2a.667.667 0 01-1.294 0l-.05-.2a2 2 0 00-1.49-1.49l-.2-.05a.667.667 0 010-1.294l.2-.05a2 2 0 001.49-1.49l.05-.2a.667.667 0 011.294 0l.05.2a2 2 0 001.49 1.49l.2.05a.667.667 0 010 1.294l-.2.05zM21.25 9.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z" />
      </svg>
    ),
    badge: "Layout Architecture",
    metrics: ["Component Props", "Tailwind Grids", "TS Type Definitions"]
  },
  {
    num: "03",
    phase: "BUILD",
    title: "Build & Refine",
    desc: "Develop clean, maintainable features with Next.js, React, and TypeScript using Redux Toolkit or Context API where needed.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    badge: "Implementation",
    metrics: ["Clean TypeScript", "State Decoupling", "Reusable Core"]
  },
  {
    num: "04",
    phase: "LAUNCH",
    title: "Test & Ship",
    desc: "Run TypeScript and cross-browser checks, optimize SEO and page speed, and deploy cleanly to production.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.64 8.38a14.98 14.98 0 00-3.48 9.42M15.59 14.37a14.98 14.98 0 01-9.43 3.43m0 0a14.98 14.98 0 01-6.16-12.12A14.98 14.98 0 019.64 2.24m-3.48 9.56A14.98 14.98 0 009.64 8.38m-3.48 3.42a14.99 14.99 0 01-3.48-9.56m0 0A14.98 14.98 0 019.64 2.24" />
      </svg>
    ),
    badge: "Delivery",
    metrics: ["Performance Audit", "Semantic SEO", "Vercel Deploy"]
  }
];

const STEP_DETAILS = [
  {
    eyebrow: "Phase 01 · Planning",
    heading: "Starting with clarity before writing code",
    summary:
      "I review the feature requirements and design screens first so everyone is aligned on what needs to be built and how data flows through the app.",
    items: [
      {
        title: "Clarify User Flows",
        detail: "Map out screens, user actions, loading states, and edge cases."
      },
      {
        title: "Choose the Right Tools",
        detail: "Decide between Next.js SSR/CSR, SharePoint SPFx, or REST/CMS data sources."
      },
      {
        title: "Plan Reusable Structure",
        detail: "Break pages into shared components, state hooks, and API services."
      }
    ],
    outcomes: ["Clear Requirements", "Screen Flow Map", "Tech Plan"]
  },
  {
    eyebrow: "Phase 02 · Design & Structure",
    heading: "Turning Figma designs into reusable UI blocks",
    summary:
      "I translate mockups into responsive layouts that work cleanly on desktop, tablet, and mobile while keeping styling consistent.",
    items: [
      {
        title: "Responsive Grid & Spacing",
        detail: "Build mobile-first Tailwind CSS layouts that adapt cleanly across screen sizes."
      },
      {
        title: "Reusable UI Components",
        detail: "Create shared cards, tables, modals, and forms so features stay consistent."
      },
      {
        title: "Clear Data Contracts",
        detail: "Define TypeScript types for props and API responses to prevent UI bugs."
      }
    ],
    outcomes: ["Figma to Responsive UI", "Reusable Components", "Type-Safe Props"]
  },
  {
    eyebrow: "Phase 03 · Development",
    heading: "Building reliable, maintainable features",
    summary:
      "I implement the interactive frontend, connect backend or SharePoint APIs, and keep state management clean and predictable.",
    items: [
      {
        title: "Interactive UI & State",
        detail: "Build smooth user experiences with React, Next.js, Redux Toolkit, and Context API."
      },
      {
        title: "API & CMS Integration",
        detail: "Connect REST APIs, Sanity CMS content, or SharePoint REST & PnP JS endpoints."
      },
      {
        title: "Readable, Clean Code",
        detail: "Write modular functions and handle error/empty states gracefully."
      }
    ],
    outcomes: ["Clean Code", "API & CMS Connected", "Smooth State Flow"]
  },
  {
    eyebrow: "Phase 04 · Quality & Launch",
    heading: "Checking speed, SEO, and browser compatibility",
    summary:
      "Before shipping, I test the feature like an end user—checking responsiveness, browser behavior, SEO tags, and load performance.",
    items: [
      {
        title: "Cross-Browser & Device Testing",
        detail: "Verify layout and interactions across Chrome, Edge, and mobile viewports."
      },
      {
        title: "Type & Console Checks",
        detail: "Fix TypeScript warnings, broken links, and runtime console errors."
      },
      {
        title: "Performance & SEO Polish",
        detail: "Optimize rendering speed, image loading, metadata, and accessibility."
      }
    ],
    outcomes: ["Fast Load Speed", "Cross-Browser Tested", "SEO & Accessible"]
  }
];

function StepVisualizer({ activeIdx }: { activeIdx: number }) {
  const detail = STEP_DETAILS[activeIdx] || STEP_DETAILS[0];

  return (
    <div
      key={activeIdx}
      className="flex flex-col w-full h-full gap-3.5 animate-[fadeInUp_0.3s_ease_forwards]"
    >
      {/* Top header */}
      <div className="border-b border-slate-200 pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 font-semibold block">
          {detail.eyebrow}
        </span>
        <h4 className="font-sans text-lg font-bold text-slate-900 mt-1">
          {detail.heading}
        </h4>
        <p className="text-sm text-slate-600 leading-snug mt-1">
          {detail.summary}
        </p>
      </div>

      {/* Plain-English breakdown */}
      <div className="flex flex-col flex-1 justify-between gap-2.5">
        {detail.items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-slate-100/80 p-3 flex items-start gap-2.5 flex-1"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-xs font-bold">
              ✓
            </span>
            <div>
              <div className="text-sm font-semibold text-slate-900">{item.title}</div>
              <div className="text-xs sm:text-[13px] text-slate-600 mt-0.5 leading-snug">
                {item.detail}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Clear outcome summary */}
      <div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-1.5">
          Key Outcomes
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {detail.outcomes.map((outcome) => (
            <div
              key={outcome}
              className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-2 text-center text-xs font-semibold text-slate-800"
            >
              {outcome}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HowIWorkSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WORK_STEPS.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, activeIdx]);

  return (
    <section
      id="workflow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto mt-8 max-w-5xl px-6 md:mt-12 lg:px-0 scroll-mt-28"
    >
      {/* Subtle Background Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage: "linear-gradient(rgba(15,23,42,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.025) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }} 
        />
      </div>

      <div>
        {/* Workflow Gear Icon SVG */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-emerald-500 animate-[spin_10s_linear_infinite]"
        >
          <path
            d="M25 15C19.48 15 15 19.48 15 25C15 30.52 19.48 35 25 35C30.52 35 35 30.52 35 25C35 19.48 30.52 15 25 15ZM25 32C21.13 32 18 28.87 18 25C18 21.13 21.13 18 25 18C28.87 18 32 21.13 32 25C32 28.87 28.87 32 25 32Z"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <path
            d="M25 10C24.17 10 23.5 10.67 23.5 11.5V13.1C20.6 13.6 18.1 15.1 16.3 17.2L15.1 16C14.5 15.4 13.5 15.4 12.9 16C12.3 16.6 12.3 17.6 12.9 18.2L14.1 19.4C12.6 21.2 11.6 23.4 11.2 25.8H9.5C8.67 25.8 8 26.47 8 27.3C8 28.13 8.67 28.8 9.5 28.8H11.2C11.6 31.2 12.6 33.4 14.1 35.2L12.9 36.4C12.3 37 12.3 38 12.9 38.6C13.5 39.2 14.5 39.2 15.1 38.6L16.3 37.4C18.1 39.5 20.6 41 23.5 41.5V43.1C23.5 43.93 24.17 44.6 25 44.6C25.83 44.6 26.5 43.93 26.5 43.1V41.5C29.4 41 31.9 39.5 33.7 37.4L34.9 38.6C35.5 39.2 36.5 39.2 37.1 38.6C37.7 38 37.7 37 37.1 36.4L35.9 35.2C37.4 33.4 38.4 31.2 38.8 28.8H40.5C41.33 28.8 42 28.13 42 27.3C42 26.47 41.33 25.8 40.5 25.8H38.8C38.4 23.4 37.4 21.2 35.9 19.4L37.1 18.2C37.7 17.6 37.7 16.6 37.1 16C36.5 15.4 35.5 15.4 34.9 16L33.7 17.2C31.9 15.1 29.4 13.6 26.5 13.1V11.5C26.5 10.67 25.83 10 25 10Z"
            fill="currentColor"
          />
        </svg>
        <h3 className="font-syne text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl mt-4">
          <span className="block text-slate-900">How I</span>
          <span className="block text-outline-orange mt-1">Work</span>
        </h3>
        <p className="mt-2 text-slate-600 text-base md:text-lg max-w-2xl leading-relaxed">
          How I take a feature from requirements and Figma designs to tested, production-ready code.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[11fr_9fr] gap-4 items-stretch">
        {/* Left Column: Vertical Steppers Wrapper Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm flex flex-col gap-2.5">
          {WORK_STEPS.map((step, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={step.num}
                onClick={() => setActiveIdx(idx)}
                className={`group relative overflow-hidden flex flex-1 items-start gap-3 rounded-xl p-3 text-left transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? "bg-white border-emerald-500/60 shadow-xs"
                    : "bg-slate-100/60 border-slate-200/80 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                {/* Active side highlighter bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-3/5 bg-emerald-500 rounded-r" />
                )}
                {/* Auto-jump progress indicator along bottom of active step */}
                {isActive && !isPaused && (
                  <span
                    key={`progress-${activeIdx}`}
                    className="absolute bottom-0 left-0 h-[2px] bg-emerald-500 animate-[workflowFill_4.5s_linear_forwards]"
                  />
                )}

                <div className={`p-2 rounded-lg border transition-all duration-300 shrink-0 ${
                  isActive ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-700" : "bg-slate-100 border-slate-200 text-slate-500"
                }`}>
                  {step.icon}
                </div>

                <div className="flex-grow">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded">
                      PHASE {step.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                      {step.badge}
                    </span>
                  </div>
                  <h4 className={`font-sans font-bold text-sm sm:text-base mt-1.5 transition-colors ${
                    isActive ? "text-slate-900" : "text-slate-700 group-hover:text-slate-900"
                  }`}>
                    {step.title}
                  </h4>
                  <p className={`text-xs sm:text-[13px] mt-1 leading-snug transition-colors ${
                    isActive ? "text-slate-600" : "text-slate-500"
                  }`}>
                    {step.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Visual Showcase Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between h-full relative">
          <StepVisualizer activeIdx={activeIdx} />
        </div>
      </div>

      <style>{`
        @keyframes workflowFill {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
