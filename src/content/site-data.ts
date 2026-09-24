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

export const PRICING_TIERS: {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}[] = [
  {
    name: "Personal",
    price: "$0",
    cadence: "free forever",
    blurb: "Every feature, on your own computer.",
    features: ["Voice & text control", "Unlimited tasks", "Persistent memory", "Desktop automation"],
    cta: "Download free",
  },
  {
    name: "Pro",
    price: "$0",
    cadence: "free forever",
    blurb: "All premium features — unlocked for everyone.",
    features: [
      "Autonomous multi-step execution",
      "Coding companion mode",
      "Risk tiers & biometric gate",
      "Hash-chained audit log",
      "Direct Autonomous Mode",
      "All 89 capabilities",
    ],
    cta: "Download free",
    highlighted: true,
  },
  {
    name: "Family",
    price: "$0",
    cadence: "free forever",
    blurb: "Install on every device in your home.",
    features: ["Windows, Linux & Android", "Smart-home control", "Private local memory", "No seat limits"],
    cta: "Download free",
  },
  {
    name: "Teams",
    price: "$0",
    cadence: "free forever",
    blurb: "Self-host for your team at no cost.",
    features: ["Local processing", "Audit logs", "WebSocket API", "Community support"],
    cta: "Contact us",
  },
];

export const COMPARISON_ROWS: { label: string; values: [string, string, string, string] }[] = [
  { label: "Price", values: ["$0", "$0", "$0", "$0"] },
  { label: "Devices", values: ["Unlimited", "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Tasks", values: ["Unlimited", "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Persistent memory", values: ["Yes", "Yes", "Yes", "Yes"] },
  { label: "Autonomous execution", values: ["Yes", "Yes", "Yes", "Yes"] },
  { label: "Coding companion", values: ["Yes", "Yes", "Yes", "Yes"] },
  { label: "Offline / local mode", values: ["Yes", "Yes", "Yes", "Yes"] },
  { label: "Audit logs", values: ["Yes", "Yes", "Yes", "Yes"] },
];

export const PRICING_FAQ = [
  { q: "Is Jarvis really free?", a: "Yes. Every feature, including everything that used to be premium, is free for everyone at $0. No card, no trial, no limits." },
  { q: "Do I need an AI API key?", a: "No. Jarvis runs in Direct Autonomous Mode without a key. Add your own key in Settings (Ctrl+K) for richer conversational answers." },
  { q: "Can I use Jarvis offline?", a: "Yes. Local automation, memory and system control work without internet; cloud-only features resume when you reconnect." },
  { q: "Does Jarvis train on my data?", a: "No. Memory and logs are stored locally on your device in %LOCALAPPDATA%\\JARVIS (Windows) or your home folder (Linux)." },
  { q: "How is Jarvis funded?", a: "Jarvis is an independent project by Eserom Demissew. The website may show ads to cover hosting costs." },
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

/**
 * Installer files live in /public/downloads/ — place your real files with these exact names:
 *   public/downloads/JARVIS-Setup.exe   (Windows)
 *   public/downloads/install.sh         (Linux)
 *   public/downloads/JARVIS.apk         (Android)
 * Update `size` after uploading.
 */
export const DOWNLOADS: {
  id: string;
  label: string;
  file: string;
  ext: string;
  size: string;
  version: string;
  requirements: string[];
  comingSoon?: boolean;
}[] = [
  {
    id: "windows",
    label: "Windows",
    file: "/downloads/JARVIS-Setup.exe",
    ext: ".exe",
    size: "Installer",
    version: "1.0",
    requirements: ["Windows 10 or 11 (64-bit)", "8 GB RAM recommended", "Microphone for voice control", "Installs to %LOCALAPPDATA%\\JARVIS"],
  },
  {
    id: "linux",
    label: "Linux",
    file: "/downloads/install.sh",
    ext: ".sh",
    size: "Install script",
    version: "1.0",
    requirements: ["Ubuntu, Debian, Fedora or Arch", "Python 3.10+", "Run: chmod +x install.sh && ./install.sh", "Optional systemd service"],
  },
  {
    id: "android",
    label: "Android",
    file: "/downloads/JARVIS.apk",
    ext: ".apk",
    size: "APK",
    version: "1.0",
    requirements: ["Android 8.0 or newer", "Allow install from unknown sources"],
  },
  {
    id: "macos",
    label: "macOS",
    file: "",
    ext: ".dmg",
    size: "",
    version: "—",
    requirements: ["Native macOS build in development", "Follow the changelog for release news"],
    comingSoon: true,
  },
];
