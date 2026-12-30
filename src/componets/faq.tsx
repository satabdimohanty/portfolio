"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "./faq-data";
import MagicalGlowReveal from "./magical-glow-reveal";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-28 mx-auto mt-8 max-w-5xl px-6 md:mt-12 lg:px-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-6 lg:gap-8 items-start">
        {/* Left Column: Header + Direct Contact Card (sticky on desktop) */}
        <div className="flex flex-col gap-5 lg:sticky lg:top-28">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
              <span className="font-sans text-xs tracking-[0.18em] text-slate-500 font-semibold uppercase">
                FAQ
              </span>
            </div>
            <h3 className="font-syne text-2xl font-extrabold uppercase leading-none tracking-tight md:text-3xl mt-2">
              <span className="block text-slate-900">
                <MagicalGlowReveal>Common</MagicalGlowReveal>
              </span>
              <span className="block text-outline-orange mt-1">
                <MagicalGlowReveal delay={150}>Questions</MagicalGlowReveal>
              </span>
            </h3>
            <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
              Quick answers about my background, stack, SharePoint Online work, and how I approach building web applications.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 font-semibold">
              Need more details?
            </span>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you have a specific role, SharePoint project, or web application requirement in mind, feel free to reach out directly.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:opacity-95 transition-opacity"
              >
                <span>Ask Directly</span>
                <svg
                  width="13"
                  height="13"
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
              </a>
              <a
                href="/resume/SATABDI_MOHANTY.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100/80 px-3.5 py-2 font-mono text-xs font-semibold text-slate-700 hover:border-emerald-500/50 hover:text-emerald-700 transition-colors"
              >
                View Resume
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Accordion List */}
        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white transition-colors duration-200 shadow-sm ${
                  isOpen ? "border-emerald-500/50" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-start justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex h-6 min-w-7 items-center justify-center rounded-md px-1.5 font-mono text-[11px] font-bold transition-colors ${
                        isOpen
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-500 border border-slate-200"
                      }`}
                    >
                      {num}
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-emerald-700 font-semibold mb-1">
                        {item.tag}
                      </span>
                      <span className="block text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                        {item.question}
                      </span>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                      isOpen
                        ? "rotate-45 border-emerald-500/40 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-100/80 text-slate-600"
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={panelId}
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pl-14 sm:pl-15 border-t border-slate-100 pt-3">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
