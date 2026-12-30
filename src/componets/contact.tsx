"use client";

import { useState, useRef, useEffect } from "react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText("satabdimohanty24@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText("9348821278");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = gridRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xp = (x / rect.width) * 100;
    const yp = (y / rect.height) * 100;
    el.style.setProperty("--mx", `${xp}%`);
    el.style.setProperty("--my", `${yp}%`);
  };

  return (
    <div className="bg-transparent text-slate-700">
      <section
        id="contact"
        ref={gridRef}
        onMouseMove={handleMouseMove}
        className="animating-gradient-border-wrapper bg-white mx-auto mt-8 md:mt-10 max-w-5xl overflow-hidden rounded-2xl md:rounded-3xl shadow-[0_12px_36px_rgba(15,23,42,0.07)]"
      >
        <div className="animating-gradient-border-inner bg-white rounded-[inherit] px-5 pt-8 pb-12 md:pt-10 md:pb-14 lg:px-8">
          <div className="absolute inset-0 bg-white -z-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(15,23,42,0.03) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(15,23,42,0.03) 1px, transparent 1px)
                `,
                backgroundSize: "44px 44px",
              }}
            />
          </div>

          {/* Hover-reactive glow grid, masked to a radius around the cursor */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 -z-10"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(249,115,22,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(249,115,22,0.18) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              WebkitMaskImage:
                "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), black, transparent)",
              maskImage:
                "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), black, transparent)",
            }}
          />

          {/* Soft ambient glow that follows the cursor */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 -z-10"
            style={{
              background:
                "radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(249,115,22,0.06), transparent 70%)",
            }}
          />

          {/* Edge fade so the grid doesn't hard-cut at the section bounds */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 40%, rgba(255,255,255,0.85) 100%)",
            }}
          />

          {/* Content wrapper, constrained narrower than the 5xl bg for readability */}
          <div className="relative mx-auto max-w-4xl text-center flex flex-col items-center z-20">
          {/* Top diagonal arrow SVG */}
          <div className="mb-3 animate-bounce">
            <svg
              width="36"
              height="36"
              viewBox="0 0 41 41"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-emerald-600"
            >
              <path d="M10 31L31 10M31 10H14M31 10V27" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Heading & Subtitle */}
          <h3 className="font-syne text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl mt-4">
            <span className="block text-slate-900">It's time to talk!</span>
            <span className="block text-outline-orange mt-1.5">Contact me</span>
          </h3>

          <p className="mt-2 text-slate-600 max-w-lg text-base leading-relaxed">
            Open to Software Engineer, Frontend / Full-Stack (React.js, Next.js, TypeScript, Node.js), and SharePoint SPFx opportunities. Feel free to reach out!
          </p>

          {/* Connection Hub Cards Layout */}
          <div className="mt-6 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {/* Email Connection Hub Card */}
            <div
              className="w-full rounded-2xl border border-slate-200 bg-slate-100/75 p-4 md:p-5 shadow-xs relative overflow-hidden flex flex-col sm:flex-row md:flex-col items-center justify-between md:justify-between gap-4 transition-all duration-300 hover:border-slate-300 hover:shadow-md hover:scale-[1.02]"
            >

              {/* Email link with envelope icon */}
              <div className="flex flex-col sm:flex-row md:flex-col items-center justify-center sm:justify-start md:justify-center gap-3 md:gap-2.5 w-full sm:w-auto md:w-full relative z-10">
                <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 shrink-0">
                  <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-center sm:text-left md:text-center w-full">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 font-bold block mb-1">
                    Email
                  </span>
                  <a
                    href="mailto:satabdimohanty24@gmail.com"
                    className="font-mono text-xs lg:text-sm tracking-wide text-slate-800 hover:text-emerald-700 transition-colors break-all"
                  >
                    satabdimohanty24@gmail.com
                  </a>
                </div>
              </div>

              {/* Clipboard copy button */}
              <button
                onClick={copyEmail}
                className={`relative z-10 w-full sm:w-auto md:w-full flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-mono font-semibold transition-all select-none cursor-pointer ${
                  copied
                    ? "bg-emerald-50 border-emerald-400 text-emerald-700 scale-105"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50 active:scale-95"
                }`}
              >
                {copied ? (
                  <svg className="w-3.5 h-3.5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                )}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>
            </div>

            {/* Phone Connection Hub Card */}
            <div
              className="w-full rounded-2xl border border-slate-200 bg-slate-100/75 p-4 md:p-5 shadow-xs relative overflow-hidden flex flex-col sm:flex-row md:flex-col items-center justify-between md:justify-between gap-4 transition-all duration-300 hover:border-slate-300 hover:shadow-md hover:scale-[1.02]"
            >

              {/* Phone link with telephone receiver icon */}
              <div className="flex flex-col sm:flex-row md:flex-col items-center justify-center sm:justify-start md:justify-center gap-3 md:gap-2.5 w-full sm:w-auto md:w-full relative z-10">
                <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 shrink-0">
                  <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="text-center sm:text-left md:text-center w-full">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 font-bold block mb-1">
                    Phone
                  </span>
                  <a
                    href="tel:+919348821278"
                    className="font-mono text-xs lg:text-sm tracking-wide text-slate-800 hover:text-emerald-700 transition-colors break-all"
                  >
                    +91 93488 21278
                  </a>
                </div>
              </div>

              {/* Clipboard copy button */}
              <button
                onClick={copyPhone}
                className={`relative z-10 w-full sm:w-auto md:w-full flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-mono font-semibold transition-all select-none cursor-pointer ${
                  copiedPhone
                    ? "bg-emerald-50 border-emerald-400 text-emerald-700 scale-105"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50 active:scale-95"
                }`}
              >
                {copiedPhone ? (
                  <svg className="w-3.5 h-3.5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                )}
                <span>{copiedPhone ? "Copied!" : "Copy Number"}</span>
              </button>
            </div>

            {/* Resume Connection Hub Card */}
            <div
              className="w-full rounded-2xl border border-slate-200 bg-slate-100/75 p-4 md:p-5 shadow-xs relative overflow-hidden flex flex-col sm:flex-row md:flex-col items-center justify-between md:justify-between gap-4 transition-all duration-300 hover:border-slate-300 hover:shadow-md hover:scale-[1.02]"
            >

              {/* Resume link with document icon */}
              <div className="flex flex-col sm:flex-row md:flex-col items-center justify-center sm:justify-start md:justify-center gap-3 md:gap-2.5 w-full sm:w-auto md:w-full relative z-10">
                <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 shrink-0">
                  <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="text-center sm:text-left md:text-center w-full">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 font-bold block mb-1">
                    Resume (PDF)
                  </span>
                  <a
                    href="/resume/SATABDI_MOHANTY.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs lg:text-sm tracking-wide text-slate-800 hover:text-emerald-700 transition-colors break-all"
                  >
                    SATABDI_MOHANTY_CV.pdf
                  </a>
                </div>
              </div>

              {/* Download button */}
              <a
                href="/resume/SATABDI_MOHANTY.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full sm:w-auto md:w-full flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-mono font-semibold bg-slate-50 border-slate-200 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50 active:scale-95 transition-all select-none"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download</span>
              </a>
            </div>
          </div>

          {/* Social Buttons Section */}
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            {[
              {
                title: "GitHub",
                href: "https://github.com/satabdimohanty",
                icon: (
                  <svg className="w-4 h-4 text-emerald-600 group-hover:text-emerald-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                )
              },
              {
                title: "LinkedIn",
                href: "https://www.linkedin.com/in/satabdi-mohanty-561649218/",
                icon: (
                  <svg className="w-4 h-4 text-emerald-600 group-hover:text-emerald-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                  </svg>
                )
              }
            ].map((social) => (
              <a
                key={social.title}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group cursor-pointer rounded-xl border border-slate-200 bg-white hover:border-emerald-500/40 hover:bg-emerald-50/40 p-[1px] hover:scale-[1.03] transition-all shadow-2xs"
              >
                <div className="flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-mono font-semibold text-slate-700 group-hover:text-emerald-700 transition-all">
                  {social.icon}
                  <span>{social.title}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
        </div> {/* closes animating-gradient-border-inner */}
      </section>

      {/* Styled Portfolio Footer */}
      <footer className="mx-auto mt-8 max-w-5xl px-6 pb-10 lg:px-0">
        <div className="overflow-hidden rounded-2xl md:rounded-3xl border border-slate-200 bg-white shadow-sm">
          {/* Subtle Top Emerald Accent Bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600" />

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.95fr_0.9fr] items-stretch">
              {/* Brand, Stack & Availability */}
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <a
                    href="#hero"
                    className="font-cursive text-3xl text-slate-900 hover:text-emerald-700 transition-colors"
                  >
                    Satabdi Mohanty
                  </a>
                  <p className="font-mono text-xs font-semibold text-emerald-700 mt-1">
                    Software Engineer · SharePoint (SPFx) &amp; Full-Stack Web Dev
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2.5 max-w-md">
                    Building scalable, responsive web applications with Next.js, React.js, TypeScript, Node.js, Sanity CMS, and SharePoint Online (SPFx).
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {["Next.js", "React.js", "TypeScript", "Node.js", "SharePoint SPFx"].map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-xs font-mono font-medium text-emerald-800">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Odisha, India · Open to opportunities</span>
                  </div>
                </div>
              </div>

              {/* Quick Navigation Card */}
              <div className="rounded-2xl border border-slate-200 bg-slate-100/65 p-4 flex flex-col gap-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 font-semibold">
                  Explore Portfolio
                </span>
                <nav aria-label="Footer navigation" className="grid flex-1 grid-cols-2 gap-2 text-xs sm:text-sm">
                  {[
                    { label: "Skills", href: "#skills" },
                    { label: "Experience", href: "#experience" },
                    { label: "Projects", href: "#projects" },
                    { label: "Process", href: "#workflow" },
                    { label: "AI Tools", href: "#ai-assisted" },
                    { label: "Education", href: "#achievements" },
                    { label: "Strengths", href: "#strengths" },
                    { label: "FAQ", href: "#faq" },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="flex items-center rounded-lg border border-slate-200/80 bg-white px-2.5 py-2 font-mono text-xs font-medium text-slate-700 hover:border-emerald-500/50 hover:text-emerald-700 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Connect & Quick Actions Card */}
              <div className="rounded-2xl border border-slate-200 bg-slate-100/65 p-4 flex flex-col gap-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 font-semibold">
                  Direct Links
                </span>
                <div className="flex flex-1 flex-col gap-2">
                  {[
                    { label: "Email Me", sub: "satabdimohanty24@gmail.com", href: "mailto:satabdimohanty24@gmail.com", external: false },
                    { label: "GitHub", sub: "github.com/satabdimohanty", href: "https://github.com/satabdimohanty", external: true },
                    { label: "LinkedIn", sub: "satabdi-mohanty", href: "https://www.linkedin.com/in/satabdi-mohanty-561649218/", external: true },
                    { label: "Resume (PDF)", sub: "Download CV", href: "/resume/SATABDI_MOHANTY.pdf", external: true },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group flex flex-1 items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 hover:border-emerald-500/50 transition-colors"
                    >
                      <span className="font-mono text-xs font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors">
                        {link.label}
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100/80 text-slate-500 group-hover:border-emerald-300 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-all">
                        {link.external ? (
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
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          >
                            <line x1="7" y1="17" x2="17" y2="7" />
                            <polyline points="7 7 17 7 17 17" />
                          </svg>
                        ) : (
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
                        )}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Utility Bar */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono">
                <span>© 2027 Satabdi Mohanty</span>
                <span className="text-slate-300" aria-hidden="true">•</span>
                <span>Built with Next.js, TypeScript &amp; Tailwind CSS</span>
              </div>

              <a
                href="#hero"
                className="group inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 pl-3.5 pr-1.5 py-1.5 font-mono text-xs font-semibold text-slate-700 hover:border-emerald-500/50 hover:bg-emerald-50/50 hover:text-emerald-700 transition-all"
              >
                <span>Back to Top</span>
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 group-hover:border-emerald-300 group-hover:bg-emerald-600 group-hover:text-white transition-all"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5"
                  >
                    <line x1="12" y1="19" x2="12" y2="5" />
                    <polyline points="5 12 12 5 19 12" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}