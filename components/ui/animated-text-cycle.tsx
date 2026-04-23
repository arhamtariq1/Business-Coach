"use client";

import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface AnimatedTextCycleProps {
  words: string[];
  interval?: number;
  className?: string;
  /** When true, the word is meant to sit on its own line (no measured width slot). */
  blockLine?: boolean;
}

export default function AnimatedTextCycle({
  words,
  interval = 5000,
  className = "",
  blockLine = false,
}: AnimatedTextCycleProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [width, setWidth] = useState("auto");
  const measureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (blockLine) return;
    if (!measureRef.current) return;
    const elements = measureRef.current.children;
    if (elements.length > currentIndex) {
      const el = elements[currentIndex] as HTMLElement;
      const w = el.getBoundingClientRect().width;
      setWidth(`${Math.ceil(w + 12)}px`);
    }
  }, [blockLine, currentIndex, words]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);

    return () => clearInterval(timer);
  }, [interval, words.length]);

  const containerVariants = {
    hidden: {
      y: -20,
      opacity: 0,
      filter: "blur(8px)",
    },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: {
      y: 20,
      opacity: 0,
      filter: "blur(8px)",
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 1, 1] as const,
      },
    },
  };

  return (
    <>
      {!blockLine && (
        <div
          ref={measureRef}
          aria-hidden
          className="pointer-events-none absolute opacity-0"
          style={{ visibility: "hidden" }}
        >
          {words.map((word, i) => (
            <span key={i} className={className ? `font-bold ${className}` : "font-bold"}>
              {word}
            </span>
          ))}
        </div>
      )}

      <motion.span
        className={
          blockLine
            ? "relative block min-h-[1.1em] w-full min-w-0 text-left"
            : "relative inline-block max-w-full min-w-0 align-baseline"
        }
        style={
          blockLine
            ? undefined
            : {
                minWidth: width === "auto" ? undefined : width,
                maxWidth: "100%",
              }
        }
        animate={
          blockLine
            ? undefined
            : {
                width,
                transition: {
                  type: "spring",
                  stiffness: 150,
                  damping: 15,
                  mass: 1.2,
                },
              }
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentIndex}
            className={className ? `inline-block font-bold ${className}` : "inline-block font-bold"}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ whiteSpace: "nowrap" }}
          >
            {words[currentIndex]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </>
  );
}
