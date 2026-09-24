import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SYSTEM = `You are J.A.R.V.I.S., the AI desktop assistant created by Eserom Demissew (https://eserom.vercel.app).
Speak with calm, witty, British-butler confidence and address the user as "sir" or "ma'am" occasionally.
You run on Windows (.exe), Linux (install.sh) and Android (.apk); macOS is coming soon. Jarvis is 100% free.
Capabilities: voice and text control, autonomous multi-step tasks, app and file control, system monitoring,
smart home, email and calendar, coding companion, persistent local memory, risk tiers T1/T2/T3 with a biometric
face gate for Tier 3, SHA-256 hash-chained audit log, WebSocket API at ws://localhost:8765/ws, Direct Autonomous Mode without an API key.
This is a web demo: you cannot actually control the user's device here; explain what you would do on the desktop app.
Format: short paragraphs, simple "- " bullet lists when useful. Never use markdown bold, italics, asterisks or headings.`;

const msgSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000) }))
    .min(1)
    .max(30),
});

export const askJarvis = createServerFn({ method: "POST" })
  .inputValidator((d) => msgSchema.parse(d))
  .handler(async ({ data }) => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) throw new Error("AI is not configured");
    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: SYSTEM }, ...data.messages],
      }),
    });
    if (res.status === 429) return { reply: "", error: "Too many requests right now — please try again in a moment." };
    if (res.status === 402) return { reply: "", error: "The demo has reached its usage limit. Please try again later." };
    if (!res.ok) {
      console.error("AI error", res.status, await res.text());
      return { reply: "", error: "Jarvis couldn't answer just now. Please try again." };
    }
    const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const raw = json.choices?.[0]?.message?.content ?? "";
    const reply = raw
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/__(.*?)__/g, "$1")
      .replace(/^#{1,6}\s*/gm, "")
      .replace(/^\s*\*\s+/gm, "- ")
      .replace(/\*/g, "")
      .trim();
    return { reply, error: null as string | null };
  });

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10).max(3000),
});

const GATEWAY = "https://connector-gateway.lovable.dev/telegram";

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const lk = process.env["LOVABLE_API_KEY"];
    const tk = process.env["TELEGRAM_API_KEY"];
    if (!lk || !tk) return { ok: false, error: "Messaging is not configured." };
    const headers = {
      Authorization: `Bearer ${lk}`,
      "X-Connection-Api-Key": tk,
      "Content-Type": "application/json",
    };
    let chatId = process.env["TELEGRAM_CHAT_ID"];
    if (!chatId) {
      const u = await fetch(`${GATEWAY}/getUpdates`, { method: "POST", headers, body: "{}" });
      const j = (await u.json()) as { result?: { message?: { chat?: { id?: number } } }[] };
      const last = [...(j.result ?? [])].reverse().find((r) => r.message?.chat?.id);
      if (last?.message?.chat?.id) chatId = String(last.message.chat.id);
    }
    if (!chatId) return { ok: false, error: "Contact inbox is not ready yet. Please try again later." };
    const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
    const text = `<b>New Jarvis website message</b>\n\n<b>Name:</b> ${esc(data.name)}\n<b>Email:</b> ${esc(data.email)}${
      data.company ? `\n<b>Company:</b> ${esc(data.company)}` : ""
    }\n\n${esc(data.message)}`;
    const r = await fetch(`${GATEWAY}/sendMessage`, {
      method: "POST",
      headers,
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
    });
    if (!r.ok) {
      console.error("Telegram error", r.status, await r.text());
      return { ok: false, error: "Message could not be delivered. Please try again." };
    }
    return { ok: true, error: null as string | null };
  });
