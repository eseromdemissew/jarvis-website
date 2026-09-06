import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  company: z.string().optional(),
  message: z.string().min(10, "Tell us a little more (10+ characters)"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

/** Client-side validated contact form with a mocked success state. */
export function ContactForm({ heading = "Contact us" }: { heading?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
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
    // PLACEHOLDER: wire to a real CRM / email endpoint before launch.
    setSent(true);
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
