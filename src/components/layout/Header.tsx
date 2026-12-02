"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { audienceNav, mainNav } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/** Slim bar above the main navigation with audience links. Scrolls away. */
export function AudienceBar() {
  const pathname = usePathname();
  return (
    <div className="hidden bg-navy text-[0.84rem] text-white/70 lg:block">
      <div className="container-page flex h-9 items-center justify-between">
        <p>Recruitment and talent solutions across India</p>
        <nav aria-label="Audience" className="flex items-center gap-6">
          {audienceNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "font-medium transition-colors hover:text-white",
                isActive(pathname, item.href) && "text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        // No backdrop-filter while the menu is open: it would become the containing
        // block for the fixed mobile menu and collapse it.
        open
          ? "bg-white shadow-[0_1px_0_var(--color-line)]"
          : scrolled
            ? "bg-white/88 shadow-[0_1px_0_var(--color-line),0_8px_24px_-18px_rgb(16_29_53/0.35)] backdrop-blur-lg"
            : "bg-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="HireBridge360 home" className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block px-2.5 py-2 text-[0.92rem] font-medium transition-colors xl:px-3.5",
                      active ? "text-navy" : "text-slate hover:text-navy",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-blue transition-transform duration-300 xl:inset-x-3.5",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/employers#hiring-form"
            className="hidden h-10 items-center rounded-[var(--radius-control)] bg-blue px-4 text-[0.92rem] font-semibold text-white shadow-[0_8px_20px_-10px_rgb(66_99_235/0.8)] transition-colors hover:bg-blue-600 sm:inline-flex"
          >
            Hire Talent
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-[var(--radius-control)] text-navy hover:bg-navy/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex flex-col py-6">
          <ul className="flex flex-col">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-4 text-[1.15rem] font-semibold",
                      active ? "text-blue" : "text-navy",
                    )}
                  >
                    {item.label}
                    {active ? <span className="size-2 rounded-full bg-blue" aria-hidden="true" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {audienceNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[var(--radius-card)] bg-paper p-4 ring-1 ring-line ring-inset"
              >
                <span className="block font-semibold text-navy">{item.label}</span>
                <span className="mt-1 block text-[0.88rem] text-slate">{item.description}</span>
              </Link>
            ))}
          </div>
          <Link
            href="/employers#hiring-form"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-[var(--radius-control)] bg-blue font-semibold text-white"
          >
            Hire Talent
          </Link>
        </nav>
      </div>
    </header>
  );
}
