import Navbar from "../src/componets/navbar";
import HeroSection from "../src/componets/hero";
import AboutSection from "../src/componets/about-me";
import StrengthsSection from "../src/componets/strengths";
import HowIWorkSection from "../src/componets/how-i-work";
import AIDevelopmentSection from "../src/componets/ai-development";
import LanguagesSection from "../src/componets/languages";
import ProjectsSection from "../src/componets/projects";
import ExperienceSection from "../src/componets/experience";
import AchievementsSection from "../src/componets/achievements";
import FaqSection from "../src/componets/faq";
import { FAQ_ITEMS } from "../src/componets/faq-data";
import ContactSection from "../src/componets/contact";
import ScrollReveal from "../src/componets/scroll";
import MagicalScrollEffects from "../src/componets/magical-scroll-effects";

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Satabdi Mohanty",
  url: "https://satabdi-dev.netlify.app",
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Softree Technology Pvt. Ltd.",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Biju Patnaik University of Technology (BPUT)",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Utkal University",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhubaneswar",
    addressRegion: "Odisha",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/satabdimohanty",
    "https://www.linkedin.com/in/satabdi-mohanty-561649218/",
  ],
  knowsAbout: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Tailwind CSS",
    "Redux Toolkit",
    "Sanity CMS",
    "SharePoint Online",
    "SPFx",
    "PnP JS",
    "SPHttpClient",
  ],
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f4f6f9] text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <MagicalScrollEffects />

      {/* Navbar stays outside ScrollReveal — it must be visible immediately,
          not fade in on load */}
      <Navbar />

      {/* Landing Page Sections Flow */}

      {/* Hero loads with the page, so fade only (no slide-up jump) and no delay */}
      <ScrollReveal direction="fade" duration={900}>
        <HeroSection />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <AboutSection />
      </ScrollReveal>

      <ExperienceSection />

      <ScrollReveal direction="up">
        <ProjectsSection />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <HowIWorkSection />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <AIDevelopmentSection />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <AchievementsSection />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <StrengthsSection />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <LanguagesSection />
      </ScrollReveal>

      <FaqSection />

      <ScrollReveal direction="up">
        <ContactSection />
      </ScrollReveal>
    </main>
  );
}
