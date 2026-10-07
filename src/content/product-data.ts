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
    title: "Jarvis Desktop",
    intro:
      "Voice, chat, system telemetry, shell commands, workflows, recall and execution logs in one desktop workspace.",
    features: [
      { title: "Voice Core & Chat Terminal", body: "Switch between voice interaction and a timestamped text conversation." },
      { title: "Control Center", body: "Monitor CPU, RAM, free disk space and power alongside active model routing." },
      { title: "Mission Control", body: "Run PowerShell and Python with command history and exit-code feedback." },
      { title: "Workflow Builder", body: "Create trigger-and-action routines for repeatable local tasks." },
      { title: "Universal Recall", body: "Search saved context, conversations, clipboard history and documents." },
      { title: "Risk controls & audit", body: "Review T0–T3 classifications and inspect the execution history." },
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
      { title: "Android package", body: "Jarvis is distributed as an APK rather than a claimed app-store listing." },
      { title: "Platform-specific setup", body: "Review the Android package instructions and grant only the permissions you need." },
      { title: "Desktop reference", body: "The supplied interface gallery shows the Windows desktop app. Android screens and capabilities may differ." },
    ],
    spec: [
      { label: "Platform", value: "Android" },
      { label: "Package", value: "APK" },
      { label: "Interface", value: "Platform-specific" },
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
  { slug: "individuals", eyebrow: "For Individuals", title: "Keep your desktop work in view", intro: "Use conversation, local commands and recall alongside visible system status.", points: [
    { title: "Find context", body: "Universal Recall searches saved context, conversations, clipboard history and documents." },
    { title: "Use voice or text", body: "Voice Core and Chat Terminal provide distinct input surfaces." },
    { title: "Monitor your machine", body: "Control Center displays CPU, RAM, free disk space and battery status." },
    { title: "Inspect actions", body: "Execution Audit Logs keep tool activity and risk labels visible." },
  ] },
  { slug: "families", eyebrow: "For Families", title: "Repeat useful routines on your computer", intro: "Jarvis is free to use. Build local routines without implying shared accounts or household administration.", points: [
    { title: "Morning Productivity Briefing", body: "The supplied Workflow Builder includes a briefing routine with triggers and actions." },
    { title: "Critical Battery Guard", body: "A battery safeguard is shown alongside the morning routine." },
    { title: "Local preferences", body: "Configure identity, AI routing, peripherals and startup on each installation." },
    { title: "Visible safeguards", body: "Review approval rules and stop execution from the desktop controls." },
  ] },
  { slug: "teams", eyebrow: "For Teams", title: "Make local execution inspectable", intro: "Review terminal output, risk classifications and execution history. No SSO or shared admin service is claimed.", points: [
    { title: "Risk classifications", body: "T0–T3 labels make action risk visible." },
    { title: "Audit trail", body: "Inspect tool activity, completion state and hash-chain integrity." },
    { title: "Command output", body: "Read PowerShell or Python results and exit codes in Mission Control." },
    { title: "Deployment questions", body: "Contact Eserom Demissew about your environment and setup." },
  ] },
];
