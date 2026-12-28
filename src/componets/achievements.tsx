"use client";

import { useEffect, useRef, useState } from "react";

const ACHIEVEMENTS = [
  {
    year: "2022",
    label: "MCA",
    role: "Master of Computer Applications (MCA)",
    organization: "Biju Patnaik University of Technology (BPUT)",
    date: "Graduated 2022",
    bullets: [
      "Focused on software engineering, database management, data structures, and web application development.",
      "Built an Academic Portal capstone project using React.js for managing student workflows and records.",
      "Graduated in 2022 with a CGPA of 8.54."
    ]
  },
  {
    year: "2020",
    label: "BSC",
    role: "Bachelor of Science (B.Sc)",
    organization: "Utkal University (Odisha, India)",
    date: "Graduated 2020",
    bullets: [
      "Completed undergraduate studies with core coursework in computer science fundamentals and mathematics.",
      "Practiced programming, debugging, and foundational problem-solving through lab coursework.",
      "Graduated in 2020 with a CGPA of 7.72."
    ]
  }
];

export default function AchievementsSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    () => ACHIEVEMENTS.map(() => false)
  );
  const [nodeRatios, setNodeRatios] = useState<number[]>(
    () => ACHIEVEMENTS.map((_, i) => (i === 0 ? 0.2 : 0.72))
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setProgress(1);
      setVisibleItems(ACHIEVEMENTS.map(() => true));
      return;
    }

    let rafId = 0;

    const updateTimeline = () => {
      const container = timelineRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.65;
      const raw = (viewportTrigger - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);

      // Compute exact relative vertical position of each milestone node along the track
      const ratios = itemRefs.current.map((el, idx) => {
        if (!el) return idx === 0 ? 0.2 : 0.72;
        const elRect = el.getBoundingClientRect();
        const centerOffset = elRect.top + elRect.height * 0.45 - rect.top;
        return Math.max(0, Math.min(1, centerOffset / Math.max(rect.height, 1)));
      });
      setNodeRatios(ratios);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index) && entry.isIntersecting) {
            setVisibleItems((prev) => {
              if (prev[index]) return prev;
              const next = [...prev];
              next[index] = true;
              return next;
            });
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="achievements" className="scroll-mt-24 mx-auto mt-8 max-w-5xl px-6 md:mt-12 lg:px-0">
      <div className="relative mb-10 md:mb-12">
        {/* Triangles SVG Icon */}
        <svg
          width="69"
          height="55"
          viewBox="0 0 69 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-emerald-600"
        >
          <path d="M12 45L34.5 10L57 45H12Z" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M22 35L44.5 2L67 35H22Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2" />
        </svg>
        <h3 className="font-syne text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl mt-4">
          <span className="block text-slate-900">Academic</span>
          <span className="block text-outline-orange mt-1">Credentials</span>
        </h3>
      </div>

      {/* Alternating Timeline Layout */}
      <div ref={timelineRef} className="relative mt-8 md:mt-10">
        {/* Base timeline track line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 -translate-x-[1px] overflow-visible">
          {/* Animated scroll progress fill */}
          <div
            className="w-full bg-gradient-to-b from-emerald-500 to-emerald-600 transition-[height] duration-150 ease-out rounded-full"
            style={{ height: `${progress * 100}%` }}
          />
          {/* Moving tip indicator dot */}
          <span
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-emerald-500 border-2 border-white shadow-sm transition-[top,opacity] duration-150 ease-out"
            style={{
              top: `${progress * 100}%`,
              opacity: progress > 0.02 && progress < 0.99 ? 1 : 0
            }}
          />
        </div>

        {ACHIEVEMENTS.map((item, idx) => {
          const years = item.year;
          const isVisible = visibleItems[idx];
          const isReached = progress >= (nodeRatios[idx] ?? 0.3) - 0.05;
          const slideStart =
            idx % 2 === 0
              ? "md:-translate-x-6 translate-y-4 md:translate-y-0"
              : "md:translate-x-6 translate-y-4 md:translate-y-0";

          return (
            <div
              key={idx}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              data-index={idx}
              className="relative flex flex-col md:flex-row items-start md:items-center justify-between mb-12 last:mb-0"
            >
              {/* Timeline circle node */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                {isReached && (
                  <span className="absolute inset-0 rounded-full border-2 border-emerald-400/50 animate-ping" />
                )}
                <div
                  className={`relative w-12 h-12 md:w-15 md:h-15 rounded-full border flex flex-col items-center justify-center transition-all duration-500 select-none ${
                    isReached
                      ? "border-emerald-500 bg-white scale-110 shadow-md"
                      : "border-slate-200 bg-white scale-100 shadow-sm"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.0"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`w-5 h-5 md:w-5.5 md:h-5.5 transition-colors duration-300 ${
                      isReached ? "text-emerald-600" : "text-slate-400"
                    }`}
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                  </svg>
                  <span
                    className={`text-[7px] md:text-[8px] font-mono tracking-wider mt-1 font-semibold transition-colors duration-300 ${
                      isReached ? "text-emerald-700" : "text-slate-500"
                    }`}
                  >
                    {years}
                  </span>
                </div>
              </div>

              {/* Content Box */}
              <div
                className={`w-full md:w-[calc(50%-2.5rem)] ml-16 md:ml-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
                  idx % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                } ${
                  isVisible
                    ? "opacity-100 translate-x-0 translate-y-0"
                    : `opacity-0 ${slideStart}`
                }`}
              >
                <div
                  className={`relative rounded-xl border magical-card-texture p-5 md:p-6 shadow-md transition-all duration-300 group text-left ${
                    isReached
                      ? "border-emerald-500/40"
                      : "border-slate-200 hover:border-emerald-500/40"
                  }`}
                >
                  {/* Triangle pointer (desktop) */}
                  <div
                    className={`absolute top-6 w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent hidden md:block ${
                      idx % 2 === 0
                        ? `-right-[6px] border-l-6 transition-colors ${
                            isReached ? "border-l-emerald-500/40" : "border-l-slate-200 group-hover:border-l-emerald-500/40"
                          }`
                        : `-left-[6px] border-r-6 transition-colors ${
                            isReached ? "border-r-emerald-500/40" : "border-r-slate-200 group-hover:border-r-emerald-500/40"
                          }`
                    }`}
                  />
                  {/* Triangle pointer (mobile) */}
                  <div
                    className={`absolute top-6 -left-[6px] w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent border-r-6 transition-colors md:hidden ${
                      isReached ? "border-r-emerald-500/40" : "border-r-slate-200 group-hover:border-r-emerald-500/40"
                    }`}
                  />

                  {/* Date Metadata */}
                  <span className="text-xs font-mono text-emerald-700 tracking-wider font-semibold uppercase">
                    {item.date}
                  </span>

                  {/* Title */}
                  <h4 className="font-sans text-lg font-bold tracking-tight text-slate-900 leading-snug mt-1.5 transition-colors duration-200">
                    {item.role}
                  </h4>

                  {/* Organization */}
                  <div className="font-serif font-normal italic text-emerald-700 mt-1 text-sm md:text-base">
                    {item.organization}
                  </div>

                  {/* Bullets */}
                  <ul className="mt-4 flex flex-col gap-2.5 text-slate-600 text-sm md:text-base leading-relaxed">
                    {item.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="font-mono text-emerald-600 font-semibold shrink-0 mt-0.5 select-none">
                          &gt;
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
