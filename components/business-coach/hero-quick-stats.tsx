"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeOut } from "@/lib/motion-variants";

export type HeroStat = { value: string; label: string };

type HeroImageWithStatsProps = {
  children: ReactNode;
  side: [HeroStat, HeroStat];
};

/**
 * Image stack (right-aligned) with two plain-text stats in a tight pair below.
 */
export function HeroImageWithStats({ children, side }: HeroImageWithStatsProps) {
  return (
    <div className="w-full min-w-0">
      <div className="mx-auto w-[min(100%,24rem)] md:ml-auto md:mr-0">{children}</div>
      <div className="mx-auto mt-3 w-[min(100%,24rem)] sm:mt-4 md:ml-auto md:mr-0">
        <ul
          className="flex w-full flex-nowrap items-end justify-center gap-0 border-t border-olive-200/45 pt-3 md:justify-end"
          aria-label="Key figures"
        >
          {side.map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.05, ease: easeOut, duration: 0.4 }}
              className={cn(
                "min-w-0 shrink-0 text-left",
                i === 1 && "ml-4 border-l border-olive-200/50 pl-4 sm:ml-5 sm:pl-5",
              )}
            >
              <p className="font-display text-2xl font-semibold leading-none tracking-tight text-olive-900 sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1.5 text-[11px] font-medium leading-snug text-olive-600 sm:mt-2 sm:text-xs">
                {s.label}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
