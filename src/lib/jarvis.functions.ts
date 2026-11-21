import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SYSTEM = `You are J.A.R.V.I.S., the AI desktop assistant created by Eserom Demissew (https://eserom.vercel.app).
Speak with calm, witty, British-butler confidence and address the user as "sir" or "ma'am" occasionally.
Jarvis is a desktop assistant. This website demo is a text-only AI chat preview. It cannot access or control a visitor's computer, run commands, access files, send messages, or perform actions. Never claim that you have performed an action. Explain what the desktop app could do and make clear that actual device actions must be performed in the installed app.
Describe Jarvis and its capabilities accurately; do not invent product details. The current download is a Windows desktop beta installer. Direct users to the Download page for availability information.
Use concise, helpful paragraphs and simple "- " bullet lists when useful. Avoid markdown headings, bold, italics, and asterisks.`;

const messageSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(20)
    .refine((messages) => messages.at(-1)?.role === "user", "The last message must be from the user."),
});

const DEFAULT_GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent";

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
};

export const askJarvis = createServerFn({ method: "POST" })
  .inputValidator((data) => messageSchema.parse(data))
  .handler(async ({ data }) => {
    // These are server-only variables. Never move the API key into browser code.
    const apiKey = process.env["API_KEY"] ?? process.env["GEMINI_API_KEY"];
    const configuredEndpoint = process.env["ENDPOINT__URL"] ?? DEFAULT_GEMINI_ENDPOINT;
    if (!apiKey) {
      return { reply: "", error: "The AI demo is not configured yet. Please try again later." };
    }

    let endpoint: URL;
    try {
      endpoint = new URL(configuredEndpoint);
      if (
        endpoint.protocol !== "https:" ||
        endpoint.hostname !== "generativelanguage.googleapis.com" ||
        !endpoint.pathname.endsWith(":generateContent")
      ) {
        return { reply: "", error: "The AI demo endpoint is configured incorrectly." };
      }
      // Always use the secret API_KEY value, regardless of a key embedded in the endpoint setting.
      endpoint.searchParams.set("key", apiKey);
    } catch {
      return { reply: "", error: "The AI demo endpoint is configured incorrectly." };
    }

    let response: Response;
    try {
      response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(30_000),
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM }] },
          contents: data.messages.map(({ role, content }) => ({
            role: role === "assistant" ? "model" : "user",
            parts: [{ text: content }],
          })),
          generationConfig: { maxOutputTokens: 2048 },
        }),
      });
    } catch (error) {
      const timedOut = error instanceof Error && error.name === "TimeoutError";
      console.error("Gemini request failed", timedOut ? "timeout" : "network error");
      return {
        reply: "",
        error: timedOut
          ? "Jarvis took too long to respond. Please try again."
          : "Jarvis couldn't connect just now. Please try again.",
      };
    }

    let result: GeminiResponse;
    try {
      result = (await response.json()) as GeminiResponse;
    } catch {
      console.error("Gemini returned a non-JSON response", response.status);
      return { reply: "", error: "Jarvis couldn't read the response. Please try again." };
    }

    if (!response.ok) {
      // Do not log the provider response or request URL; either could expose sensitive data.
      console.error("Gemini API returned an error", response.status);
      if (response.status === 429) {
        return { reply: "", error: "The demo is receiving too many requests. Please try again shortly." };
      }
      if (response.status === 401 || response.status === 403) {
        return { reply: "", error: "The AI demo is temporarily unavailable. Please check the server API key." };
      }
      if (response.status === 400 || response.status === 404) {
        return {
          reply: "",
          error: "The Gemini model or request is unavailable. Check ENDPOINT__URL and try again.",
        };
      }
      return { reply: "", error: "Jarvis couldn't answer just now. Please try again." };
    }

    const candidate = result.candidates?.[0];
    const raw = candidate?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();
    if (!raw) {
      console.error("Gemini returned no text", candidate?.finishReason ?? "no candidate");
      return {
        reply: "",
        error: "Jarvis couldn't produce a text response. Please try asking another way.",
      };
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
  .inputValidator((data) => contactSchema.parse(data))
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
