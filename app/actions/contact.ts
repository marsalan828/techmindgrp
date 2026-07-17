"use server";

import { siteConfig } from "@/lib/site-config";

export type ContactState = {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _prev: ContactState | null,
  formData: FormData
): Promise<ContactState> {
  // Honeypot — silently accept bot submissions without doing anything.
  if ((formData.get("company_website") as string)?.trim()) {
    return { ok: true, message: "Thanks — we'll be in touch shortly." };
  }

  const name = (formData.get("name") as string)?.trim() ?? "";
  const email = (formData.get("email") as string)?.trim() ?? "";
  const phone = (formData.get("phone") as string)?.trim() ?? "";
  const service = (formData.get("service") as string)?.trim() ?? "";
  const message = (formData.get("message") as string)?.trim() ?? "";

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email))
    fieldErrors.email = "Please enter a valid email address.";
  if (message.length < 10)
    fieldErrors.message = "Please add a few more details (10+ characters).";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email;

  // If email delivery is configured, send via Resend's HTTP API.
  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
          to: [to],
          reply_to: email,
          subject: `New enquiry from ${name}${service ? ` — ${service}` : ""}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "—"}`,
            `Service: ${service || "—"}`,
            "",
            message,
          ].join("\n"),
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    } catch (err) {
      console.error("Contact form email failed:", err);
      return {
        ok: false,
        message:
          "Something went wrong sending your message. Please email us directly at " +
          siteConfig.contact.email,
      };
    }
  } else {
    // No email provider configured yet — log so nothing is lost in dev.
    console.info("[contact] submission (email delivery not configured):", {
      name,
      email,
      phone,
      service,
      message,
    });
  }

  return {
    ok: true,
    message: "Thanks — your message has been received. We'll be in touch shortly.",
  };
}
