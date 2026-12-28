"use client";

import { useState } from "react";

interface ToolItem {
  id: string;
  name: string;
  tag: string;
  logo: React.ReactNode;
  description: string;
  howIUseIt: string;
  keyBenefits: string[];
  exampleTitle: string;
  taskText: string;
  outcomeText: string;
  bestFor: string;
}

const TOOLS: ToolItem[] = [
  {
    id: "copilot",
    name: "GitHub Copilot",
    tag: "Autocomplete",
    logo: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2a10 10 0 0 0-10 10c0 3.5.8 4.7 1.5 5.5v2.5a2 2 0 0 0 2 2h3v-2h-3v-1.5c-1-.7-1.5-1.5-1.5-4a8 8 0 1 1 16 0c0 2.5-.5 3.3-1.5 4v1.5h-3v2h3a2 2 0 0 0 2-2v-2.5c.7-.8 1.5-2 1.5-5.5A10 10 0 0 0 12 2zm-3 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
      </svg>
    ),
    description: "Inline suggestions for repetitive JSX markup, TypeScript interfaces, and array mapping.",
    howIUseIt:
      "I use Copilot inside VS Code to cut down on repetitive typing when writing UI components, mapping API responses, and setting up component props.",
    keyBenefits: [
      "Speeds up routine boilerplate and repetitive UI blocks",
      "Helps stay focused while writing TypeScript types"
    ],
    exampleTitle: "Building UI Lists & Form Components",
    taskText: "Creating repeated table columns, card layouts, and TypeScript prop types across pages.",
    outcomeText: "Auto-completes the repetitive markup as I type so I can focus on layout details and data handling.",
    bestFor: "Faster JSX & boilerplate"
  },
  {
    id: "cursor",
    name: "Cursor",
    tag: "Code Editor",
    logo: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M13.64 21.97l-3.23-7.54-5.38 5.38V2l15.07 15.07h-6.46l3.23 7.54-3.23 1.36z" />
      </svg>
    ),
    description: "Workspace-aware editing for updating shared hooks, imports, and multi-file components.",
    howIUseIt:
      "I use Cursor when refactoring shared components, updating imports across folders, or adding retry and error handling to API hooks.",
    keyBenefits: [
      "Understands project context across related files",
      "Makes multi-file refactors quicker and easier to review"
    ],
    exampleTitle: "Updating Shared API Hooks",
    taskText: "Adding better error handling and retry logic to a data-fetching hook used on multiple pages.",
    outcomeText: "Finds every component referencing that hook and lets me review all file updates in one place.",
    bestFor: "Cleaner multi-file refactors"
  },
  {
    id: "claude",
    name: "Claude",
    tag: "Code Review",
    logo: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm5.5,14a5.5,5.5,0,0,1-7.78,0,5.5,5.5,0,0,1,0-7.78,5.5,5.5,0,0,1,7.78,0c.2.2.3.4.1.6l-.8.8c-.1.1-.3.1-.4-.1a3.8,3.8,0,0,0-5.38,0,3.8,3.8,0,0,0,0,5.38,3.8,3.8,0,0,0,5.38,0c.1-.1.3-.1.4.1l.8.8C17.8,16.2,17.7,16.4,17.5,14Z" />
      </svg>
    ),
    description: "Used as a sounding board to check component structure, Next.js caching, and edge cases.",
    howIUseIt:
      "I use Claude as a second pair of eyes when planning Next.js data fetching, reviewing state management patterns, or simplifying complex functions.",
    keyBenefits: [
      "Helps spot edge cases in state and async API flows",
      "Useful for comparing cleaner ways to structure components"
    ],
    exampleTitle: "Choosing How a Page Loads Data",
    taskText: "Deciding whether a Next.js page should cache CMS content or fetch fresh user data on every visit.",
    outcomeText: "Helps compare options—caching public CMS pages for fast loads while keeping user dashboards live.",
    bestFor: "Edge-case & code review"
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    tag: "Tests & Mock Data",
    logo: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M21.3,10.06a3.7,3.7,0,0,0-.87-2.45,3.78,3.78,0,0,0-2.53-1.42A3.8,3.8,0,0,0,15,5.63a3.67,3.67,0,0,0-1-.13,3.79,3.79,0,0,0-3-1.5,3.72,3.72,0,0,0-2.62,1A3.76,3.76,0,0,0,7.1,7.44a3.79,3.79,0,0,0-3,1.5A3.75,3.75,0,0,0,3,11.56a3.7,3.7,0,0,0,.87,2.45,3.78,3.78,0,0,0,2.53,1.42A3.8,3.8,0,0,0,9,16.37a3.67,3.67,0,0,0,1,.13,3.79,3.79,0,0,0,3,1.5,3.72,3.72,0,0,0,2.62-1,3.76,3.76,0,0,0,1.28-2.44,3.79,3.79,0,0,0,3-1.5A3.75,3.75,0,0,0,21,10.44C21,10.31,21.3,10.06,21.3,10.06ZM12,18a1.64,1.64,0,0,1-.83-.22L8.52,16.14a.2.2,0,0,1-.1-.17V12.16a.2.2,0,0,1,.1-.17l2.65-1.53A1.64,1.64,0,0,1,12.83,12l2.65,1.53a.2.2,0,0,1,.1.17v3.81a.2.2,0,0,1-.1.17l-2.65,1.53A1.64,1.64,0,0,1,12,18ZM6.24,14.68a1.64,1.64,0,0,1,0-.86L7.91,10.9a.2.2,0,0,1,.17-.1h3.81a.2.2,0,0,1,.17.1L13.59,12.43a1.64,1.64,0,0,1-.83,2.18L10.11,16.14a.2.2,0,0,1-.17,0L7.07,14.68A1.64,1.64,0,0,1,6.24,14.68ZM9.11,7.86a1.64,1.64,0,0,1,.83-.64L12.59,6.07a.2.2,0,0,1,.17,0L15.41,7.22a.2.2,0,0,1,.1.17V11.2a.2.2,0,0,1-.1.17L12.77,12.9a1.64,1.64,0,0,1-1.54,0L8.58,11.37a.2.2,0,0,1-.1-.17V8.5A1.64,1.64,0,0,1,9.11,7.86ZM17.76,9.32a1.64,1.64,0,0,1,0,.86L16.09,13.1a.2.2,0,0,1-.17.1H12.11a.2.2,0,0,1-.17-.1L10.41,11.57a1.64,1.64,0,0,1,.83-2.18l2.65-1.53a.2.2,0,0,1,.17,0L16.93,9.32A1.64,1.64,0,0,1,17.76,9.32ZM14.89,16.14a1.64,1.64,0,0,1-.83.64L11.41,17.93a.2.2,0,0,1-.17,0L8.59,16.78a.2.2,0,0,1-.1-.17V12.8a.2.2,0,0,1,.1-.17L11.23,11.1a1.64,1.64,0,0,1,1.54,0l2.65,1.53a.2.2,0,0,1,.1.17v2.7a1.64,1.64,0,0,1-.63.64Z" />
      </svg>
    ),
    description: "Helpful for breaking down error traces, drafting test cases, and creating sample JSON payloads.",
    howIUseIt:
      "I use ChatGPT when I need realistic mock JSON data for UI testing, regex patterns, or a quick starting point for component tests.",
    keyBenefits: [
      "Saves time creating realistic test and mock data",
      "Helps trace unfamiliar build or library errors faster"
    ],
    exampleTitle: "Testing UI Before Backend APIs Are Ready",
    taskText: "Building a dashboard screen while backend endpoints are still in progress.",
    outcomeText: "Generates realistic sample JSON data and starter test cases so the UI can be built and verified early.",
    bestFor: "Unit tests & mock payloads"
  },
  {
    id: "debug",
    name: "Type & Build Checks",
    tag: "Quality Control",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 11l2 2 4-4" />
      </svg>
    ),
    description: "Combining TypeScript checks and DevTools with AI error explanations before deployment.",
    howIUseIt:
      "I run TypeScript compiler checks and inspect browser DevTools alongside quick AI error lookups to resolve prop mismatches and responsive CSS issues early.",
    keyBenefits: [
      "Catches type errors and invalid props before production",
      "Keeps responsive layouts consistent across screen sizes"
    ],
    exampleTitle: "Catching Accessibility & Type Issues Early",
    taskText: "Spotting a click handler placed directly on a non-interactive image element during a build check.",
    outcomeText: "Wrapping it inside a proper button fixes the TypeScript error and ensures keyboard navigation works.",
    bestFor: "Clean, type-safe builds"
  }
];

export default function AIDevelopmentSection() {
  const [activeTab, setActiveTab] = useState("copilot");
  const activeTool = TOOLS.find((t) => t.id === activeTab) || TOOLS[0];

  return (
    <section id="ai-assisted" className="scroll-mt-24 mx-auto mt-8 max-w-5xl px-6 md:mt-12 lg:px-0">
      <div className="relative mb-12">
        {/* Sparkles Icon SVG */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-emerald-600 animate-[spin_10s_linear_infinite]"
        >
          <path d="M25 0L28 17L45 20L28 23L25 40L22 23L5 20L22 17L25 0Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2" />
        </svg>
        <h3 className="font-syne text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl mt-4">
          <span className="block text-slate-900">AI-Assisted</span>
          <span className="block text-outline-orange mt-1">Workflow</span>
        </h3>
        <p className="mt-2 text-slate-600 text-base md:text-lg max-w-2xl leading-relaxed">
          I use tools like GitHub Copilot, Cursor, Claude, and ChatGPT to speed up routine boilerplate, review edge cases, and write tests while keeping full ownership of the code.
        </p>
      </div>

      {/* ── Clean White 2-Column Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-stretch">
        {/* Left Sidebar: Tool Selector */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4 px-1">
              Select Tool
            </div>

            <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-2 lg:pb-0 scrollbar-none">
              {TOOLS.map((tool) => {
                const isActive = activeTab === tool.id;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTab(tool.id)}
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-xl border text-left transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-slate-50 border-emerald-500/50 text-slate-900 shadow-2xs"
                        : "bg-white border-slate-200/70 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <span className={isActive ? "text-emerald-600" : "text-slate-500"}>
                      {tool.logo}
                    </span>
                    <div>
                      <div className="text-sm font-sans font-semibold leading-tight">
                        {tool.name}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 mt-0.5 leading-tight">
                        {tool.tag}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="hidden lg:block border-t border-slate-200 pt-4 mt-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 font-semibold block mb-1">
              Quick Summary
            </span>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeTool.description}
            </p>
          </div>
        </div>

        {/* Right Card: Clear User-Friendly Details */}
        <div
          key={activeTool.id}
          className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm flex flex-col justify-between gap-6 animate-[fadeInUp_0.25s_ease_forwards]"
        >
          {/* Header */}
          <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block text-[11px] font-mono font-semibold tracking-wider text-emerald-700 uppercase px-2.5 py-0.5 rounded bg-slate-100 border border-slate-200">
                {activeTool.tag}
              </span>
              <h4 className="text-slate-900 font-sans text-xl sm:text-2xl font-bold tracking-tight mt-2">
                {activeTool.name}
              </h4>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                Best Used For
              </span>
              <span className="text-sm sm:text-base font-semibold text-emerald-700">
                {activeTool.bestFor}
              </span>
            </div>
          </div>

          {/* Why & How */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-2">
                How I Use It
              </span>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeTool.howIUseIt}
              </p>
            </div>

            <div>
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-2">
                How It Helps
              </span>
              <ul className="space-y-2.5">
                {activeTool.keyBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clear Real-World Example */}
          <div className="rounded-xl border border-slate-200 bg-slate-100/80 p-4 sm:p-5">
            <div className="text-sm font-semibold text-slate-900 mb-3">
              Real Task Example: {activeTool.exampleTitle}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold block mb-1">
                  What Was Needed
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeTool.taskText}
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-white p-3.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-semibold block mb-1">
                  How It Helped
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeTool.outcomeText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
