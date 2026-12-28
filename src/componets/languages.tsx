"use client";

import { useState, useMemo } from "react";

const LANGUAGES = [
  {
    id: "english",
    name: "English",
    code: "EN",
    level: "Professional",
    percentage: 95,
    tagline: "Global Tech & Business",
    desc: "Used daily for writing documentation, technical discussions, and client communication."
  },
  {
    id: "hindi",
    name: "Hindi",
    code: "HI",
    level: "Conversational",
    percentage: 80,
    tagline: "Team Collaboration",
    desc: "Conversational fluency for day-to-day team collaboration and discussions."
  },
  {
    id: "odia",
    name: "Odia",
    code: "OD",
    level: "Native",
    percentage: 100,
    tagline: "Native Speaker",
    desc: "Native speaker for local team and client communication."
  }
];

// Deterministic pseudo-random generator so each language gets a stable,
// unique waveform shape instead of Math.random() (which would reshuffle
// on every render).
function seededWave(seed: number, bars: number, density: number) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: bars }, (_, i) => {
    const envelope = Math.sin((i / bars) * Math.PI); // taper at both ends
    const noise = 0.35 + rand() * 0.65;
    const active = rand() < density;
    return active ? Math.max(0.08, envelope * noise) : 0.04;
  });
}

export default function LanguagesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeLang = LANGUAGES[activeIdx];

  const waves = useMemo(
    () =>
      LANGUAGES.map((lang, i) =>
        seededWave(lang.percentage + i * 17, 48, lang.percentage / 100)
      ),
    []
  );

  return (
    <section
      id="languages"
      className="scroll-mt-24 mx-auto mt-8 max-w-5xl px-6 py-4 md:mt-12 lg:px-0 relative"
    >
      {/* Title block */}
      <div className="relative z-10 mb-12">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-600 shrink-0" />
          <span className="font-sans text-[11px] tracking-[0.18em] text-slate-500 font-semibold uppercase">
            Interpersonal Skills
          </span>
        </div>
        <h3 className="font-syne text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl mt-2">
          <span className="block text-slate-900">Languages &amp;</span>
          <span className="block text-outline-orange mt-1">Communication</span>
        </h3>
      </div>

      {/* Content Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-start">
        {/* Left: Signal list */}
        <div className="flex flex-col gap-4">
          <p className="text-slate-600 text-base leading-relaxed mb-2 max-w-xl">
            Comfortable collaborating with teams and clients across English, Hindi, and Odia.
          </p>

          <div className="flex flex-col">
            {LANGUAGES.map((lang, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={lang.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left py-5 transition-colors duration-300 relative group ${
                    idx !== 0 ? "border-t border-slate-200" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Language code chip */}
                    <span
                      className={`font-mono text-[11px] font-bold tracking-widest w-9 h-9 rounded-md border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? "border-teal-600/40 text-teal-700 bg-teal-50"
                          : "border-slate-200 text-slate-500 bg-white"
                      }`}
                    >
                      {lang.code}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4
                          className={`font-sans font-bold text-base transition-colors duration-300 ${
                            isActive ? "text-slate-900" : "text-slate-500"
                          }`}
                        >
                          {lang.name}
                        </h4>
                        <span
                          className={`font-mono text-[11px] tabular-nums shrink-0 transition-colors duration-300 ${
                            isActive ? "text-teal-700 font-semibold" : "text-slate-400"
                          }`}
                        >
                          {lang.percentage}%
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-mono uppercase tracking-wider transition-colors duration-300 ${
                          isActive ? "text-slate-600" : "text-slate-400"
                        }`}
                      >
                        {lang.level} &middot; {lang.tagline}
                      </span>
                    </div>
                  </div>

                  {/* Inline mini-waveform, fills the bar at native resolution */}
                  <div className="mt-3 ml-[52px] flex items-end gap-[2px] h-6">
                    {waves[idx].slice(0, 28).map((v, i) => (
                      <span
                        key={i}
                        className={`flex-1 rounded-[1px] transition-all duration-500 ${
                          isActive ? "bg-teal-500" : "bg-slate-200"
                        }`}
                        style={{
                          height: `${Math.max(8, v * 100)}%`,
                          transitionDelay: isActive ? `${i * 6}ms` : "0ms",
                          opacity: isActive ? 0.5 + v * 0.5 : 1
                        }}
                      />
                    ))}
                  </div>

                  {/* Expandable detail */}
                  <div
                    className={`ml-[52px] text-xs text-slate-600 leading-relaxed font-sans transition-all duration-300 overflow-hidden ${
                      isActive ? "opacity-100 max-h-16 mt-3" : "opacity-0 max-h-0 mt-0"
                    }`}
                  >
                    {lang.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Large signal readout */}
        <div className="relative">
          <div className="rounded-2xl border border-slate-200 bg-white/95 shadow-md p-6 md:p-8">
            {/* Readout header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500 block mb-1">
                  Signal &middot; Live
                </span>
                <h4 className="font-syne text-2xl font-extrabold text-slate-900 tracking-tight">
                  {activeLang.name}
                </h4>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500 block mb-1">
                  Fluency
                </span>
                <span className="font-mono text-2xl font-bold text-teal-600 tabular-nums">
                  {activeLang.percentage}
                  <span className="text-sm text-slate-400">%</span>
                </span>
              </div>
            </div>

            {/* Main waveform display */}
            <div className="relative h-40 md:h-48 rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 overflow-hidden">
              {/* Baseline grid */}
              <div className="absolute inset-x-4 top-1/2 border-t border-dashed border-slate-200" />

              <div className="relative h-full flex items-center gap-[3px]">
                {waves[activeIdx].map((v, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-full bg-gradient-to-t from-teal-600/80 to-teal-400 transition-all duration-500 ease-out"
                    style={{
                      height: `${Math.max(4, v * 100)}%`,
                      transitionDelay: `${i * 8}ms`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Caption row */}
            <p className="mt-6 text-sm text-slate-600 leading-relaxed">
              {activeLang.desc}
            </p>

            {/* Selector tabs */}
            <div className="mt-6 flex gap-2 border-t border-slate-200 pt-5">
              {LANGUAGES.map((lang, idx) => (
                <button
                  key={lang.id}
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Show ${lang.name} signal`}
                  className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                    activeIdx === idx ? "bg-teal-500" : "bg-slate-200 hover:bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}