"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";

const inputBase =
  "w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent/60 focus:outline-none focus:ring-1 focus:ring-accent/40";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-medium text-[#05070d] shadow-[0_0_30px_-8px_var(--color-accent)] transition-all hover:bg-accent-2 disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send message"}
      {!pending && <Send className="h-4 w-4" />}
    </button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState<ContactState | null, FormData>(
    submitContact,
    null
  );

  if (state?.ok) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-accent/30 bg-accent-soft p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-accent-2" />
        <h3 className="text-xl font-semibold">Message sent</h3>
        <p className="max-w-sm text-sm text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      {state && !state.ok && !state.fieldErrors && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={state?.fieldErrors?.name}>
          <input
            name="name"
            required
            placeholder="Your full name"
            className={inputBase}
          />
        </Field>
        <Field label="Email" error={state?.fieldErrors?.email}>
          <input
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className={inputBase}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone (optional)">
          <input
            name="phone"
            placeholder="+92 3xx xxxxxxx"
            className={inputBase}
          />
        </Field>
        <Field label="Service of interest">
          <select name="service" className={cn(inputBase, "appearance-none")}>
            <option value="">Select a service…</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Other / General enquiry</option>
          </select>
        </Field>
      </div>

      <Field label="Message" error={state?.fieldErrors?.message}>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your project or requirement…"
          className={cn(inputBase, "resize-y")}
        />
      </Field>

      <div className="mt-1">
        <SubmitButton />
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </label>
  );
}
