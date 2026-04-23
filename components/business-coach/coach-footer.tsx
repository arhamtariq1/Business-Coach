"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Linkedin, Twitter, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "./scroll-reveal";

const footLinks = [
  { label: "Services", href: "/#services" },
  { label: "Approach", href: "/#approach" },
  { label: "Coaches", href: "/#coaches" },
  { label: "Momentum", href: "/#momentum" },
  { label: "Stories", href: "/#stories" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
] as const;

const footLegal = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
] as const;

export function CoachFooter() {
  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-olive-200/60 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <ScrollReveal className="max-w-md" preset="blur-up" delay={0}>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2.5">
              <span className="font-display text-base font-semibold tracking-[-0.02em] text-olive-900">
                Clarity Co.
              </span>
              <span className="font-sans text-sm font-medium text-olive-500/90">
                Executive coaching
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-olive-800/80">
              Coaching and strategy sprints for leaders who want momentum without the noise.
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              <motion.a
                href="https://linkedin.com"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-olive-600 transition hover:bg-olive-100/80 hover:text-olive-800"
                aria-label="LinkedIn"
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="h-4 w-4" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-olive-600 transition hover:bg-olive-100/80 hover:text-olive-800"
                aria-label="Twitter"
                whileTap={{ scale: 0.95 }}
              >
                <Twitter className="h-4 w-4" />
              </motion.a>
            </div>
          </ScrollReveal>

          <nav
            className="flex min-w-0 flex-col gap-3 lg:max-w-xl lg:items-end"
            aria-label="Footer"
          >
            <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-5 sm:justify-end">
              {footLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-olive-800/90 underline-offset-4 transition hover:text-olive-600 hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 sm:justify-end">
              {footLegal.map((l) => (
                <li key={l.label} className="text-olive-500/80">
                  <a
                    href={l.href}
                    className="text-xs underline-offset-2 transition hover:text-olive-700 hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          className={cn(
            "mt-10 flex flex-col items-start gap-3 border-t border-olive-200/50 pt-8",
            "sm:flex-row sm:items-center sm:justify-between",
          )}
        >
          <p className="text-xs text-olive-600/85">
            © {new Date().getFullYear()} Clarity Co.
          </p>
          <button
            type="button"
            onClick={top}
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-olive-600 transition hover:text-olive-800"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
