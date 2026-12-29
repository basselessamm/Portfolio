export type System = {
  id: string;
  name: string;
  kind: string;
  type: string;
  screens: number;
  status: "Live" | "Repo";
  url: string;
  shot: string;
  cap: string;
  problem: string;
  shipped: string;
  stack: string;
  figures: string;
};

export const systems: System[] = [
  {
    id: "big-gym",
    name: "Big GYM",
    kind: "Gym desk — memberships, renewals, the till, the shift handover",
    type: "SaaS · POS",
    screens: 3,
    status: "Live",
    url: "https://biggym.site.je",
    shot: "/shots/ledger/gym-desk.webp",
    cap: "The owner's screen, December",
    problem:
      "A gym's day lived in a paper book: who paid, who is late, and what the till sold.",
    shipped:
      "A desk that checks members in, renews plans, sells at the till and closes the shift against the counted cash.",
    stack: "PHP · MySQL · JavaScript",
    figures: "12,530 EGP collected in December · 15 members · 700 EGP late · 450 EGP refunded",
  },
  {
    id: "installment-book",
    name: "The installment book",
    kind: "A phone shop's paper notebook, rebuilt",
    type: "Ledger · Web",
    screens: 5,
    status: "Live",
    url: "https://rezq-elbanat.pages.dev",
    shot: "/shots/ledger/book.webp",
    cap: "Stock, device by device",
    problem:
      "A phone shop sold on installment and kept the whole book in a paper notebook.",
    shipped:
      "Stock by IMEI, a contract with its own monthly schedule, and a statement per customer the owner can print or send.",
    stack: "TypeScript · Cloudflare Pages",
    figures: "65 devices in stock · 910,800 EGP on the floor · plans up to 36 months",
  },
  {
    id: "kba-store",
    name: "KBA store",
    kind: "An online clothing store the owner runs herself",
    type: "Store · Web",
    screens: 4,
    status: "Live",
    url: "https://kbafashion.rf.gd",
    shot: "/shots/ledger/store.webp",
    cap: "The store, first screen",
    problem:
      "A clothing shop needed a page a customer on a phone could buy from without calling first.",
    shipped:
      "Product pages with sizes and measurements, cash on delivery, and an owner who adds her own products and prices.",
    stack: "Laravel · MySQL",
    figures: "Free delivery from 3,000 EGP · cash on delivery",
  },
  {
    id: "showroom",
    name: "DriveForm showroom",
    kind: "A car showroom page built to end in a visit",
    type: "Showroom · Web",
    screens: 4,
    status: "Live",
    url: "https://basselessamm.github.io/roadbook-showroom-experience/",
    shot: "/shots/ledger/showroom.webp",
    cap: "The car is the page",
    problem: "A showroom page that has to sell a visit, not a scroll.",
    shipped:
      "The car fills the screen, the fleet sits beside a comparison, and every model ends with one ask: request a viewing.",
    stack: "React 19 · TypeScript · Vite",
    figures: "2 models · 240 hp and 197 hp · from 1,515,000 EGP",
  },
];

export const alsoShipped = [
  {
    name: "OncoRepurposeAI",
    meta: "Flutter · 13 screens · 19 data models",
    url: "https://github.com/basselessamm/oncoapp",
  },
  {
    name: "GymForge",
    meta: "Flutter · 9 screens",
    url: "https://github.com/basselessamm/gym-workout",
  },
];

export const stats = [
  { value: "4", label: "systems live" },
  { value: "3", label: "client businesses" },
  { value: "1", label: "SaaS" },
];
