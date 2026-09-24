import { useState } from "react";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2 } from "lucide-react";
import { sendContact } from "@/lib/jarvis.functions";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  company: z.string().max(200).optional(),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(3000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

/** Contact form delivered to the developer's Telegram. */
export function ContactForm({ heading = "Contact us" }: { heading?: string }) {
  const send = useServerFn(sendContact);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        next[issue.path[0] as keyof Errors] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailure(null);
    setBusy(true);
    try {
      const r = await send({ data: { ...result.data, company: result.data.company || undefined } });
      if (r.ok) setSent(true);
      else setFailure(r.error);
    } catch {
      setFailure("Message could not be sent. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-hairline bg-surface p-8 text-center">
        <CheckCircle2 className="mx-auto size-8 text-success" aria-hidden="true" />
        <h2 className="mt-3 text-lg font-semibold">Thanks — we've got it</h2>
        <p className="mt-2 text-sm/6 text-ink-soft">
          A member of the team will reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
    >
      <h2 className="text-lg font-semibold">{heading}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            className="mt-1.5"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            className="mt-1.5"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="company">Company or household (optional)</Label>
          <Input id="company" name="company" className="mt-1.5" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">What would you like Jarvis to handle?</Label>
          <Textarea
            id="message"
            name="message"
            rows={4}
            className="mt-1.5"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-xs text-destructive">
              {errors.message}
            </p>
          )}
        </div>
      </div>
      <Button type="submit" className="mt-6">
        Send message
      </Button>
    </form>
  );
}
