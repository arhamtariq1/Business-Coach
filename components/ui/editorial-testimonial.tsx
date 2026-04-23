"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const AUTO_MS = 3000;

export interface EditorialTestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
}

const DEFAULT_ITEMS: EditorialTestimonialItem[] = [
  {
    id: 1,
    quote:
      "The attention to detail and creative vision transformed our brand identity completely.",
    author: "Sarah Chen",
    role: "Creative Director",
    company: "Studio Forma",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    quote: "Working with them felt like a true creative partnership from day one.",
    author: "Marcus Webb",
    role: "Head of Design",
    company: "Minimal Co",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    quote: "They understand that great design is invisible yet unforgettable.",
    author: "Elena Voss",
    role: "Art Director",
    company: "Pixel & Co",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&auto=format&fit=crop&q=80",
  },
];

export interface TestimonialsEditorialProps {
  items?: EditorialTestimonialItem[];
  className?: string;
}

export default function TestimonialsEditorial({
  items = DEFAULT_ITEMS,
  className,
}: TestimonialsEditorialProps) {
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const transitionRef = useRef(false);
  const list = items;
  if (list.length === 0) return null;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const h = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (transitionRef.current) return;
      if (index < 0 || index >= list.length) return;
      if (index === active) return;
      transitionRef.current = true;
      setIsTransitioning(true);
      setTimeout(() => {
        setActive(index);
        setTimeout(() => {
          transitionRef.current = false;
          setIsTransitioning(false);
        }, 50);
      }, 300);
    },
    [active, list.length],
  );

  useEffect(() => {
    if (list.length < 2 || reducedMotion) return;
    const id = window.setTimeout(() => {
      goTo((active + 1) % list.length);
    }, AUTO_MS);
    return () => clearTimeout(id);
  }, [active, list.length, reducedMotion, goTo]);

  const handleChange = (index: number) => {
    goTo(index);
  };

  const handlePrev = () => {
    const newIndex = active === 0 ? list.length - 1 : active - 1;
    goTo(newIndex);
  };

  const handleNext = () => {
    const newIndex = active === list.length - 1 ? 0 : active + 1;
    goTo(newIndex);
  };

  const current = list[active];

  return (
    <div
      className={cn(
        "font-sans mx-auto w-full max-w-xl px-3 py-4 sm:px-5 sm:py-5",
        className,
      )}
    >
      <div className="flex items-start gap-3 sm:gap-5">
        <span
          className="select-none text-[2.75rem] font-extralight leading-[0.95] text-olive-200 transition-all duration-500 sm:text-5xl sm:leading-none"
          style={{ fontFeatureSettings: '"tnum"' }}
          aria-hidden
        >
          {String(active + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0 flex-1 pt-0.5 sm:pt-1">
          <blockquote
            className={cn(
              "text-sm font-light leading-snug tracking-tight text-olive-900 transition-all duration-300 sm:text-base",
              isTransitioning ? "translate-x-3 opacity-0" : "translate-x-0 opacity-100",
            )}
          >
            {current.quote}
          </blockquote>

          <div
            className={cn(
              "mt-4 cursor-default transition-all delay-100 duration-300 sm:mt-5",
              isTransitioning ? "opacity-0" : "opacity-100",
            )}
          >
            <div className="group flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-olive-200 transition-all duration-300 group-hover:ring-olive-400/50 sm:h-11 sm:w-11">
                <Image
                  src={current.image}
                  alt={current.author}
                  fill
                  sizes="44px"
                  className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-olive-900">{current.author}</p>
                <p className="text-sm text-olive-600">
                  {current.role}
                  <span className="mx-2 text-olive-300">/</span>
                  <span className="transition-colors duration-300 group-hover:text-olive-800">
                    {current.company}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial index">
            {list.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => handleChange(index)}
                className="group relative py-2"
              >
                <span
                  className={cn(
                    "block h-px transition-all duration-500 ease-out",
                    index === active
                      ? "w-12 bg-olive-800"
                      : "w-6 bg-olive-300 group-hover:w-8 group-hover:bg-olive-500/60",
                  )}
                />
              </button>
            ))}
          </div>
          <span className="text-xs font-medium uppercase tracking-widest text-olive-500">
            {String(active + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-1 self-end sm:self-auto">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="rounded-full p-2 text-olive-400 transition-all duration-300 hover:bg-olive-100 hover:text-olive-800"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="rounded-full p-2 text-olive-400 transition-all duration-300 hover:bg-olive-100 hover:text-olive-800"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

