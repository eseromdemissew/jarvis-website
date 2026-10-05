export type FeatureBlock = { title: string; body: string };

export type ProductPage = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  features: FeatureBlock[];
  spec: { label: string; value: string }[];
};

export const PRODUCT_PAGES: ProductPage[] = [
  {
    slug: "desktop",
    eyebrow: "Jarvis Desktop",
    title: "Full command of your computer",
    intro:
      "The desktop app is where Jarvis has the most reach: it opens apps, moves files, drives workflows and watches your screen when you ask it to.",
    features: [
      { title: "Opens apps and files", body: "Ask for a project and the right windows, folders and documents appear, arranged how you left them." },
      { title: "Screen awareness", body: "Share the screen for a moment and Jarvis reads what you're looking at — with an always-visible indicator when it's on." },
      { title: "Coding companion", body: "Reads the repo, writes and debugs code, and runs tests in an isolated terminal." },
      { title: "Background execution", body: "Long tasks keep running when the window is closed and resume after sleep." },
      { title: "Local processing", body: "Wake word, transcription and small tasks run on-device; nothing leaves the machine unless it must." },
      { title: "Workflow automation", body: "Record a sequence once and Jarvis rebuilds it as a repeatable, editable routine." },
    ],
    spec: [
      { label: "Available", value: "Windows" },
      { label: "Also available", value: "Linux installer, Android APK" },
      { label: "Memory", value: "Persistent, editable" },
    ],
  },
  {
    slug: "mobile",
    eyebrow: "Jarvis Mobile",
    title: "Jarvis on Android",
    intro:
      "Install Jarvis on Android for access away from your desktop. The APK is available directly from the download page.",
    features: [
      { title: "Continuous context", body: "Every device shares one memory and one task queue." },
      { title: "Hands-free voice", body: "Wake word, on-device transcription and spoken briefings while you drive or walk." },
      { title: "Home control on the go", body: "Lights, locks, thermostat and cameras from the lock screen." },
      { title: "Quick capture widget", body: "One tap to hand Jarvis a thought, a photo or a document." },
      { title: "Daily briefings", body: "A short brief each morning and a wrap-up each evening." },
      { title: "Offline queue", body: "Tasks captured without signal run as soon as you reconnect." },
    ],
    spec: [
      { label: "Platform", value: "Android" },
      { label: "Voice", value: "On-device wake word" },
      { label: "Sync", value: "End-to-end encrypted" },
    ],
  },
  {
    slug: "cli",
    eyebrow: "Mission Control",
    title: "Command your computer from one terminal",
    intro:
      "Run PowerShell or Python from an interactive terminal with command history, quick operations and visible exit-code feedback.",
    features: [
      { title: "PowerShell and Python", body: "Switch between supported shells without leaving Mission Control." },
      { title: "Command history", body: "Review previous commands, output and status in the same session." },
      { title: "Quick operations", body: "Run common diagnostics such as process lists, network state and disk checks." },
      { title: "Risk-aware execution", body: "Actions use Jarvis risk tiers and approval rules before execution." },
      { title: "Visible results", body: "Read terminal output and exit codes directly in the interface." },
      { title: "Local environment", body: "Commands execute through the configured local environment." },
    ],
    spec: [
      { label: "Shells", value: "PowerShell and Python" },
      { label: "Safety", value: "T0–T3 risk tiers" },
      { label: "Output", value: "Live terminal output" },
    ],
  },
  {
    slug: "api",
    eyebrow: "Jarvis API",
    title: "Inspect every action",
    intro:
      "Jarvis records tool activity, completion state and risk classification so autonomous work remains inspectable.",
    features: [
      { title: "Execution trail", body: "See which tool ran, when it ran and whether it completed." },
      { title: "Risk labels", body: "Every audited action carries its T0, T1, T2 or T3 classification." },
      { title: "Hash-chain integrity", body: "SHA-256 hash chaining helps reveal changes to recorded activity." },
      { title: "Tool visibility", body: "Inspect system checks, voice actions, memory activity and model operations." },
      { title: "Readable timeline", body: "Review recent activity in a compact chronological feed." },
      { title: "Local inspection", body: "Operational history is visible directly from the desktop application." },
    ],
    spec: [
      { label: "Integrity", value: "SHA-256 hash chain" },
      { label: "Risk model", value: "T0–T3" },
      { label: "Access", value: "Desktop audit view" },
    ],
  },
];

export type SolutionPage = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  points: FeatureBlock[];
};

export const SOLUTION_PAGES: SolutionPage[] = [
  {
    slug: "individuals",
    eyebrow: "For Individuals",
    title: "Get your evenings back",
    intro:
      "One assistant for the admin that fills the gaps in your day — mail, calendar, home, errands and research.",
    points: [
      { title: "A brief, not a backlog", body: "Wake up to what actually changed and what needs you today." },
      { title: "Inbox that stays at zero", body: "Triage, drafts in your voice, and follow-ups that chase themselves." },
      { title: "Home that anticipates", body: "Routines built from how you actually live, not a rules editor." },
      { title: "Memory that lasts", body: "Preferences and past decisions carried across every conversation." },
    ],
  },
  {
    slug: "families",
    eyebrow: "For Families",
    title: "One household, one assistant",
    intro:
      "Up to five people share the home, the calendar and the shopping list — while each keeps a private memory.",
    points: [
      { title: "Shared routines", body: "School runs, dinners, chores and travel coordinated in one place." },
      { title: "Private by member", body: "Everyone's conversations and memory stay their own." },
      { title: "Parental controls", body: "Approve skills, cap spending and restrict device control per member." },
      { title: "Pooled usage", body: "One bill, one plan, no per-person limits to police." },
    ],
  },
  {
    slug: "teams",
    eyebrow: "For Teams",
    title: "Delegate the work nobody owns",
    intro:
      "Scheduling, follow-ups, reporting and research handled consistently across the team, with the controls IT expects.",
    points: [
      { title: "Shared skills", body: "Publish an internal skill once and every teammate can use it." },
      { title: "Consistent output", body: "Team-level instructions keep tone, format and process identical." },
      { title: "Admin console", body: "Seats, permissions, spend and usage in one view." },
      { title: "Audit logs", body: "Every action Jarvis takes is recorded and exportable." },
    ],
  },
];
