"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  CaretDown,
  List,
  Phone,
  X,
  HouseLine,
  RoadHorizon,
  Tree,
  Lightning,
  ArrowRight,
} from "@phosphor-icons/react";
import { Wordmark } from "./Wordmark";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/cn";

const SERVICE_ICONS = { HouseLine, RoadHorizon, Tree, Lightning } as const;

const NAV = [
  { label: "Results", href: "/results" },
  { label: "Reviews", href: "/reviews" },
  { label: "Service Area", href: "/service-area" },
  { label: "About", href: "/about" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  // Close menus on route change.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Lock scroll when the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="container-site flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Wordmark />

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              setServicesOpen(true);
              setHovered("services");
            }}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className={cn(
                "relative flex items-center gap-1 py-2 font-sans font-semibold transition-colors",
                isActive("/services") ? "text-ink" : "text-ink-600 hover:text-ink",
              )}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services
              <CaretDown
                weight="bold"
                size={14}
                className={cn(
                  "transition-transform duration-200",
                  servicesOpen && "rotate-180",
                )}
              />
              <NavUnderline show={hovered === "services" || isActive("/services")} />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-72 pt-3"
                >
                  <div className="overflow-hidden rounded-[10px] border border-line bg-paper [box-shadow:var(--shadow-warm-hover)]">
                    {SERVICES.map((s) => {
                      const Icon = SERVICE_ICONS[s.icon];
                      return (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          className="flex items-center gap-3 px-4 py-3 text-ink-600 transition-colors hover:bg-paper-200 hover:text-ink"
                        >
                          <Icon weight="bold" size={20} className="shrink-0 text-red" />
                          <span className="font-sans font-medium">{s.title}</span>
                        </Link>
                      );
                    })}
                    <Link
                      href="/services"
                      className="flex items-center gap-2 border-t border-line px-4 py-3 font-display text-sm font-bold uppercase tracking-wide text-ink hover:bg-paper-200"
                    >
                      All Services
                      <ArrowRight weight="bold" size={16} className="text-red" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHovered(item.href)}
              className={cn(
                "relative py-2 font-sans font-semibold transition-colors",
                isActive(item.href) ? "text-ink" : "text-ink-600 hover:text-ink",
              )}
            >
              {item.label}
              <NavUnderline show={hovered === item.href || isActive(item.href)} />
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 font-sans font-semibold text-ink transition-colors hover:text-red"
          >
            <Phone weight="bold" size={18} className="text-red" />
            {SITE.phoneDisplay}
          </a>
          <Button href="/free-quote">Get My Free Quote</Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="-mr-2 p-2 lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <List weight="bold" size={28} className="text-ink" />
        </button>
      </div>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
          >
            <div className="container-site flex h-16 items-center justify-between">
              <Wordmark />
              <button
                className="-mr-2 p-2"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X weight="bold" size={28} className="text-ink" />
              </button>
            </div>

            <nav className="container-site flex flex-1 flex-col gap-1 overflow-y-auto py-4">
              <Link
                href="/services"
                className="border-b border-line py-4 font-display text-3xl font-bold uppercase text-ink"
              >
                Services
              </Link>
              <div className="flex flex-col gap-1 border-b border-line py-2 pl-4">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="py-2 font-sans font-medium text-ink-600"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-line py-4 font-display text-3xl font-bold uppercase text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="container-site flex flex-col gap-3 border-t border-line py-5">
              <Button href="/free-quote" size="lg" className="w-full">
                Get My Free Quote
              </Button>
              <a
                href={SITE.phoneHref}
                className="flex items-center justify-center gap-2 py-2 font-display text-xl font-bold uppercase text-ink"
              >
                <Phone weight="bold" size={20} className="text-red" />
                {SITE.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Shared-layout 2px red underline that animates between nav items. */
function NavUnderline({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <motion.span
      layoutId="nav-underline"
      className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-red"
      transition={{ type: "spring", stiffness: 500, damping: 40 }}
    />
  );
}
