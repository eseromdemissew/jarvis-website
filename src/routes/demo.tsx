import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "motion/react";
import { ArrowUp, Loader2, RotateCcw } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { askJarvis } from "@/lib/jarvis.functions";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Live demo — Talk to Jarvis in your browser" },
      {
        name: "description",
        content:
          "Chat with the Jarvis AI preview in your browser. Ask questions, plan a task, or get coding help. The browser demo cannot control your computer.",
      },
      { property: "og:title", content: "Live Jarvis demo" },
      { property: "og:description", content: "Talk to the Jarvis AI preview in your browser." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DemoPage,
});

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What can Jarvis do on a Windows computer?",
  "Help me plan a morning routine",
  "How should I review a command before running it?",
  "Write a Python script to rename files",
];

function Answer({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-3 text-sm/6">
      {blocks.map((b, i) => {
        const lines = b.split("\n").filter(Boolean);
        if (lines.length && lines.every((l) => /^\s*(-|\d+\.)\s+/.test(l))) {
          return (
            <ul key={i} className="space-y-1.5">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                  <span>{l.replace(/^\s*(-|\d+\.)\s+/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.startsWith("```")) {
          return (
            <pre key={i} className="overflow-x-auto rounded-lg border border-hairline bg-background p-3 font-mono text-xs">
              {b.replace(/^```\w*\n?|```$/g, "")}
            </pre>
          );
        }
        return (
          <p key={i} className="whitespace-pre-wrap">
            {b}
          </p>
        );
      })}
    </div>
  );
}

function DemoPage() {
  const ask = useServerFn(askJarvis);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, error]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);
    try {
      const result = await ask({ data: { messages: next.slice(-20) } });
      if (result.error) {
        setError(result.error);
      } else {
        setMessages([...next, { role: "assistant", content: result.reply }]);
      }
    } catch {
      setError("Jarvis couldn't answer just now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function startNewChat() {
    setMessages([]);
    setError(null);
    setInput("");
  }

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Live AI preview"
        title="Talk to Jarvis"
        intro="Ask questions, explore ideas, or plan a task. This browser preview is text-only and cannot access your computer or perform actions on it."
      />
      <section className="container-page pb-24">
        <div className="mx-auto flex h-[34rem] max-w-3xl flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_30px_70px_-40px_oklch(0_0_0/45%)]">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
            <div className="flex items-center gap-2">
              <img src="/brand/jarvis-icon.svg" alt="" className="size-6" />
              <span className="text-sm font-semibold">J.A.R.V.I.S.</span>
              <span className="text-xs text-muted-foreground">Gemini AI preview</span>
            </div>
            {messages.length > 0 && (
              <Button variant="ghost" size="sm" onClick={startNewChat}>
                <RotateCcw className="size-3.5" aria-hidden="true" /> New chat
              </Button>
            )}
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5" aria-live="polite" aria-busy={loading}>
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="text-lg font-semibold">Good evening. How may I assist?</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void send(suggestion)}
                      disabled={loading}
                      className="rounded-full border border-hairline px-3 py-1.5 text-xs text-ink-soft transition-colors hover:bg-accent hover:text-ink disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((message, index) => (
              <motion.div
                key={`${index}-${message.role}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={message.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    message.role === "user"
                      ? "max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm/6 text-primary-foreground"
                      : "max-w-[90%] rounded-2xl rounded-bl-sm border border-hairline bg-background px-4 py-3"
                  }
                >
                  {message.role === "user" ? message.content : <Answer text={message.content} />}
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground" role="status">
                <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> Jarvis is thinking…
              </div>
            )}
            {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(input);
            }}
            className="flex items-end gap-2 border-t border-hairline p-3"
          >
            <Textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(input);
                }
              }}
              placeholder="Ask Jarvis anything…"
              rows={1}
              maxLength={4000}
              aria-label="Message Jarvis"
              className="max-h-32 min-h-10 resize-none"
            />
            <Button type="submit" size="icon" disabled={loading || !input.trim()} aria-label="Send message">
              <ArrowUp className="size-4" aria-hidden="true" />
            </Button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}
