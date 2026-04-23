"use client";

import * as React from "react";
import { motion, useReducedMotion, type Target } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeOut } from "@/lib/motion-variants";

type Preset = "fade-up" | "fade" | "scale" | "blur-up";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds (stagger) */
  delay?: number;
  /** Vertical offset in px for fade-up (default 40) */
  y?: number;
  preset?: Preset;
  id?: string;
};

const presets: Record<Preset, { hidden: Target; visible: Target }> = {
  "fade-up": {
    hidden: { opacity: 0, y: 40, filter: "blur(0px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  "blur-up": {
    hidden: { opacity: 0, y: 36, filter: "blur(12px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y: yOverride,
  preset = "blur-up",
  id,
}: ScrollRevealProps) {
  const reduce = useReducedMotion();
  const [baseHidden, baseVisible] = [presets[preset].hidden, presets[preset].visible] as const;
  const customHidden: Target =
    yOverride != null && preset === "fade-up"
      ? { ...baseHidden, y: yOverride }
      : baseHidden;

  if (reduce) {
    return (
      <div className={className} id={id}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      className={cn(className)}
      initial={customHidden}
      whileInView={baseVisible}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px 200px 0px" }}
      transition={
        preset === "scale"
          ? { type: "spring" as const, stiffness: 90, damping: 20, mass: 0.6, delay }
          : { duration: 0.65, delay, ease: easeOut }
      }
    >
      {children}
    </motion.div>
  );
}
