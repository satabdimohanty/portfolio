"use client";

import MagicalGlowReveal from "./magical-glow-reveal";

interface ExperienceCard {
  id: string;
  num: string;
  role: string;
  company: string;
  location: string;
  date: string;
  status: "current" | "past";
  project: string;
  stack: string[];
  bullets: string[];
}

const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    id: "softree-noteved",
    num: "01",
    role: "Software Associate",
    company: "Softree Technology Pvt. Ltd.",
    location: "Cuttack, Odisha, India",
    date: "2024 — Present",
    status: "current",
    project: "Noteved - Educational Learning Platform",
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
      "Postman",
    ],
    bullets: [
      "Developed a responsive student dashboard to provide easy access to learning resources and examination-related activities.",
      "Implemented educational content interfaces to organize and display study materials and subject-wise learning resources.",
      "Developed interactive question and practice interfaces to support students' entrance examination preparation.",
      "Integrated REST APIs to dynamically fetch and display educational content and student-related information.",
      "Created reusable components for navigation, content presentation, and interactive UI elements.",
      "Implemented responsive layouts to ensure a consistent learning experience across desktop, tablet, and mobile devices.",
    ],
  },
  {
    id: "softree-sharepoint",
    num: "02",
    role: "Software Associate",
    company: "Softree Technology Pvt. Ltd.",
    location: "Cuttack, Odisha, India",
    date: "2024 — Present",
    status: "current",
    project: "Site Pages to PDF (SharePoint Online)",
    stack: [
      "SharePoint Framework (SPFx)",
      "React.js",
      "TypeScript",
      "Fluent UI",
      "PnP JS",
      "SPHttpClient",
      "SharePoint REST API",
      "html2canvas",
      "jsPDF",
    ],
    bullets: [
      "Developed a custom SPFx Application Customizer using React.js to add a Pages to PDF option within SharePoint Online.",
      "Implemented a Fluent UI Panel that allows users to select a Document Library and initiate PDF generation.",
      "Integrated SharePoint REST APIs and SPHttpClient to retrieve Site Page content and handle document library operations.",
      "Implemented PDF upload functionality to store generated documents directly in the selected SharePoint Document Library.",
    ],
  },
  {
    id: "juvenilia-intern",
    num: "03",
    role: "Frontend Developer Intern",
    company: "Juvenilia Technology Pvt. Limited",
    location: "Bhubaneswar",
    date: "July 2022 — Dec 2023",
    status: "past",
    project: "Responsive Interface Development",
    stack: ["React.js", "Figma", "CSS", "TypeScript"],
    bullets: [
      "Gained hands-on experience building clean, modular, and component-driven React layouts from high-fidelity Figma mockups.",
      "Translated complex designs into fully responsive and interactive frontend code using standard CSS and modern React hooks.",
      "Collaborated closely with cross-functional developer teams to integrate RESTful endpoints and debug system inconsistencies.",
    ],
  },
];

function getTechStyle(tech: string) {
  const name = tech.toLowerCase();
  if (name.includes("react")) {
    return "border-sky-200 bg-sky-50 text-sky-700";
  }
  if (name.includes("next")) {
    return "border-slate-300 bg-slate-100 text-slate-800";
  }
  if (name.includes("tailwind")) {
    return "border-teal-200 bg-teal-50 text-teal-700";
  }
  if (name.includes("typescript") || name === "ts") {
    return "border-blue-200 bg-blue-50 text-blue-700";
  }
  if (name.includes("javascript") || name === "js") {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }
  if (name.includes("spfx") || name.includes("sharepoint") || name.includes("pnp") || name.includes("sphttpclient") || name.includes("fluent")) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }
  if (name.includes("node") || name.includes("mongo") || name.includes("mysql")) {
    return "border-green-200 bg-green-50 text-green-700";
  }
  if (name.includes("html2canvas") || name.includes("jspdf")) {
    return "border-violet-200 bg-violet-50 text-violet-700";
  }
  if (name.includes("api") || name.includes("rest")) {
    return "border-orange-200 bg-orange-50 text-orange-700";
  }
  if (name.includes("figma")) {
    return "border-purple-200 bg-purple-50 text-purple-700";
  }
  return "border-slate-200 bg-slate-100 text-slate-700";
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 mx-auto mt-8 max-w-5xl px-6 md:mt-12 lg:px-0">
      {/* Header title */}
      <div className="flex items-baseline justify-between border-b border-slate-200 pb-3 mb-6">
        <div>
          <div className="font-sans text-xs tracking-[0.18em] text-slate-500 font-semibold uppercase">
            Work Experience
          </div>
          <h3 className="font-syne text-2xl font-extrabold uppercase leading-none tracking-tight md:text-3xl mt-1.5">
            <span className="inline-block text-slate-900 mr-2">
              <MagicalGlowReveal>My Career</MagicalGlowReveal>
            </span>
            <span className="inline-block text-outline-orange">
              <MagicalGlowReveal delay={150}>Timeline</MagicalGlowReveal>
            </span>
          </h3>
        </div>
      </div>

      {/* Scroll-Driven Sticky Card Stack (scroll up & down to stack/unstack) */}
      <div className="relative flex flex-col gap-6 pb-4">
        {EXPERIENCE_CARDS.map((card, idx) => {
          const topOffsets = ["top-24", "top-28", "top-32"];
          const zIndexes = ["z-10", "z-20", "z-30"];

          return (
            <div
              key={card.id}
              className={`sticky ${topOffsets[idx] || "top-24"} ${zIndexes[idx] || "z-10"} rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-md transition-shadow duration-300`}
            >
              {/* Card Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 pb-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono text-emerald-700 font-semibold tracking-wider uppercase">
                      {card.status === "current" ? "active role" : "past role"}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">·</span>
                    <span className="text-[11px] font-mono text-slate-500 font-semibold">
                      {card.num} / 0{EXPERIENCE_CARDS.length}
                    </span>
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                    {card.role}
                  </h4>
                  <p className="text-sm md:text-base text-slate-600 font-serif italic">
                    {card.company}
                  </p>
                </div>

                <div className="flex flex-wrap md:flex-col md:items-end font-mono text-xs text-slate-600 gap-1.5">
                  <span className="px-3 py-1 rounded-full border border-slate-200 bg-slate-100/80 text-slate-700 whitespace-nowrap">
                    📅 {card.date}
                  </span>
                  <span className="text-xs text-slate-500 italic">
                    📍 {card.location}
                  </span>
                </div>
              </div>

              {/* Project Body */}
              <div className="bg-slate-100/75 border border-slate-200 rounded-xl p-4 md:p-5">
                <h5 className="text-base md:text-lg font-semibold text-slate-900 mb-2.5">
                  {card.project}
                </h5>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {card.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`text-[11px] font-mono px-2 py-0.5 rounded border ${getTechStyle(tech)}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-1.5 border-l border-slate-300 pl-3.5">
                  {card.bullets.map((bullet, bIdx) => (
                    <p
                      key={bIdx}
                      className="text-xs sm:text-sm text-slate-600 leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-emerald-600 font-mono select-none mt-0.5">+</span>
                      <span>{bullet}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
