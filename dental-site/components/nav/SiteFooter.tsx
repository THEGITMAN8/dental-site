import Link from "next/link";

import { site } from "@/lib/content";

const links = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/patients", label: "Patients" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg">{site.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {site.description}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Visit
          </p>
          <address className="mt-3 not-italic text-sm leading-relaxed">
            {site.address.line1}
            <br />
            {site.address.city}, {site.address.region} {site.address.postal}
          </address>
          <p className="mt-3 text-sm">
            <a className="underline-offset-4 hover:underline" href={site.phoneHref}>
              {site.phone}
            </a>
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link className="text-muted-foreground hover:text-foreground" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/80 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {site.name}. Demo content — replace before launch.
      </div>
    </footer>
  );
}
