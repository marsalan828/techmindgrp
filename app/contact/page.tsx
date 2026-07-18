import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/common/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Tech Mind Group in Blue Area, Islamabad for Security, Information Technology and Power solutions. Request a free consultation or quote.",
};

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title={
          <>
            Let&apos;s scope your{" "}
            <span className="text-gradient">next project</span>
          </>
        }
        description="Tell us what you need and we'll get back to you with a clear, no-obligation proposal. Prefer to talk? Call or email us directly — details are on the right."
      />

      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            {/* Form */}
            <Reveal>
              <div className="rounded-3xl border border-line glass p-6 sm:p-9">
                <ContactForm />
              </div>
            </Reveal>

            {/* Contact details */}
            <Reveal delay={0.1} className="flex flex-col gap-6">
              <ContactRow icon={MapPin} title="Visit us">
                {contact.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </ContactRow>

              <ContactRow icon={Mail} title="Email us">
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-accent-2"
                >
                  {contact.email}
                </a>
              </ContactRow>

              <ContactRow icon={Phone} title="Call us">
                {contact.phones.map((p) => (
                  <a
                    key={p.value}
                    href={p.href}
                    className="block transition-colors hover:text-accent-2"
                  >
                    <span className="text-faint">{p.label}: </span>
                    {p.value}
                  </a>
                ))}
              </ContactRow>

              <ContactRow icon={Clock} title="Business hours">
                <span className="block">Mon – Sat: 9:00 AM – 6:00 PM</span>
                <span className="block text-faint">Sunday: Closed</span>
              </ContactRow>

              <div className="overflow-hidden rounded-2xl border border-line">
                <iframe
                  title="Tech Mind Group location — Blue Area, Islamabad"
                  src="https://www.google.com/maps?q=33.7119799,73.0620003&z=17&output=embed"
                  className="h-56 w-full grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-line bg-surface p-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-accent-soft text-accent-2">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <div className="text-sm leading-relaxed text-muted">{children}</div>
      </div>
    </div>
  );
}
