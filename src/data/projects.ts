export type ProjectLink = { label: string; href: string };

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * A link that has been written down but not yet checked signed-out.
 * Pending links are NEVER rendered. To publish one, check it signed-out on a
 * phone-sized viewport, then move it to `live` / `source`.
 */
export type PendingLinks = {
  live?: ProjectLink;
  source?: string;
  reason: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Short badge shown on the card, e.g. "Client work". */
  label?: string;
  stack?: string;
  /** One line on the card: what I personally built. */
  contribution: string;
  /** Hero sentence on the case study page and in page metadata. */
  summary: string;
  /** Who had the problem? */
  who: string;
  /** What did I personally build? */
  built: string[];
  /** What can the user do now? */
  canDo: string[];
  /** Real screenshot saved in /public. Omit for a text-only card. */
  image?: ProjectImage;
  /** Verified public action. */
  live?: ProjectLink;
  /** Source link visitors can open. */
  source?: string;
  /** Honest note shown next to the live button, e.g. about sign-in. */
  accessNote?: string;
  featured?: boolean;
  pending?: PendingLinks;
};

/**
 * Array order is display order. The first four entries are the featured
 * "Selected work" cards; Wurld must stay first.
 */
export const projects: Project[] = [
  {
    slug: "wurld",
    title: "Wurld Artist Portfolio",
    label: "Client work",
    contribution:
      "I built the public gallery and a private studio dashboard, so the artist can add and manage artwork without editing the site.",
    summary:
      "A public gallery for a client artist, backed by a private studio dashboard the artist uses to manage their own artwork.",
    who: "An artist who needed a public gallery for their work and a way to keep it up to date without asking a developer to edit the site.",
    built: [
      "The public gallery that visitors browse",
      "A private studio dashboard where the artist adds and manages artwork",
    ],
    canDo: [
      "Open the live gallery and browse the artwork",
      "The studio dashboard is private, so it is not linked from here",
    ],
    live: { label: "Open live gallery", href: "https://wurld-portfolio.vercel.app/" },
    featured: true,
    pending: {
      source: "https://github.com/Ayray23/wurld-portfolio",
      reason: "Client project: confirm the repository is public before linking it. Public gallery screenshot still needed.",
    },
  },
  {
    slug: "campusmart",
    title: "CampusMart",
    label: "Student marketplace",
    stack: "Next.js • Supabase • Google Auth",
    contribution:
      "I built the listing, profile and sign-in flows, plus favorites and sold-item handling.",
    summary: "A student-focused marketplace for discovering, listing, saving and managing products.",
    who: "Students who needed a simple way to find products and manage marketplace activity instead of relying on scattered social channels.",
    built: [
      "Google sign-in",
      "Product listings and seller profiles",
      "Favorites and sold-item flows",
      "Supabase storage and database integration",
    ],
    canDo: [
      "Browse the marketplace home page and categories",
      "Sign in to list items, save favorites and manage a profile",
    ],
    image: {
      src: "/campusmart.webp",
      alt: "CampusMart home page with a search bar, a category sidebar and a featured listing",
      width: 1200,
      height: 552,
    },
    live: { label: "Open live site", href: "https://campus-mart-v10.vercel.app/" },
    accessNote: "Listing and profile features may ask you to sign in with Google.",
    source: "https://github.com/Ayray23/Student-to-student-marketplace",
    featured: true,
  },
  {
    slug: "swiftcart",
    title: "StockPro (SwiftCart)",
    label: "Retail tool",
    stack: "React • Vite • Firebase",
    contribution: "I built the inventory screens, cashier checkout and sales dashboards.",
    summary: "A retail management tool for inventory, cashier checkout and sales dashboards.",
    who: "Small retail operations that need simple tools to keep products, stock, staff and sales organized.",
    built: [
      "Inventory and product management screens",
      "Cashier checkout",
      "Sales dashboards",
      "Role-based access for admins and cashiers",
    ],
    canDo: [
      "Open the live site",
      "Read how the admin and cashier roles work in the case study",
    ],
    image: {
      src: "/stockpro.webp",
      alt: "StockPro admin dashboard with totals for users, products, low stock and sales, and quick-action buttons",
      width: 1200,
      height: 554,
    },
    live: { label: "Open live site", href: "https://stockpro-six.vercel.app/" },
    accessNote: "Most screens may need a sign-in.",
    source: "https://github.com/Ayray23/stockpro",
    featured: true,
  },
  {
    slug: "cbt",
    title: "Stack Nova CBT",
    label: "Exam platform",
    stack: "React • Vite • Firebase • Capacitor",
    contribution:
      "I built separate student and staff exam flows, including timed exams and answer autosave.",
    summary: "A computer-based testing platform with separate student and staff experiences.",
    who: "Schools that need to run timed exams on computers, and the staff who create exams and review results.",
    built: [
      "A student exam flow with timed exams and answer autosave",
      "A staff flow for exam and question management",
      "Automated grading of objective questions",
      "Result views",
    ],
    canDo: [
      "Read how the student and staff flows work",
      "Browse the source code",
    ],
    source: "https://github.com/Ayray23/Cbt-app",
    featured: true,
    pending: {
      live: { label: "Try a sample exam", href: "https://stacknova-cbt-demo.vercel.app/" },
      reason:
        "Sample demo not yet tested signed-out on a phone-sized viewport. Until it is, CBT stays out of second place and has no demo button.",
    },
  },
  {
    slug: "remt",
    title: "REMT",
    label: "Final-year project",
    stack: "React • Vite • Firebase • Express",
    contribution:
      "I built a tool for organizing, prioritizing and tracking software requirements.",
    summary:
      "My Software Engineering final-year project: a requirements management tool for organizing, prioritizing and tracking software requirements.",
    who: "Software teams whose requirements get hard to organize, validate and track as a project grows.",
    built: [
      "Requirement workflows for organizing and prioritizing",
      "Status tracking and traceability",
      "Version history",
      "Dashboards and analytics",
    ],
    canDo: [
      "Read the case study",
      "Open the demo, which may ask you to sign in",
      "Browse the source code",
    ],
    live: { label: "Open demo", href: "https://remt-60ae7.web.app/" },
    accessNote: "The demo may ask you to sign in. This case study covers the workflow.",
    source: "https://github.com/Ayray23/Requirement-Management-tool",
    pending: { reason: "Needs a real REMT screenshot." },
  },
  {
    slug: "lms",
    title: "LearnGrid",
    label: "Learning platform",
    stack: "React • Vite • Tailwind • Firebase",
    contribution:
      "A responsive learning platform with separate student, lecturer and administrator experiences.",
    summary: "A learning management platform with separate student, lecturer and administrator experiences.",
    who: "Education teams that need one place for course information and role-specific learning workflows.",
    built: [
      "Student and lecturer experiences",
      "Administrator workflows",
      "A responsive learning interface",
    ],
    canDo: ["Read the case study", "Browse the source code"],
    source: "https://github.com/Ayray23/LearnGrid--lms-system",
    pending: {
      reason:
        "Confirm my exact contribution and whether a public demo exists before adding claims or a live button. Needs a real product screenshot.",
    },
  },
  {
    slug: "scms",
    title: "Student Complaint Management System",
    label: "Campus software",
    stack: "React • Vite • Tailwind • Firebase",
    contribution:
      "I built complaint submission and status tracking for students, and a staff workflow for assigning and updating complaints.",
    summary: "A complaint system where students submit and track complaints and staff assign and update them.",
    who: "Students whose complaints are hard to route and track through informal channels, and the staff who handle them.",
    built: [
      "Student sign-in and complaint submission",
      "Complaint status tracking for students",
      "A staff workflow for assigning and updating complaints",
      "Faculty and department structure",
    ],
    canDo: ["Read the case study", "Browse the source code"],
    source: "https://github.com/Ayray23/SCMS",
    pending: {
      live: { label: "Open live site", href: "https://scms-seven-nu.vercel.app/" },
      reason: "No verified public demo. Needs a sanitized screenshot with sample data only.",
    },
  },
  {
    slug: "farmbridge",
    title: "FarmBridge waitlist",
    label: "Landing page",
    stack: "Next.js",
    contribution:
      "I implemented a Figma design in Next.js, with separate farmer and wholesale-buyer waitlist forms.",
    summary: "A waitlist site built from a Figma design, with separate sign-up forms for farmers and wholesale buyers.",
    who: "A team launching a platform that connects farmers and wholesale buyers and needed to collect interest from both sides.",
    built: [
      "A Next.js implementation of the Figma design",
      "A farmer waitlist form",
      "A wholesale-buyer waitlist form",
    ],
    canDo: ["Read the case study"],
    pending: {
      live: { label: "Open live site", href: "https://farmbridge-plum.vercel.app/" },
      source: "https://github.com/Xtreqed/FarmBridge-waitlist",
      reason:
        "Forms not yet checked (without submitting real data). Collaborator repo must not be linked unless public access and permission are confirmed. Needs a screenshot.",
    },
  },
  {
    slug: "gamehub",
    title: "GameHub (X and O)",
    label: "Game",
    contribution:
      "I built X and O with three modes: against the computer, on one device, and online.",
    summary: "A game hub with an X and O game that can be played against the computer, on one device or online.",
    who: "Players who want a quick game of X and O, alone, with someone beside them, or online.",
    built: [
      "Computer, same-device and online modes",
      "A game client and a separate game server",
    ],
    canDo: ["Read the case study"],
    pending: {
      live: { label: "Play X and O", href: "https://game-app-eight-lilac.vercel.app/tictactoe" },
      source: "https://github.com/Ayray23/Game-app",
      reason:
        "Play a same-device round on the current build before presenting this as a playable demo. Server repo: https://github.com/Ayray23/Game-server",
    },
  },
  {
    slug: "osogbo-dealership-3d",
    title: "Osogbo Dealership 3D",
    label: "Prototype · Sample inventory",
    contribution: "I built a responsive car-browsing and viewing-request flow using sample inventory.",
    summary:
      "A prototype dealership site with sample inventory, responsive car browsing and a viewing-request flow.",
    who: "Car buyers who want to browse a dealership's cars on any screen size and ask to view one.",
    built: ["Responsive car browsing", "A viewing-request flow"],
    canDo: ["Read the case study"],
    pending: {
      live: { label: "Open prototype", href: "https://osogbo-dealership-3d.vercel.app/" },
      source: "https://github.com/Ayray23/osogbo-dealership-3d",
      reason:
        "Not yet checked. Do not send a real enquiry while testing. Do not imply it was commissioned by a dealership.",
    },
  },
  {
    slug: "vecdim",
    title: "VECDIM",
    label: "Coding assessment prototype",
    stack: "React Native • Expo • Express • PostGIS",
    contribution:
      "I built a mobile app with offline drafts and per-record sync results, an Express/PostGIS API and a role-scoped dashboard.",
    summary:
      "A coding assessment prototype covering offline mobile drafts, per-record sync results, an API and a role-scoped dashboard.",
    who: "Field teams that need to capture records on a phone without a connection and see which ones synced.",
    built: [
      "A React Native/Expo app with offline drafts",
      "Per-record sync results",
      "An Express/PostGIS API",
      "A role-scoped dashboard",
    ],
    canDo: ["Read the case study"],
    pending: {
      source: "https://github.com/Ayray23/VECDIM",
      reason: "Confirm the repository is public. No private candidate pack, production claims or official-dataset parity claims.",
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const projectsBySlug = Object.fromEntries(projects.map((project) => [project.slug, project])) as Record<string, Project>;
