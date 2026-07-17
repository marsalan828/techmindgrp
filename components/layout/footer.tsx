import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";
import { Logo } from "./logo";

export function Footer() {
  const { contact, socials } = siteConfig;
  return (
    <footer className="relative mt-24 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                  aria-label={s.label}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">Services</h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-muted transition-colors hover:text-accent-2"
                  >
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="flex flex-col gap-2.5">
              {siteConfig.nav
                .filter((n) => n.href !== "/")
                .map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className="text-sm text-muted transition-colors hover:text-accent-2"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">Get in touch</h3>
            <ul className="flex flex-col gap-3 text-sm text-muted">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
                <span>{contact.address.lines.join(", ")}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {contact.email}
                </a>
              </li>
              {contact.phones.map((p) => (
                <li key={p.value} className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
                  <a
                    href={p.href}
                    className="transition-colors hover:text-foreground"
                  >
                    <span className="text-faint">{p.label}: </span>
                    {p.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-faint sm:flex-row">
          <p>
            © {siteConfig.established}–present {siteConfig.name}. All rights
            reserved.
          </p>
          <p>Surveillance · Power · IT Equipment · Data Centers</p>
        </div>
      </div>
    </footer>
  );
}
