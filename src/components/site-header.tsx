"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand-mark";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { navItems } from "@/content/site";
import { cx } from "@/lib/cx";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          aria-label="Go to homepage"
          className="pl-2 sm:pl-3"
          onClick={() => setIsOpen(false)}
        >
          <BrandMark compact scale={1.6} />
        </Link>

        <div className="hidden items-center gap-2 sm:gap-3 md:flex">
          <nav aria-label="Main navigation">
            <ul className="flex flex-wrap items-center gap-1.5">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cx(
                        "nav-link",
                        isActive ? "nav-link-active" : "nav-link-idle",
                      )}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/contact"
            className="btn-secondary group px-4 py-2 text-sm"
            onClick={() => setIsOpen(false)}
          >
            Start a Conversation
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-border bg-surface p-2.5 text-brand md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-border/80 bg-surface/95 px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cx(
                        "block nav-link px-4 py-2",
                        isActive ? "nav-link-active" : "nav-link-idle border-border bg-background",
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/contact"
            className="btn-primary mt-4 w-full justify-center px-4 py-2.5 text-sm"
            onClick={() => setIsOpen(false)}
          >
            Start a Conversation
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </header>
  );
}
