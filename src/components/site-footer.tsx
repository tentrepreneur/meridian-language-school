import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ArrowRightIcon, MailIcon } from "@/components/icons";
import { contactDetails, navItems, siteTagline } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/80 bg-surface/85">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:grid-cols-[1.2fr_0.8fr] sm:px-8">
        <div>
          <BrandMark scale={0.8} />
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{siteTagline}</p>

          <Link
            href={`mailto:${contactDetails.email}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-brand hover:text-brand"
          >
            <MailIcon className="h-4 w-4" />
            {contactDetails.email}
          </Link>
        </div>

        <div className="sm:justify-self-end">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Site Map</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="group inline-flex items-center gap-1.5 text-foreground hover:text-brand" href={item.href}>
                  {item.label}
                  <ArrowRightIcon className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
