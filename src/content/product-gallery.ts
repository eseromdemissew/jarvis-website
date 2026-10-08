/** Screenshots are served from public/screenshots/. Replace a file there (same name) to update it site-wide. */
export type ProductScreenshot = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

export const PRODUCT_SCREENSHOTS: ProductScreenshot[] = [
  {
    title: "Voice Core",
    description:
      "The audio-reactive command center with live status telemetry, voice controls and the central J.A.R.V.I.S interface.",
    image: "/screenshots/01_voice_core.png",
    alt: "Jarvis Voice Core showing the audio-reactive command interface and operational status",
  },
  {
    title: "Chat Terminal",
    description:
      "A focused conversational workspace for spoken transcripts, typed requests and copyable responses.",
    image: "/screenshots/02b_chat_terminal_conversation.png",
    alt: "Jarvis Chat Terminal showing a conversation between the user and Jarvis",
  },
  {
    title: "Control Center",
    description:
      "Live CPU, memory, storage and battery telemetry beside AI routing and autonomy safeguards.",
    image: "/screenshots/03_control_center.png",
    alt: "Jarvis Control Center showing computer telemetry, AI routing and risk tiers",
  },
  {
    title: "Mission Control",
    description:
      "An interactive PowerShell and Python command surface with quick actions, history and exit-code feedback.",
    image: "/screenshots/04_mission_control_terminal.png",
    alt: "Jarvis Mission Control showing the interactive command terminal",
  },
  {
    title: "Execution Audit Logs",
    description:
      "A readable trail of tool activity, completion state and the safety tier applied to every action.",
    image: "/screenshots/04b_mission_audit_logs.png",
    alt: "Jarvis execution audit log listing completed tools and their safety tiers",
  },
  {
    title: "Workflow Builder",
    description:
      "Trigger-and-action automation for repeatable routines such as briefings and battery safeguards.",
    image: "/screenshots/05_workflows.png",
    alt: "Jarvis Workflow Builder with morning briefing and battery guard routines",
  },
  {
    title: "Universal Recall",
    description:
      "One search field across memories, conversations, clipboard history and local documents.",
    image: "/screenshots/06_universal_recall.png",
    alt: "Jarvis Universal Recall search interface",
  },
  {
    title: "Settings & Environment",
    description:
      "A single place for identity, AI routing, local model fallback, hardware and startup preferences.",
    image: "/screenshots/09_settings.png",
    alt: "Jarvis Settings showing identity, AI engine and hardware options",
  },
];
