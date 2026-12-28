"use client";

import { useRef, useEffect, useState } from "react";
import MagicalGlowReveal from "./magical-glow-reveal";

interface Project {
  name: string;
  stack: string[];
  bullets: string[];
}

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  date: string;
  tag: string;
  status: string;
  projects: Project[];
}

const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Associate",
    company: "Softree Technology Pvt. Ltd.",
    location: "Cuttack, Odisha, India",
    date: "2024 — Present",
    tag: "v2.0",
    status: "current",
    projects: [
      {
        name: "Noteved - Educational Learning Platform",
        stack: [
          "React.js",
          "Next.js",
          "TypeScript",
          "JavaScript (ES6+)",
          "Tailwind CSS",
          "Node.js",
          "REST APIs",
          "MongoDB",
          "MySQL",
          "Git",
          "GitHub",
          "Postman"
        ],
        bullets: [
          "Developed a responsive student dashboard to provide easy access to learning resources and examination-related activities.",
          "Implemented educational content interfaces to organize and display study materials and subject-wise learning resources.",
          "Developed interactive question and practice interfaces to support students' entrance examination preparation.",
          "Integrated REST APIs to dynamically fetch and display educational content and student-related information.",
          "Created reusable components for navigation, content presentation, and interactive UI elements.",
          "Implemented responsive layouts to ensure a consistent learning experience across desktop, tablet, and mobile devices."
        ]
      },
      {
        name: "Site Pages to PDF",
        stack: [
          "SharePoint Framework (SPFx)",
          "React.js",
          "TypeScript",
          "Fluent UI",
          "PnP JS",
          "SPHttpClient",
          "SharePoint REST API",
          "html2canvas",
          "jsPDF"
        ],
        bullets: [
          "Developed a custom SPFx Application Customizer using React.js to add a Pages to PDF option within SharePoint Online.",
          "Implemented a Fluent UI Panel that allows users to select a Document Library and initiate PDF generation.",
          "Integrated SharePoint REST APIs and SPHttpClient to retrieve Site Page content and handle document library operations.",
          "Implemented PDF upload functionality to store generated documents directly in the selected SharePoint Document Library."
        ]
      }
    ]
  },
  {
    role: "Frontend Developer Intern",
    company: "Juvenilia Technology Pvt. Limited",
    location: "Bhubaneswar",
    date: "July 2022 — Dec 2023",
    tag: "v1.0",
    status: "past",
    projects: [
      {
        name: "Responsive Interface Development",
        stack: ["React.js", "Figma", "CSS", "TypeScript"],
        bullets: [
          "Gained hands-on experience building clean, modular, and component-driven React layouts from high-fidelity Figma mockups.",
          "Translated complex designs into fully responsive and interactive frontend code using standard CSS and modern React hooks.",
          "Collaborated closely with cross-functional developer teams to integrate RESTful endpoints and debug system inconsistencies."
        ]
      }
    ]
  }
];

function getTechStyle(tech: string) {
  const name = tech.toLowerCase();
  if (name.includes("react")) {
    return "border-sky-200 bg-sky-50 text-sky-700 hover:border-sky-300 hover:bg-sky-100";
  }
  if (name.includes("next")) {
    return "border-slate-300 bg-slate-100 text-slate-800 hover:border-slate-400 hover:bg-slate-200";
  }
  if (name.includes("tailwind")) {
    return "border-teal-200 bg-teal-50 text-teal-700 hover:border-teal-300 hover:bg-teal-100";
  }
  if (name.includes("typescript") || name === "ts") {
    return "border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100";
  }
  if (name.includes("javascript") || name === "js") {
    return "border-amber-200 bg-amber-50 text-amber-800 hover:border-amber-300 hover:bg-amber-100";
  }
  if (name.includes("spfx") || name.includes("sharepoint") || name.includes("pnp") || name.includes("sphttpclient") || name.includes("fluent")) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-100";
  }
  if (name.includes("node") || name.includes("mongo") || name.includes("mysql")) {
    return "border-green-200 bg-green-50 text-green-700 hover:border-green-300 hover:bg-green-100";
  }
  if (name.includes("redux") || name.includes("context") || name.includes("html2canvas") || name.includes("jspdf")) {
    return "border-violet-200 bg-violet-50 text-violet-700 hover:border-violet-300 hover:bg-violet-100";
  }
  if (name.includes("sanity")) {
    return "border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300 hover:bg-rose-100";
  }
  if (name.includes("api") || name.includes("rest")) {
    return "border-orange-200 bg-orange-50 text-orange-700 hover:border-orange-300 hover:bg-orange-100";
  }
  if (name.includes("figma")) {
    return "border-purple-200 bg-purple-50 text-purple-700 hover:border-purple-300 hover:bg-purple-100";
  }
  return "border-slate-200 bg-slate-100 text-slate-700 hover:border-slate-300 hover:text-slate-900";
}

function RoleBlock({ exp }: { exp: ExperienceItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative pl-8 md:pl-12 transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {/* Glowing node positioned exactly on the container's left border */}
      <div className="absolute top-8 left-0 -translate-x-[33px] md:-translate-x-[49px] flex h-5 w-5 items-center justify-center z-10">
        <span className="h-2.5 w-2.5 rounded-full border border-emerald-500 bg-white shadow-xs" />
      </div>

      {/* Experience Card */}
      <div className="relative group">
        <div className="relative flex flex-col h-full rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm transition-all duration-300 group-hover:border-slate-300 group-hover:shadow-md">
          {/* Card header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
            <div>
              <span className="text-xs font-mono text-emerald-700 font-semibold tracking-wider uppercase block mb-1">
                {exp.status === "current" ? "active role" : "past role"}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors duration-300">
                {exp.role}
              </h3>
              <p className="text-base md:text-lg text-slate-600 font-serif italic mt-0.5">
                {exp.company}
              </p>
            </div>
            <div className="flex flex-col md:items-end font-mono text-xs sm:text-sm text-slate-500 gap-1.5">
              <span className="px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700 whitespace-nowrap">
                📅 {exp.date}
              </span>
              <span className="text-xs text-slate-500 italic">
                📍 {exp.location}
              </span>
            </div>
          </div>

          {/* Projects inside the card */}
          <div className="flex flex-col gap-6">
            {exp.projects.map((proj, pIdx) => (
              <div key={pIdx} className="bg-slate-100/75 border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-all duration-300">
                <h4 className="text-base md:text-lg font-semibold text-slate-900 mb-3">
                  {proj.name}
                </h4>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.stack.map((tech) => (
                    <span key={tech} className={`text-[11px] sm:text-xs font-mono px-2.5 py-0.5 rounded border transition-all duration-300 hover:-translate-y-0.5 ${getTechStyle(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col gap-2.5 mt-4 border-l border-slate-200 pl-4">
                  {proj.bullets.map((bullet, bIdx) => (
                    <p key={bIdx} className="text-sm md:text-base text-slate-600 leading-relaxed flex items-start gap-2 group/bullet hover:text-slate-900 transition-colors">
                      <span className="text-emerald-600 font-mono select-none mt-0.5">+</span>
                      <span>{bullet}</span>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28 mx-auto mt-8 max-w-5xl px-6 md:mt-12 lg:px-0">
      {/* Header title */}
      <div className="flex items-baseline justify-between border-b border-slate-200 pb-5 mb-12">
        <div>
          <div className="font-sans text-xs tracking-[0.18em] text-slate-500 font-semibold uppercase">
            Work Experience
          </div>
          <h3 className="font-syne text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl mt-2">
            <span className="block text-slate-900">
              <MagicalGlowReveal>My Career</MagicalGlowReveal>
            </span>
            <span className="block text-outline-orange mt-1">
              <MagicalGlowReveal delay={150}>Timeline</MagicalGlowReveal>
            </span>
          </h3>
        </div>
      </div>

      {/* Vertical timeline track */}
      <div className="relative border-l border-slate-300 ml-4 md:ml-6 flex flex-col gap-12">
        {EXPERIENCE.map((exp, idx) => (
          <RoleBlock key={idx} exp={exp} />
        ))}
      </div>
    </section>
  );
}