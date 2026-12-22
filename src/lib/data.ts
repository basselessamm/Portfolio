export interface IdentityData {
  name: string;
  fullName: string;
  title: string;
  focus: string;
  email: string;
  linkedin: string;
  github: string;
  phone: string;
  location: string;
}

export interface IntroData {
  headline: string;
  subline: string;
}

export interface PhilosophyCard {
  title: string;
  quote: string;
  description: string;
}

export interface PhilosophyData {
  headlineWords: string[];
  cards: PhilosophyCard[];
}

export interface SkillsData {
  languages: string[];
  backend: string[];
  frontend: string[];
  databases: string[];
  devops: string[];
  other: string[];
}

export interface Project {
  id?: string;
  title: string;
  role: string;
  category?: "core" | "secondary";
  categoryLabel?: string;
  stack: string[];
  problem: string;
  solution: string;
  keyDecisions: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  privateSource?: boolean;
}

export interface Education {
  id?: string;
  year: string;
  institution: string;
  program: string;
  description: string;
}

export interface PortfolioData {
  identity: IdentityData;
  intro: IntroData;
  philosophy: PhilosophyData;
  skills: SkillsData;
  projects: Project[];
  education: Education[];
}

export const IDENTITY: IdentityData = {
  name: "Bassel Essam",
  fullName: "Bassel Essam Kamal Mohamed",
  title: "Full Stack Developer",
  focus: "Back-End Focus (PHP & Laravel)",
  email: "baselessam550@gmail.com",
  linkedin: "https://linkedin.com/in/bassel-essam-5a66b6252",
  github: "https://github.com/basselessamm",
  phone: "+20 1212301635",
  location: "Cairo, Egypt",
};

export const INTRO: IntroData = {
  headline: "I build the systems behind the interface.",
  subline:
    "PHP and Laravel developer in Egypt. I build web apps that real businesses run on: a gym system I sell to gyms, a shop's installment ledger, a clothing store. Laravel and MySQL mostly, with React or Vue where a screen needs it.",
};

export const PHILOSOPHY: PhilosophyData = {
  headlineWords: [
    "GOOD", "CODE", "IS", "BORING.", "IT", "JUST", "WORKS.",
  ],
  cards: [
    {
      title: "Domain-Driven Design",
      quote: "\"The business rules live in plain classes, not in the framework.\"",
      description:
        "Orders, payments and stock rules are written once, in plain PHP, and the framework only calls them. When the framework is upgraded or the database changes, the rules stay put and the tests still run.",
    },
    {
      title: "Clean Architecture & SOLID",
      quote: "\"Each class has one reason to change.\"",
      description:
        "Controllers do one job, business logic does not import Laravel, and dependencies point one way. It takes a bit longer to write and saves days when a feature has to change six months later.",
    },
  ],
};

export const SKILLS: SkillsData = {
  languages: ["PHP", "JavaScript", "TypeScript", "SQL", "Dart"],
  backend: ["Laravel", "REST APIs", "MVC", "DDD", "Clean Architecture", "SOLID"],
  frontend: ["Vue.js", "Angular", "React", "Tailwind CSS", "Bootstrap", "HTML/CSS"],
  databases: ["MySQL", "SQLite", "D1"],
  devops: ["Docker", "Git", "GitHub", "Cloudflare"],
  other: ["RBAC", "Web Security", "OOP", "PHPUnit"],
};

export const PROJECTS: Project[] = [
  {
    id: "big-gym",
    title: "Big GYM — Gym Management System",
    role: "Developer (PHP / MySQL)",
    category: "core",
    categoryLabel: "Live product",
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    problem:
      "A gym system I built and sell to gyms in Egypt. The front desk uses it to check members in, sell and renew subscriptions and take payments at the till; the owner uses it to see revenue, debts and attendance. It runs at biggym.site.je.",
    solution:
      "Money and attendance have to stay correct with two or three people working the desk at once. Renewals, installments, shift handover and the daily cash count all touch the same member and the same till, so the write paths are locked and every change is logged against the staff member who made it.",
    keyDecisions: [
      "Subscription, installment and till payments all post to one ledger, so the day's total always matches the till",
      "Shift handover reconciles expected cash against counted cash before the next shift can open",
      "Demo accounts so a gym can walk every screen before buying",
    ],
    image: "/shots/biggym.webp",
    imageAlt: "Big GYM admin dashboard on the live site",
    liveUrl: "https://biggym.site.je",
  },
  {
    id: "rezq-elbanat",
    title: "Rezq Elbanat — Installment Shop System",
    role: "Developer (TypeScript / Cloudflare)",
    category: "core",
    categoryLabel: "Live client app",
    stack: ["TypeScript", "Hono", "Cloudflare Workers", "D1", "PWA"],
    problem:
      "A phone shop sells devices on installment and kept the whole ledger in a paper notebook. This replaces it: stock by IMEI, contracts, monthly payments, and an account statement the owner can print or send on WhatsApp. Live at rezq-elbanat.pages.dev.",
    solution:
      "The statement had to match the notebook month by month, including customers who pay less one month and make it up the next. Payments are also recorded in the shop when the connection drops, so the app queues them and sends each one once when it is back.",
    keyDecisions: [
      "One owner account: the shop worker cannot see capital or profit",
      "Offline queue with one-time keys, so a retried payment never lands twice",
      "Statement per customer, built to print and to send as an image",
    ],
    image: "/shots/rezq.webp",
    imageAlt: "Rezq Elbanat sign-in screen",
    liveUrl: "https://rezq-elbanat.pages.dev",
  },
  {
    id: "kba-store",
    title: "KBA — Online Clothing Store",
    role: "Developer (Laravel)",
    category: "core",
    categoryLabel: "Live store",
    stack: ["Laravel", "MySQL", "Tailwind CSS"],
    problem:
      "An online store for a women's clothing shop: categories, sizes and a size guide, cash-on-delivery checkout, and an admin panel where the owner adds products and follows orders. Live at kbafashion.rf.gd.",
    solution:
      "Most customers browse on a phone, so the product page, cart and checkout were built and tested there first. The photos carry the design, which meant keeping the type and the controls small and out of their way.",
    keyDecisions: [
      "Cash on delivery only, with the order confirmed by phone",
      "Sizes and measurements on the product page, not buried in a separate guide",
      "The owner adds products and changes stock without touching code",
    ],
    image: "/shots/kba.webp",
    imageAlt: "KBA storefront home page",
    liveUrl: "https://kbafashion.rf.gd",
  },
  {
    id: "proj-2",
    title: "DineSync — Restaurant POS",
    role: "Systems & Backend Architect",
    category: "core",
    categoryLabel: "Core Back-End (Laravel 12 / Local-First)",
    stack: ["Laravel 12", "MySQL", "React / Inertia", "Laravel Reverb", "IndexedDB", "Outbox Pattern", "QZ Tray"],
    problem:
      "A till, a waiter app on phones and kitchen screens for a restaurant, all running on the restaurant's own network with no internet needed. Orders taken during a Wi-Fi drop are kept on the phone and sent when it comes back.",
    solution:
      "The hard part is never losing or duplicating an order. Each order is written to the phone first and sent through an outbox with an idempotency key, so a retry cannot create a second bill. Order and item states move through a locked server-side state machine, and tickets go to the kitchen, bar and grill screens over a local WebSocket that resyncs when a screen reconnects.",
    keyDecisions: [
      "Waiter app writes to IndexedDB first, then dispatches through an outbox with UUID idempotency keys",
      "Order and item transitions enforced in one server-side state machine with row locking",
      "Local Reverb WebSocket routes tickets to kitchen, bar and grill without external internet",
      "Thermal printing through QZ Tray, and a failed print flags the ticket for reprint without rolling back a settled payment",
      "Cashier shifts with opening, expected and actual cash, and every void, discount and refund recorded",
    ],
    privateSource: true,
  },
  {
    id: "proj-3",
    title: "GYM-SAAS — Multi-Tenant Gym Platform",
    role: "Full Stack Developer",
    category: "core",
    categoryLabel: "Core Back-End (PHP / Laravel)",
    stack: ["PHP", "Laravel", "MySQL", "Bootstrap"],
    problem:
      "One Laravel install that runs several gyms, each with its own members, subscriptions, staff and payroll.",
    solution:
      "Keeping the gyms apart is the whole problem: every query has to be scoped to the gym it belongs to, including reports and payroll runs, without repeating that condition in every controller.",
    keyDecisions: [
      "Tenant scope applied at the model layer instead of by hand in each controller",
      "Payroll and attendance runs kept per gym, with an audit trail",
      "Shared schema with tenant keys, backed by foreign keys so a row cannot point at another gym",
    ],
    privateSource: true,
  },
  {
    id: "proj-1",
    title: "E-Commerce Platform",
    role: "Full Stack Developer",
    category: "core",
    categoryLabel: "Core Back-End (PHP / Laravel)",
    stack: ["Laravel", "MySQL", "Tailwind CSS", "DDD"],
    problem:
      "A store backend with four levels of access (customer, employee, admin, super admin) and settings the admin can change without a deploy.",
    solution:
      "The domain is kept apart from Laravel: order and pricing rules live in plain PHP classes and the framework only wires them up. That is what makes the checkout rules testable and the settings changeable while the site is running.",
    keyDecisions: [
      "Order and pricing rules in plain PHP, outside the framework",
      "Four access levels checked in one place, not per screen",
      "Settings stored in the database and read at runtime, so no redeploy to change a rule",
    ],
    privateSource: true,
  },
  {
    id: "proj-4",
    title: "PHP Authentication & User Management",
    role: "Back-End Developer",
    category: "core",
    categoryLabel: "Core Back-End (Native PHP)",
    stack: ["Native PHP", "MySQL", "Web Security", "OTP"],
    problem:
      "Login, registration, one-time codes and password recovery in plain PHP, used as the base for other projects.",
    solution:
      "The work is in the failure cases: throttling repeated attempts, making a session unusable after a password change, and checking every form post against a CSRF token.",
    keyDecisions: [
      "Salted password hashing, with one-time codes that expire and cannot be reused",
      "Session version bumped on password change, so old sessions stop working",
      "Prepared statements throughout and a CSRF token on every post",
    ],
    githubUrl: "https://github.com/basselessamm/lap_git_hub_bassel",
  },
  {
    id: "proj-5",
    title: "Custom CMS",
    role: "Full Stack Developer",
    category: "core",
    categoryLabel: "Core Back-End (PHP / Vue)",
    stack: ["PHP", "Vue.js", "MySQL", "Web Security"],
    problem:
      "A small CMS where an editor builds pages and a writer only edits their own sections, with roles enforced on the server.",
    solution:
      "Pages are stored as blocks instead of HTML, so the admin can rearrange them and the front end renders each block type; permissions are checked per role on every save, not only when the page is drawn.",
    keyDecisions: [
      "Page content stored as typed blocks, not raw HTML",
      "Role checked on the server for every save and publish",
      "Vue admin panel that edits a page without reloading it",
    ],
    privateSource: true,
  },
  {
    id: "proj-roadbook",
    title: "RoadBook — 360° Car Showroom",
    role: "Frontend Developer",
    category: "secondary",
    categoryLabel: "Frontend / Interactive",
    stack: ["React 19", "Tailwind CSS 4", "Vite", "Canvas 360°"],
    problem:
      "An Arabic right-to-left showroom page where the car can be dragged to turn 360 degrees, with specification hotspots and sound.",
    solution:
      "Dragging has to feel instant, so the frames are preloaded and drawn from a buffer on the canvas instead of swapping images in the DOM. The hotspots stay anchored to the car's angle as it turns.",
    keyDecisions: [
      "Frame sequence preloaded and drawn on canvas, so a drag never waits on an image",
      "Hotspots positioned by angle, so they follow the car as it turns",
      "Right-to-left layout and Arabic type handled from the start",
    ],
    image: "/shots/roadbook.webp",
    imageAlt: "RoadBook showroom home page",
    githubUrl: "https://github.com/basselessamm/roadbook-showroom-experience",
    liveUrl: "https://basselessamm.github.io/roadbook-showroom-experience/",
  },
  {
    id: "proj-6",
    title: "Athr (أَثَر) — Habits & Quran App",
    role: "Mobile Developer",
    category: "secondary",
    categoryLabel: "Mobile (Flutter)",
    stack: ["Dart", "Flutter"],
    problem:
      "A quiet Flutter app for daily habits, Quran reading and azkar, in Arabic first.",
    solution:
      "Arabic type and a calm layout: circular progress, no streaks or badges, and everything stored on the device so it works without an account.",
    keyDecisions: [
      "Arabic typography and layout before any other language",
      "Progress shown as a ring, with no streak pressure",
      "Local storage only, no account and no server",
    ],
    privateSource: true,
  },
  {
    id: "proj-8",
    title: "Gym Workout Tracker",
    role: "Mobile Developer",
    category: "secondary",
    categoryLabel: "Mobile (Flutter)",
    stack: ["Dart", "Flutter"],
    problem:
      "A phone app to log sets during a workout without fighting the keyboard.",
    solution:
      "Logging has to take one or two taps between sets, so the input is a big number pad and the last session's numbers are filled in already.",
    keyDecisions: [
      "Number pad input sized for a hand that is mid-workout",
      "Previous session's weights pre-filled per exercise",
      "Workouts cached locally so the list opens instantly",
    ],
    githubUrl: "https://github.com/basselessamm/gym-workout",
  },
  {
    id: "proj-9",
    title: "Books & Events Guide",
    role: "Frontend Developer",
    category: "secondary",
    categoryLabel: "Frontend (Angular)",
    stack: ["Angular", "TypeScript", "HTML/CSS"],
    problem:
      "A small Angular app to browse a book catalogue and an event schedule.",
    solution:
      "Built as a learning project: typed models for every API response, one component per view, and a shared service instead of the same fetch call copied into each screen.",
    keyDecisions: [
      "Typed models for every API response",
      "One service for data, components only render",
      "Responsive grid for the catalogue",
    ],
    githubUrl: "https://github.com/basselessamm/books_guide",
  },
];

export const EDUCATION: Education[] = [
  {
    id: "edu-1",
    year: "2025",
    institution: "Information Technology Institute (ITI)",
    program: "Full Stack PHP Development Track",
    description:
      "A five-month scholarship covering PHP, Laravel, databases and the front-end frameworks that go with them.",
  },
  {
    id: "edu-2",
    year: "2024",
    institution: "Faculty of Commerce",
    program: "Business Information Systems (BIS)",
    description:
      "Information systems, database management and business process analysis.",
  },
];

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;
