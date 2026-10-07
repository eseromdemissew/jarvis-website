/**
 * Central copy/data for the Jarvis marketing site.
 * PLACEHOLDER: customer names, stats and quotes are illustrative and should be
 * replaced with approved case-study content before launch.
 */

export const USE_CASES = [
  { title: "Control Center", body: "See CPU usage, RAM, free disk space and battery status alongside the active AI router and risk controls.", bullets: ["Refresh live computer telemetry", "Check cloud and local model routing", "Run quick operations or use Emergency Stop"], featured: true },
  { title: "Chat Terminal", body: "Send typed requests, review timestamped answers and copy responses from a focused conversation." },
  { title: "Mission Control", body: "Switch between PowerShell and Python, review command history and read output with exit-code feedback." },
  { title: "Workflow Builder", body: "Build trigger-and-action routines such as Morning Productivity Briefing and Critical Battery Guard." },
  { title: "Execution Audit Logs", body: "Inspect tool activity, completion status and T0–T3 risk labels in a readable action trail." },
];
export const OTHER_USES = ["Voice controls", "Recall search", "AI routing", "Camera settings", "Startup preferences", "Quick operations"];
export const INTEGRATION_CATEGORIES = ["Voice", "Chat", "Telemetry", "Terminal", "Audit", "Workflows", "Recall", "Settings"];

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
      "All included capabilities",
    ],
    cta: "Download free",
    highlighted: true,
  },
  {
    name: "Family",
    price: "$0",
    cadence: "free forever",
    blurb: "Install on every device in your home.",
    features: ["Windows, Linux & Android", "Workflow Builder", "Private local memory", "No seat limits"],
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
  { q: "Is Jarvis really free?", a: "Yes. Every feature, including everything that used to be premium, is free for everyone at $0. No card or paid feature tier. Cloud AI providers may have their own costs and usage limits." },
  { q: "Do I need an AI API key?", a: "The browser demo uses managed AI. In the installed app, configure Gemini credentials or a local Ollama model in Settings & Environment. Local capabilities depend on your configuration." },
  { q: "Can I use Jarvis offline?", a: "A configured local Ollama model can provide a fallback when cloud AI is unavailable. Cloud AI requires internet access; local capability depends on your installed model and tools." },
  { q: "Does Jarvis train on my data?", a: "Local recall and audit history are managed by the installed app. Requests sent to cloud AI are subject to that provider’s data policy. Do not submit secrets to the browser demo." },
  { q: "How is Jarvis funded?", a: "Jarvis is an independent project by Eserom Demissew. The website may show ads to cover hosting costs." },
];

/** Example workflows, not customer endorsements. Preserve established links. */
export const CUSTOMERS = [
  { slug: "northwind-studio", name: "Monitor your computer", quote: "Review system telemetry and active AI routing before starting work.", industry: "Control Center", screenshot: 2 },
  { slug: "latimer-co", name: "Talk through a task", quote: "Keep typed requests and copyable answers in one conversation.", industry: "Chat Terminal", screenshot: 1 },
  { slug: "verity-labs", name: "Inspect local commands", quote: "Run PowerShell or Python and review the resulting output and exit code.", industry: "Mission Control", screenshot: 3 },
  { slug: "heliostat", name: "Review executed actions", quote: "Read the tool history, completion state and assigned risk tier.", industry: "Execution Audit Logs", screenshot: 4 },
  { slug: "the-okafor-family", name: "Create a repeatable routine", quote: "Use trigger-and-action workflows for briefings and battery safeguards.", industry: "Workflow Builder", screenshot: 5 },
  { slug: "bramble", name: "Find saved context", quote: "Search memories, conversations, clipboard history and documents.", industry: "Universal Recall", screenshot: 6 },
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
    title: "Searching context with Universal Recall",
    excerpt:
      "Find saved context through the desktop recall workspace.",
    date: "2026-08-14",
    category: "Product",
    readTime: "6 min read",
  },
  {
    slug: "local-first-voice",
    title: "Voice Core and Chat Terminal",
    excerpt: "Two input surfaces for spoken interaction and typed conversations.",
    date: "2026-07-30",
    category: "Engineering",
    readTime: "9 min read",
  },
  {
    slug: "jarvis-for-families",
    title: "Building a morning workflow",
    excerpt: "A practical look at triggers and actions in Workflow Builder.",
    date: "2026-07-11",
    category: "Research",
    readTime: "7 min read",
  },
  {
    slug: "skills-marketplace",
    title: "Understanding the Control Center",
    excerpt: "CPU, memory, storage, power, AI routing and risk controls in one view.",
    date: "2026-06-26",
    category: "Product",
    readTime: "5 min read",
  },
  {
    slug: "screen-awareness-privacy",
    title: "Risk controls and execution history",
    excerpt: "Review T0–T3 risk tiers and inspect the execution audit trail.",
    date: "2026-06-05",
    category: "Security",
    readTime: "6 min read",
  },
];

/** No release history is published until verified by the developer. */
export const CHANGELOG: { version: string; date: string; entries: { tag: "New" | "Improved" | "Fixed"; text: string }[] }[] = [];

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
    version: "",
    requirements: ["Windows 10 or 11 (64-bit)", "8 GB RAM recommended", "Microphone for voice control", "Installs to %LOCALAPPDATA%\\JARVIS"],
  },
  {
    id: "linux",
    label: "Linux",
    file: "/downloads/install.sh",
    ext: ".sh",
    size: "Install script",
    version: "",
    requirements: ["Ubuntu, Debian, Fedora or Arch", "Python 3.10+", "Run: chmod +x install.sh && ./install.sh", "Optional systemd service"],
  },
  {
    id: "android",
    label: "Android",
    file: "/downloads/JARVIS.apk",
    ext: ".apk",
    size: "APK",
    version: "",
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
