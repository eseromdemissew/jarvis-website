/**
 * Central copy/data for the Jarvis marketing site.
 * PLACEHOLDER: customer names, stats and quotes are illustrative and should be
 * replaced with approved case-study content before launch.
 */

export const TRUST_LOGOS = [
  "NORTHWIND",
  "Latimer & Co",
  "OAKLINE",
  "Verity Labs",
  "HELIOSTAT",
  "Bramble",
];

export const USE_CASES = [
  {
    title: "Smart home & routines",
    body: "Lights, thermostat, locks and cameras respond to plain language — and to routines Jarvis builds from how you actually live.",
    bullets: [
      "One phrase runs a whole scene",
      "Routines adapt to your schedule",
      "Works while you're away",
    ],
    featured: true,
  },
  {
    title: "Inbox & calendar",
    body: "Triage mail, draft replies in your voice, and hold your calendar together without the constant back-and-forth.",
  },
  {
    title: "Multi-step personal automations",
    body: "Give Jarvis a goal. It plans the steps, runs them, and checks in only when it needs a decision from you.",
  },
  {
    title: "Daily briefings",
    body: "A short spoken or written brief each morning: what changed overnight, what needs you today.",
  },
  {
    title: "Research & writing help",
    body: "Reads documents and your screen, gathers sources, and drafts with the context of everything you've discussed.",
  },
];

export const OTHER_USES = [
  "File organisation",
  "Travel planning",
  "Shopping & returns",
  "Health tracking",
  "Bill reminders",
  "Study plans",
];

export const INTEGRATION_CATEGORIES = [
  "Calendar",
  "Email",
  "Smart Home",
  "Notes",
  "Messaging",
  "Music",
  "Maps",
  "Reminders",
];

export const PRICING_TIERS = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    blurb: "Try voice and text control on one device.",
    features: ["1 device", "50 tasks / month", "Text & voice chat", "Community support"],
    cta: "Get started",
  },
  {
    name: "Pro",
    price: "$20",
    cadence: "per month",
    blurb: "Full autonomy on desktop, mobile and web.",
    features: [
      "Unlimited devices",
      "Unlimited tasks",
      "Autonomous multi-step execution",
      "Persistent memory",
      "Coding companion mode",
      "Priority support",
    ],
    cta: "Try Jarvis",
    highlighted: true,
  },
  {
    name: "Family",
    price: "$35",
    cadence: "per month",
    blurb: "Up to 5 people, shared home & routines.",
    features: [
      "5 member seats",
      "Shared smart-home control",
      "Per-member private memory",
      "Parental controls",
      "Pooled usage",
    ],
    cta: "Start family plan",
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual",
    blurb: "Controls, compliance and support at scale.",
    features: [
      "SSO / SCIM",
      "Admin console",
      "Audit logs",
      "Local & on-prem processing",
      "Dedicated support",
    ],
    cta: "Contact sales",
  },
];

export const COMPARISON_ROWS: { label: string; values: [string, string, string, string] }[] = [
  { label: "Devices", values: ["1", "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Monthly tasks", values: ["50", "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Persistent memory", values: ["7 days", "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Autonomous execution", values: ["—", "Yes", "Yes", "Yes"] },
  { label: "Smart home control", values: ["Basic", "Full", "Full + shared", "Full + shared"] },
  { label: "Coding companion", values: ["—", "Yes", "Yes", "Yes"] },
  { label: "Offline / local mode", values: ["—", "Yes", "Yes", "Yes"] },
  { label: "SSO & audit logs", values: ["—", "—", "—", "Yes"] },
  { label: "Support", values: ["Community", "Priority", "Priority", "Dedicated"] },
];

export const PRICING_FAQ = [
  {
    q: "Can I use Jarvis offline?",
    a: "Yes. Pro and above can run a local model for on-device tasks; anything that needs the cloud is queued until you're back online, and everything in transit is end-to-end encrypted.",
  },
  {
    q: "What counts as a task?",
    a: "A task is one goal you hand to Jarvis, however many steps it takes. A ten-step trip booking is one task, not ten.",
  },
  {
    q: "Can I switch plans later?",
    a: "Any time. Upgrades apply immediately and are prorated; downgrades take effect at the end of the billing period.",
  },
  {
    q: "Does Jarvis train on my data?",
    a: "No. Your conversations, files and screen context are never used to train shared models. Enterprise plans can pin all processing to your own region or hardware.",
  },
  {
    q: "Is there a student or non-profit discount?",
    a: "Yes — 50% off Pro with a verified .edu address or registered non-profit documentation.",
  },
];

export const CUSTOMERS = [
  {
    slug: "northwind-studio",
    name: "Northwind Studio",
    person: "Ada Cheung",
    role: "Operations Lead",
    quote:
      "Jarvis runs the parts of our week nobody wanted to own — scheduling, follow-ups, the daily brief.",
    stat: "11 hrs",
    statLabel: "saved per person each week",
    industry: "Design studio",
  },
  {
    slug: "latimer-co",
    name: "Latimer & Co",
    person: "Marcus Bell",
    role: "Managing Partner",
    quote:
      "Client email used to eat the morning. Now the triage is done before anyone opens a laptop.",
    stat: "62%",
    statLabel: "less time in the inbox",
    industry: "Professional services",
  },
  {
    slug: "verity-labs",
    name: "Verity Labs",
    person: "Priya Raman",
    role: "Staff Engineer",
    quote:
      "Coding companion mode reads the repo, runs the tests and comes back with a patch worth reviewing.",
    stat: "3.4x",
    statLabel: "faster bug turnaround",
    industry: "Software",
  },
  {
    slug: "heliostat",
    name: "Heliostat",
    person: "Jonah Frey",
    role: "Head of IT",
    quote:
      "SSO, audit logs and regional processing meant security signed off in a single review.",
    stat: "1 week",
    statLabel: "from pilot to company-wide",
    industry: "Energy",
  },
  {
    slug: "the-okafor-family",
    name: "The Okafor family",
    person: "Ify Okafor",
    role: "Family plan",
    quote:
      "Mornings run themselves now — lights, school runs, groceries, all of it handled quietly.",
    stat: "5",
    statLabel: "people on one shared assistant",
    industry: "Home",
  },
  {
    slug: "bramble",
    name: "Bramble",
    person: "Sofia Marin",
    role: "Founder",
    quote:
      "It's the first assistant that still remembers the context of a project three weeks later.",
    stat: "0",
    statLabel: "dropped follow-ups this quarter",
    industry: "Retail",
  },
];

export const BLOG_POSTS = [
  {
    slug: "how-jarvis-plans-multi-step-tasks",
    title: "How Jarvis plans a multi-step task",
    excerpt:
      "A look inside the planner: how a single goal becomes an ordered set of reversible steps.",
    date: "2026-08-28",
    category: "Engineering",
    readTime: "8 min read",
  },
  {
    slug: "designing-memory-you-can-audit",
    title: "Designing a memory you can audit",
    excerpt:
      "Persistent memory only works when you can see it, edit it and delete it. Here's how ours is built.",
    date: "2026-08-14",
    category: "Product",
    readTime: "6 min read",
  },
  {
    slug: "local-first-voice",
    title: "Local-first voice, without the latency tax",
    excerpt: "Running wake-word and transcription on-device while keeping the answers sharp.",
    date: "2026-07-30",
    category: "Engineering",
    readTime: "9 min read",
  },
  {
    slug: "jarvis-for-families",
    title: "What we learned putting Jarvis in 200 homes",
    excerpt: "Shared routines are a social problem before they are a technical one.",
    date: "2026-07-11",
    category: "Research",
    readTime: "7 min read",
  },
  {
    slug: "skills-marketplace",
    title: "Opening the skills marketplace",
    excerpt: "Anyone can publish a skill. Here's the review process and the sandbox behind it.",
    date: "2026-06-26",
    category: "Product",
    readTime: "5 min read",
  },
  {
    slug: "screen-awareness-privacy",
    title: "Screen awareness, on your terms",
    excerpt: "Multi-modal context is powerful. It should also be obvious when it is switched on.",
    date: "2026-06-05",
    category: "Security",
    readTime: "6 min read",
  },
];

export const CHANGELOG = [
  {
    version: "2.6.0",
    date: "2026-09-01",
    entries: [
      { tag: "New" as const, text: "Background tasks continue after the desktop app is closed." },
      { tag: "New" as const, text: "Skill marketplace search filters by permission scope." },
      { tag: "Improved" as const, text: "Voice wake-word is 40% faster on Apple silicon." },
      { tag: "Fixed" as const, text: "Calendar conflicts across time zones no longer double-book." },
    ],
  },
  {
    version: "2.5.2",
    date: "2026-08-19",
    entries: [
      { tag: "Improved" as const, text: "Memory editor now supports bulk delete." },
      { tag: "Fixed" as const, text: "Linux AppImage tray icon rendering on Wayland." },
    ],
  },
  {
    version: "2.5.0",
    date: "2026-08-04",
    entries: [
      { tag: "New" as const, text: "Coding companion can run test suites in an isolated terminal." },
      { tag: "New" as const, text: "Android widget for quick capture." },
      { tag: "Improved" as const, text: "Smart-home device discovery is now incremental." },
    ],
  },
  {
    version: "2.4.1",
    date: "2026-07-16",
    entries: [
      { tag: "Fixed" as const, text: "Rare crash when resuming a task after sleep." },
      { tag: "Improved" as const, text: "Offline queue retries with backoff." },
    ],
  },
];

export const DOWNLOADS = [
  {
    id: "windows",
    label: "Windows",
    file: "/downloads/jarvis-setup.exe",
    ext: ".exe",
    size: "128 MB",
    version: "2.6.0",
    released: "2026-09-01",
    sha: "9f2c41ab7d6e05c3b18a4f77e2d90c5b6a3417ff0e8d2c91b74a5e6039cd1284",
    requirements: ["Windows 10 (build 19045) or newer", "8 GB RAM", "2 GB free disk space"],
  },
  {
    id: "macos",
    label: "macOS",
    file: "/downloads/jarvis.dmg",
    ext: ".dmg",
    size: "142 MB",
    version: "2.6.0",
    released: "2026-09-01",
    sha: "3ac9e5710b2d84f6c07e19ab5d3f2c8460719ea2dc4b8f0516723ad9ce084bb1",
    requirements: ["macOS 13 Ventura or newer", "Apple silicon or Intel", "2 GB free disk space"],
  },
  {
    id: "linux",
    label: "Linux",
    file: "/downloads/jarvis.AppImage",
    ext: ".AppImage",
    size: "136 MB",
    version: "2.6.0",
    released: "2026-09-01",
    sha: "c17f04d9be3a25680fd1e7c4b09a3f5216de8740aa9c3b21f5e6087d4c93ab6e",
    requirements: ["glibc 2.31+", "X11 or Wayland", "FUSE 2 for AppImage"],
  },
  {
    id: "android",
    label: "Android",
    file: "/downloads/jarvis.apk",
    ext: ".apk",
    size: "74 MB",
    version: "2.6.0",
    released: "2026-09-01",
    sha: "5b8e21c07af49d3610b2e5fc8d47a09361ce7f2b40a8d95e13c6027bfa4d8e70",
    requirements: ["Android 11 or newer", "Allow install from unknown sources"],
  },
];
