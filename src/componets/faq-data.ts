export interface FaqItem {
  id: string;
  tag: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "roles",
    tag: "Availability",
    question: "What kind of roles and projects are you looking for?",
    answer:
      "I focus on Frontend and Full-Stack Web Development roles using React.js, Next.js, TypeScript, and Node.js, as well as SharePoint Online and SPFx engineering work.",
  },
  {
    id: "stack",
    tag: "Tech Stack",
    question: "What tools and technologies do you use in day-to-day work?",
    answer:
      "On the frontend I primarily work with Next.js, React.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Redux Toolkit, and Context API. On the backend and data side I use Node.js, REST APIs, MongoDB, MySQL, Prisma with PostgreSQL, and Sanity CMS.",
  },
  {
    id: "sharepoint",
    tag: "SharePoint",
    question: "What experience do you have with SharePoint Online and SPFx?",
    answer:
      "I build custom SharePoint Framework (SPFx) solutions and Application Customizers using React.js, Fluent UI, PnP JS, and SPHttpClient. A key example is Site Pages to PDF, where users pick a Document Library in a Fluent UI panel, convert SharePoint Site Pages with html2canvas and jsPDF, and upload the PDF directly back to SharePoint.",
  },
  {
    id: "ai-workflow",
    tag: "Workflow",
    question: "How do you use AI tools during software development?",
    answer:
      "I use AI tools to speed up exploration, draft repetitive boilerplate, and double-check edge cases, while writing, structuring, reviewing, and testing the final production code myself.",
  },
  {
    id: "quality",
    tag: "UI & SEO",
    question: "How do you handle Figma designs, performance, and SEO?",
    answer:
      "I translate Figma layouts into responsive, reusable Tailwind CSS components, optimize Next.js rendering and assets for fast page loads, run cross-browser checks, and configure semantic HTML, metadata, sitemaps, and structured data for search visibility.",
  },
  {
    id: "location",
    tag: "Collaboration",
    question: "Where are you based, and how do you collaborate with teams?",
    answer:
      "I am based in Odisha, India (currently working as a Software Associate at Softree Technology Pvt. Ltd. in Cuttack) and am comfortable collaborating with both on-site and distributed teams in English, Hindi, and Odia.",
  },
];
