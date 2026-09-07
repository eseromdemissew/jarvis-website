/**
 * Documentation, community and status content.
 * PLACEHOLDER: uptime figures and community counts are illustrative.
 */

export type DocSection = {
  heading: string;
  body: string;
  bullets?: string[];
  code?: { language: string; content: string };
};

export type DocArticle = {
  slug: string;
  title: string;
  summary: string;
  group: string;
  readTime: string;
  sections: DocSection[];
};

export const DOC_GROUPS = ["Get started", "Core concepts", "Guides", "Reference"];

export const DOCS: DocArticle[] = [
  {
    slug: "quickstart",
    title: "Quickstart",
    summary: "Install Jarvis, sign in and hand over your first task in about five minutes.",
    group: "Get started",
    readTime: "5 min",
    sections: [
      {
        heading: "1. Install the app",
        body: "Download the build for your platform, open it and sign in with the email you used to create your account. Desktop and mobile stay in sync automatically.",
        bullets: [
          "Windows: run the installer and allow the tray helper",
          "macOS: drag Jarvis to Applications, then grant microphone access",
          "Linux: mark the AppImage executable and run it",
          "Android: install the APK or use the Play listing",
        ],
      },
      {
        heading: "2. Connect a first tool",
        body: "Open Settings → Connections and link your calendar or email. Every connection lists exactly which permissions it uses and can be revoked in one click.",
      },
      {
        heading: "3. Give Jarvis a goal",
        body: "Say or type something like \"clear my inbox and draft replies to anything from a client\". Jarvis proposes a plan, runs it, and stops for a decision only when it needs one.",
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation & updates",
    summary: "Platform requirements, silent installs and how automatic updates work.",
    group: "Get started",
    readTime: "4 min",
    sections: [
      {
        heading: "Requirements",
        body: "Jarvis needs 8 GB of RAM for cloud mode and 16 GB to run the local model comfortably. Around 2 GB of disk space is used after install.",
      },
      {
        heading: "Automatic updates",
        body: "Stable builds check for updates on launch and install them in the background. You can pin a version or move to the beta channel in Settings → Updates.",
      },
      {
        heading: "Managed deployment",
        body: "Enterprise customers can push a silent install with a configuration profile that pre-sets the sign-in domain, update channel and allowed connections.",
      },
    ],
  },
  {
    slug: "memory",
    title: "How memory works",
    summary: "What Jarvis remembers, where it is stored and how to edit or delete it.",
    group: "Core concepts",
    readTime: "6 min",
    sections: [
      {
        heading: "Three kinds of memory",
        body: "Jarvis separates what it knows into facts you told it, preferences it inferred, and task history.",
        bullets: [
          "Facts: names, addresses, recurring details",
          "Preferences: tone, working hours, favourite services",
          "History: what ran, when, and what the result was",
        ],
      },
      {
        heading: "Editing and deleting",
        body: "Everything is visible in the memory editor. Entries can be edited inline, pinned so they are never forgotten, or deleted in bulk. Deletion is immediate and permanent.",
      },
      {
        heading: "Privacy",
        body: "Memory is encrypted at rest and is never used to train shared models. On Pro and above you can keep memory entirely on-device.",
      },
    ],
  },
  {
    slug: "autonomy-and-permissions",
    title: "Autonomy & permissions",
    summary: "Choose how far Jarvis can act on its own, per tool and per task type.",
    group: "Core concepts",
    readTime: "5 min",
    sections: [
      {
        heading: "Three autonomy levels",
        body: "Ask first, act and report, or fully autonomous. The level can differ per connection — cautious with payments, free rein with lights.",
      },
      {
        heading: "Reversible by default",
        body: "Any action Jarvis takes that can be undone is logged with an undo control for 24 hours. Irreversible actions always ask, whatever the level.",
      },
    ],
  },
  {
    slug: "voice-and-wake-word",
    title: "Voice & wake word",
    summary: "Set the wake phrase, pick a voice and run transcription on-device.",
    group: "Guides",
    readTime: "4 min",
    sections: [
      {
        heading: "Wake word",
        body: "The default phrase is \"Hey Jarvis\". You can record a custom phrase; detection runs entirely on-device and no audio leaves the machine until the phrase matches.",
      },
      {
        heading: "Push to talk",
        body: "Prefer no always-on microphone? Bind a hotkey instead and the microphone only opens while it is held.",
      },
    ],
  },
  {
    slug: "smart-home",
    title: "Smart home & routines",
    summary: "Discover devices, build scenes and let routines adapt to your schedule.",
    group: "Guides",
    readTime: "7 min",
    sections: [
      {
        heading: "Discovery",
        body: "Jarvis scans the local network for Matter, HomeKit, Zigbee bridges and Wi-Fi devices, then groups them by room. Discovery is incremental, so new devices appear without a rescan.",
      },
      {
        heading: "Scenes from plain language",
        body: "Describe what you want — \"movie night dims the living room to 20% and locks the front door\" — and Jarvis writes the scene for you to confirm.",
      },
      {
        heading: "Adaptive routines",
        body: "Routines watch for patterns: if you shift your wake-up by an hour for a week, the morning routine follows.",
      },
    ],
  },
  {
    slug: "cli",
    title: "Using the CLI",
    summary: "Run Jarvis from a terminal, script it and pipe results into other tools.",
    group: "Guides",
    readTime: "6 min",
    sections: [
      {
        heading: "Install",
        body: "The CLI ships with the desktop app and can also be installed on its own. Authenticate once with a device code and the session is stored in your system keychain.",
      },
      {
        heading: "Common commands",
        body: "Everything is scriptable and returns structured output with --json.",
        bullets: [
          "jarvis ask \"summarise today's calendar\"",
          "jarvis run <task-id> --watch",
          "jarvis memory list --json",
          "jarvis skills install <name>",
        ],
      },
    ],
  },
  {
    slug: "api",
    title: "API reference",
    summary: "Authenticate, create tasks and stream results over HTTP.",
    group: "Reference",
    readTime: "8 min",
    sections: [
      {
        heading: "Authentication",
        body: "Create a key in Settings → API. Send it as a bearer token on every request. Keys are scoped: read-only, task execution, or full access.",
      },
      {
        heading: "Creating a task",
        body: "POST a goal and optional context to /v1/tasks. The response includes a task id you can poll, or subscribe to over server-sent events for streaming progress.",
      },
      {
        heading: "Rate limits",
        body: "60 requests a minute on Pro and 600 on Enterprise. Limits are returned on every response in the standard rate-limit headers.",
      },
    ],
  },
  {
    slug: "security",
    title: "Security & data handling",
    summary: "Encryption, regional processing, retention and how to request deletion.",
    group: "Reference",
    readTime: "6 min",
    sections: [
      {
        heading: "In transit and at rest",
        body: "All traffic uses TLS 1.3. Stored content is encrypted with per-account keys, and local mode keeps content on the device entirely.",
      },
      {
        heading: "Retention",
        body: "Task logs are kept for 30 days by default and can be shortened to 24 hours or extended for compliance. Deleting your account removes everything within seven days.",
      },
    ],
  },
];

export const BLOG_BODIES: Record<string, string[]> = {
  "how-jarvis-plans-multi-step-tasks": [
    "A goal is not a plan. When you tell Jarvis to \"sort out the trip to Lisbon\", the planner's first job is to turn one sentence into an ordered set of steps that can each succeed or fail on their own.",
    "The planner drafts the steps, marks which are reversible, and estimates what information is still missing. Anything irreversible — a payment, a cancellation, an email to someone outside your organisation — is flagged for confirmation before the run starts.",
    "During execution each step reports back. If a step fails, the planner replans from the current state rather than restarting, which is why a ten-step task rarely needs your attention more than once.",
  ],
  "designing-memory-you-can-audit": [
    "Persistent memory is the difference between an assistant and a chat window. It is also the fastest way to lose someone's trust, so we built the editor before we built the memory.",
    "Every entry records where it came from: something you said, something inferred, or something a task produced. Inferred entries carry a confidence score and are the first to be shown when you open the editor.",
    "Deletion is real deletion. There is no soft-delete tier and no shadow copy used for training.",
  ],
  "local-first-voice": [
    "Wake-word detection has to be instant and it has to be private. Both point to the same answer: run it on the device.",
    "Our detector is a small model that stays resident in memory and never sends audio anywhere until the phrase matches. Transcription then runs locally too on machines that can carry it.",
    "The result is a voice loop that feels immediate, and a microphone that is genuinely idle the rest of the time.",
  ],
  "jarvis-for-families": [
    "Putting an assistant in a shared home surfaces a question no product spec answers: whose preferences win?",
    "We ended up with per-member private memory and a shared household layer. The lights are shared. Your messages are not.",
    "Parental controls came out of the same work — not as a lock, but as a way of scoping which tools each member can hand a goal to.",
  ],
  "skills-marketplace": [
    "A skill is a bundle of actions Jarvis can call, with a declared permission scope. Anyone can publish one.",
    "Every submission runs in a sandbox with no network access beyond the hosts it declares, and the review focuses on whether the requested scope matches what the skill actually does.",
    "Users see that scope before installing, and can revoke it at any time without uninstalling.",
  ],
  "screen-awareness-privacy": [
    "Screen context makes Jarvis dramatically more useful and it should never be ambiguous whether it is on.",
    "When screen awareness is active, a persistent indicator sits in the menu bar and the app window border changes colour. Captures are processed and discarded, never stored.",
    "Applications can be excluded by name, and password fields are masked before any frame leaves the compositor.",
  ],
};

export const COMMUNITY_CHANNELS = [
  {
    title: "Discord",
    body: "Live help, build showcases and early feature previews with the team in the room.",
    action: "Join the server",
    href: "https://discord.com",
    meta: "18,400 members",
  },
  {
    title: "Forum",
    body: "Longer-form questions, routine recipes and answers that stay searchable.",
    action: "Browse the forum",
    href: "https://github.com",
    meta: "6,200 threads",
  },
  {
    title: "GitHub",
    body: "The CLI, SDKs and skill templates are open source. Issues and pull requests welcome.",
    action: "View repositories",
    href: "https://github.com",
    meta: "12 public repos",
  },
  {
    title: "Skill marketplace",
    body: "Publish a skill for others to install, or start from a template and adapt it.",
    action: "Explore skills",
    href: "https://github.com",
    meta: "740 published skills",
  },
];

export const COMMUNITY_EVENTS = [
  { date: "2026-09-18", title: "Office hours: building your first skill", format: "Online" },
  { date: "2026-10-02", title: "Jarvis for families — routines workshop", format: "Online" },
  { date: "2026-10-21", title: "Community meetup", format: "London" },
];

export const STATUS_SERVICES = [
  { name: "Assistant API", state: "Operational" as const, uptime: "99.99%" },
  { name: "Voice & transcription", state: "Operational" as const, uptime: "99.98%" },
  { name: "Task execution", state: "Operational" as const, uptime: "99.97%" },
  { name: "Smart-home bridge", state: "Degraded" as const, uptime: "99.82%" },
  { name: "Web app", state: "Operational" as const, uptime: "100%" },
  { name: "Sync & memory", state: "Operational" as const, uptime: "99.99%" },
];

export const STATUS_INCIDENTS = [
  {
    date: "2026-09-05",
    title: "Elevated latency on smart-home bridge",
    state: "Monitoring",
    body: "A regional provider outage is causing slower device discovery in EU-West. Control commands are unaffected. We are monitoring recovery.",
  },
  {
    date: "2026-08-22",
    title: "Delayed task notifications",
    state: "Resolved",
    body: "Push notifications for completed tasks were delayed by up to nine minutes for two hours. Task execution itself was not affected.",
  },
  {
    date: "2026-07-30",
    title: "Sign-in errors for a subset of accounts",
    state: "Resolved",
    body: "A configuration change caused sign-in failures for roughly 3% of accounts for 41 minutes. The change was rolled back.",
  },
];
