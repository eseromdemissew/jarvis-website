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
      { label: "Platforms", value: "Windows, macOS, Linux" },
      { label: "Offline mode", value: "Yes (Pro and above)" },
      { label: "Memory", value: "Persistent, editable" },
    ],
  },
  {
    slug: "mobile",
    eyebrow: "Jarvis Mobile",
    title: "The same assistant, in your pocket",
    intro:
      "Pick up a conversation from your desktop mid-sentence. Mobile keeps voice, memory and running tasks in sync on Android and iOS.",
    features: [
      { title: "Continuous context", body: "Every device shares one memory and one task queue." },
      { title: "Hands-free voice", body: "Wake word, on-device transcription and spoken briefings while you drive or walk." },
      { title: "Home control on the go", body: "Lights, locks, thermostat and cameras from the lock screen." },
      { title: "Quick capture widget", body: "One tap to hand Jarvis a thought, a photo or a document." },
      { title: "Daily briefings", body: "A short brief each morning and a wrap-up each evening." },
      { title: "Offline queue", body: "Tasks captured without signal run as soon as you reconnect." },
    ],
    spec: [
      { label: "Platforms", value: "Android 11+, iOS 16+" },
      { label: "Voice", value: "On-device wake word" },
      { label: "Sync", value: "End-to-end encrypted" },
    ],
  },
  {
    slug: "cli",
    eyebrow: "Jarvis CLI",
    title: "Jarvis in your terminal",
    intro:
      "Script it, pipe into it, run it in CI. The CLI exposes the same planner and memory as the desktop app with none of the chrome.",
    features: [
      { title: "One-shot and interactive", body: "`jarvis run \"...\"` for a single goal, `jarvis` for a session." },
      { title: "Pipes and JSON", body: "Structured output for scripts, with `--json` on every command." },
      { title: "Repo aware", body: "Reads the working tree, respects .gitignore, proposes patches." },
      { title: "Approvals", body: "Irreversible steps prompt unless you pass an explicit allow-list." },
      { title: "CI friendly", body: "Token auth, no interactive prompts, deterministic exit codes." },
      { title: "Local models", value: "", body: "Point the CLI at a local model for air-gapped work." },
    ],
    spec: [
      { label: "Install", value: "npm i -g @jarvis/cli" },
      { label: "Auth", value: "Device flow or API token" },
      { label: "Output", value: "Text or JSON" },
    ],
  },
  {
    slug: "api",
    eyebrow: "Jarvis API",
    title: "Build on the same engine",
    intro:
      "A REST API for tasks, memory and skills — so your own product can hand Jarvis a goal and read back the plan.",
    features: [
      { title: "Tasks endpoint", body: "Create a goal, stream the plan, approve or cancel steps." },
      { title: "Memory endpoint", body: "Read, write and delete memories scoped to a user." },
      { title: "Skills", body: "Register a private skill and expose it to your own users." },
      { title: "Webhooks", body: "Signed callbacks on step completion, approval requests and failures." },
      { title: "Streaming", body: "Server-sent events for token and step-level updates." },
      { title: "Scoped keys", body: "Per-environment keys with granular permissions and audit logs." },
    ],
    spec: [
      { label: "Base URL", value: "https://api.jarvis.example/v1" },
      { label: "Auth", value: "Bearer API key" },
      { label: "Rate limit", value: "600 req/min (Pro)" },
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
