"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { easeOut } from "@/lib/motion-variants";

const NAV = [
  { href: "/#services", label: "Services" },
  { href: "/#approach", label: "Approach" },
  { href: "/#coaches", label: "Coaches" },
  { href: "/#momentum", label: "Momentum" },
  { href: "/#stories", label: "Stories" },
  { href: "/#faq", label: "FAQ" },
] as const;

const navItem = {
  hidden: { opacity: 0, x: -8 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, ease: easeOut },
  }),
};

export function CoachNavbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const p = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = p;
    };
  }, [open]);

  const toTop = (e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    if (window.location.pathname === "/" || window.location.pathname === "") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) window.history.replaceState(null, "", "/");
    }
    setOpen(false);
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 22, mass: 0.8 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent",
        scrolled
          ? "border-olive-200/80 bg-cream/90 shadow-[0_8px_40px_-12px_rgba(60,50,30,0.12)] backdrop-blur-xl"
          : "bg-cream/70 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[4.25rem] sm:px-6">
        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
          <Link
            href="/"
            onClick={toTop}
            className="group -ml-0.5 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            <span
              className="mr-2.5 hidden h-8 w-px bg-gradient-to-b from-transparent via-olive-400/45 to-transparent sm:block"
              aria-hidden
            />
            <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2.5 sm:pl-0">
              <span className="font-display text-[1.05rem] font-semibold leading-none tracking-[-0.02em] text-olive-900 sm:text-lg sm:font-semibold">
                Clarity Co.
              </span>

            </span>
          </Link>
        </motion.div>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 md:flex"
          aria-label="Primary"
        >
          <ul className="flex items-center gap-1">
            {NAV.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <motion.div
                  initial="hidden"
                  animate="show"
                  custom={i}
                  variants={navItem}
                >
                  <Link
                    href={item.href}
                    className="group relative block rounded-full px-2 py-2 text-xs font-medium uppercase tracking-[0.12em] text-olive-600/80 transition-colors hover:text-olive-800 lg:px-3 lg:text-[13px] lg:tracking-[0.14em]"
                  >
                    <span className="relative z-10">{item.label}</span>
                    <span
                      className="absolute bottom-1 left-3 right-3 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-olive-500/80 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 lg:left-4 lg:right-4"
                    />
                  </Link>
                </motion.div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="hidden sm:block"
          >
            <Button
              asChild
              className="rounded-full bg-olive-700 px-5 text-sm font-medium text-cream shadow-[0_4px_20px_-4px_rgba(60,80,50,0.4)] transition hover:bg-olive-800"
            >
              <Link href="/#contact">Book a call</Link>
            </Button>
          </motion.div>
          <motion.button
            type="button"
            className="grid h-10 w-10 place-content-center rounded-full border border-olive-200 bg-white text-olive-800 md:hidden"
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.95 }}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden border-t border-olive-100/90 bg-cream/98 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ delay: 0.04 * i, ease: easeOut }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl py-3 pl-1 text-sm font-semibold text-olive-800"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ delay: 0.2 }}
                className="pt-1"
              >
                <Button
                  asChild
                  className="w-full rounded-full bg-olive-700 text-cream hover:bg-olive-800"
                >
                  <Link href="/#contact" onClick={() => setOpen(false)}>
                    Book a call
                  </Link>
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
