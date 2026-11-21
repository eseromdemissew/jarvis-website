import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SYSTEM = `You are J.A.R.V.I.S., the AI desktop assistant created by Eserom Demissew (https://eserom.vercel.app).
Speak with calm, witty, British-butler confidence and address the user as "sir" or "ma'am" occasionally.
Jarvis is a desktop assistant. The current website demo is a text-only preview: it cannot access or control the visitor's computer, run commands, access files, send messages, or perform actions. Never claim that you have performed an action. Explain what the installed desktop app could do and ask the user to use the app for real device actions.
When discussing Jarvis, describe its intended desktop capabilities accurately and avoid inventing features. The Windows installer is available from the Download page; other platform availability should be confirmed there.
Format replies as short paragraphs with simple "- " bullet lists when useful. Do not use markdown bold, italics, asterisks, or headings.`;

const msgSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(4000) }))
    .min(1)
    .max(20),
});

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent";

export const askJarvis = createServerFn({ method: "POST" })
  .inputValidator((d) => msgSchema.parse(d))
  .handler(async ({ data }) => {
    const apiKey = process.env["GEMINI_API_KEY"];
    if (!apiKey) {
      return { reply: "", error: "The Jarvis demo is not configured yet. Please try again later." };
    }

    const endpoint = new URL(GEMINI_ENDPOINT);
    endpoint.searchParams.set("key", apiKey);

    let response: Response;
    try {
      response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(30_000),
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM }] },
          contents: data.messages.map((message) => ({
            role: message.role === "assistant" ? "model" : "user",
            parts: [{ text: message.content }],
          })),
          generationConfig: { maxOutputTokens: 2048 },
        }),
      });
    } catch (error) {
      console.error("Gemini request failed", error instanceof Error ? error.message : "Unknown error");
      return {
        reply: "",
        error:
          error instanceof DOMException && error.name === "TimeoutError"
            ? "Jarvis took too long to respond. Please try again."
            : "Jarvis couldn't connect just now. Please try again.",
      };
    }

    if (!response.ok) {
      // Do not log the request URL or API key. Keep provider details out of the public response.
      console.error("Gemini API returned an error", response.status);
      if (response.status === 429) {
        return { reply: "", error: "The demo is receiving too many requests. Please try again shortly." };
      }
      if (response.status === 401 || response.status === 403) {
        return { reply: "", error: "The Jarvis demo is temporarily unavailable. Please try again later." };
      }
      return { reply: "", error: "Jarvis couldn't answer just now. Please try again." };
    }

    const result = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const raw = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();
    if (!raw) {
      return { reply: "", error: "Jarvis didn't return a response. Please try asking another way." };
    }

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
