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
          "Chat with a live Jarvis AI demo right in your browser. Ask what it can do, plan a task, or get coding help — free.",
      },
      { property: "og:title", content: "Live Jarvis demo" },
      { property: "og:description", content: "Talk to Jarvis in your browser, free." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DemoPage,
});

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What can you do on my computer?",
  "Plan my morning routine",
  "How do risk tiers keep me safe?",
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
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);
    try {
      const r = await ask({ data: { messages: next.slice(-20) } });
      if (r.error) setError(r.error);
      else setMessages([...next, { role: "assistant", content: r.reply }]);
    } catch {
      setError("Jarvis couldn't answer just now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Live demo"
        title="Talk to Jarvis"
        intro="A real, working Jarvis in your browser. Ask anything — the desktop app does the same and then acts on your computer."
      />
      <section className="container-page pb-24">
        <div className="mx-auto flex h-[34rem] max-w-3xl flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_30px_70px_-40px_oklch(0_0_0/45%)]">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
            <div className="flex items-center gap-2">
              <img src="/brand/jarvis-icon.svg" alt="" className="size-6" />
              <span className="text-sm font-semibold">J.A.R.V.I.S.</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-success" /> Online
              </span>
            </div>
            {messages.length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => { setMessages([]); setError(null); }}>
                <RotateCcw className="size-3.5" /> New chat
              </Button>
            )}
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5" aria-live="polite">
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="text-lg font-semibold">Good evening. How may I assist?</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-hairline px-3 py-1.5 text-xs text-ink-soft transition-colors hover:bg-accent hover:text-ink"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm/6 text-primary-foreground"
                      : "max-w-[90%] rounded-2xl rounded-bl-sm border border-hairline bg-background px-4 py-3"
                  }
                >
                  {m.role === "user" ? m.content : <Answer text={m.content} />}
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="size-3.5 animate-spin" /> Jarvis is thinking…
              </div>
            )}
            {error && <p className="text-xs text-destructive">{error}</p>}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex items-end gap-2 border-t border-hairline p-3"
          >
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
              }}
              placeholder="Ask Jarvis anything…"
              rows={1}
              maxLength={4000}
              aria-label="Message Jarvis"
              className="max-h-32 min-h-10 resize-none"
            />
            <Button type="submit" size="icon" disabled={loading || !input.trim()} aria-label="Send">
              <ArrowUp className="size-4" />
            </Button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}
