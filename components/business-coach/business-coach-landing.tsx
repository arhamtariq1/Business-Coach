"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import {
  CheckCircle2,
  Compass,
  LineChart,
  MessageCircle,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import AnimatedTextCycle from "@/components/ui/animated-text-cycle";
import { MagneticText } from "@/components/ui/morphing-cursor";
import TestimonialsEditorial, {
  type EditorialTestimonialItem,
} from "@/components/ui/editorial-testimonial";
import ImgStack from "@/components/ui/image-stack";
import TeamShowcase from "@/components/ui/team-showcase";
import { cn } from "@/lib/utils";
import { easeOut, staggerContainer, staggerItem } from "@/lib/motion-variants";
import { HeroImageWithStats } from "./hero-quick-stats";
import { ScrollReveal } from "./scroll-reveal";

const IMAGES = {
  heroA:
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
  heroB:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  session:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
} as const;

const HERO_STACK_IMAGES: string[] = [
  IMAGES.heroA,
  IMAGES.heroB,
  IMAGES.session,
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
];

const HERO_STAT_SIDE: [
  { value: string; label: string },
  { value: string; label: string },
] = [
  { value: "12+", label: "Years experience" },
  { value: "500+", label: "Coaching hours" },
];

const SERVICES: {
  title: string;
  body: string;
  icon: React.ElementType;
}[] = [
    {
      title: "Business strategy",
      body: "Clarify positioning, revenue models, and priorities so every quarter has a plan you can actually execute.",
      icon: Target,
    },
    {
      title: "Leadership development",
      body: "Build decision-making, delegation, and communication habits that scale with your team.",
      icon: Users,
    },
    {
      title: "Growth acceleration",
      body: "Remove bottlenecks in sales, ops, and hiring with sprints that convert insight into action.",
      icon: LineChart,
    },
    {
      title: "Mindset coaching",
      body: "Reframe risk, focus, and resilience so confidence matches your ambition under pressure.",
      icon: Sparkles,
    },
  ];

const STEPS = [
  {
    n: "01",
    title: "Discovery",
    body: "We map your goals, constraints, and context—no one-size-fits-all templates.",
  },
  {
    n: "02",
    title: "Design",
    body: "Together we co-create a roadmap with clear wins and leading metrics.",
  },
  {
    n: "03",
    title: "Delivery",
    body: "Weekly accountability and iteration until momentum is second nature.",
  },
] as const;

const STORIES = [
  {
    quote:
      "Within ninety days we reframed our offer and finally broke past the revenue plateau. The process was direct and humane.",
    name: "Rachel M.",
    role: "Founder, SaaS",
  },
  {
    quote:
      "I went from living in the inbox to leading my exec team. The mindset work was as valuable as the strategy.",
    name: "David L.",
    role: "COO, retail",
  },
  {
    quote:
      "Every session had a clear outcome. I use the same frameworks with my own leadership team now.",
    name: "Aisha K.",
    role: "VP Product",
  },
] as const;

const EDITORIAL_STORIES: EditorialTestimonialItem[] = [
  {
    id: 1,
    quote: STORIES[0].quote,
    author: STORIES[0].name,
    role: "Founder",
    company: "B2B SaaS",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    quote: STORIES[1].quote,
    author: STORIES[1].name,
    role: "COO",
    company: "Retail",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    quote: STORIES[2].quote,
    author: STORIES[2].name,
    role: "VP Product",
    company: "Technology",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&auto=format&fit=crop&q=80",
  },
];

const FAQ = [
  {
    q: "Who is coaching for?",
    a: "Entrepreneurs, founders, and executives who want a thinking partner—someone to challenge assumptions, provide structure, and keep you focused on the highest-value moves.",
  },
  {
    q: "How are sessions structured?",
    a: "We typically meet biweekly in focused 60-minute video calls, with short async check-ins between sessions. In-person options are available in select cities.",
  },
  {
    q: "What outcomes should I expect?",
    a: "Outcomes are co-defined: growth targets, team clarity, leadership habits, and execution rhythm. We track progress with simple scorecards, not busywork.",
  },
  {
    q: "Is everything confidential?",
    a: "Yes. We operate under a mutual coaching agreement. Nothing we discuss is shared without your written consent.",
  },
] as const;

function AnimatedLine({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      className={cn("block overflow-hidden", className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay, ease: easeOut }}
    >
      <motion.span
        className="block"
        initial={{ y: "100%", rotateX: -15 }}
        animate={{ y: 0, rotateX: 0 }}
        transition={{ duration: 0.75, delay: delay + 0.05, ease: easeOut }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

function FloatingBlob({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -22, 0],
        x: [0, 14, 0],
        scale: [1, 1.04, 1],
      }}
      transition={{
        duration: 9 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

function BandSection() {
  const ref = React.useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yPos = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);
  const bgPos = useMotionTemplate`50% ${yPos}`;

  return (
    <section
      id="momentum"
      ref={ref}
      className="relative scroll-mt-20 overflow-hidden border-y border-olive-200/60 py-20 sm:py-24"
    >
      <motion.div
        className="absolute inset-0 scale-110 bg-cover"
        style={{
          backgroundImage: `url(${IMAGES.session})`,
          backgroundPosition: bgPos,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/88 to-olive-100/80" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <ScrollReveal preset="blur-up">
          <h2 className="font-display text-xl font-semibold tracking-tight text-olive-900 sm:text-2xl">
            Execution beats intention
          </h2>
          <p className="mt-3 text-olive-800/90">
            Strategy without behavior change is a slide deck. We design rituals, metrics, and
            conversations that make progress visible—week after week.
          </p>
        </ScrollReveal>
        <div className="mt-10 border-t border-olive-200/50 pt-10">
          <ScrollReveal preset="blur-up" delay={0.05}>
            <p className="text-pretty text-sm text-olive-800/85">
              Drag your cursor over the words—momentum, made visible for a second before the real
              work.
            </p>
          </ScrollReveal>
          <ScrollReveal className="mt-8" preset="fade-up" delay={0.08}>
            <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10 md:gap-14">
              <MagneticText
                text="CLARITY"
                hoverText="ELEVATE"
                textClassName="text-xl sm:text-3xl md:text-4xl"
              />
              <MagneticText
                text="FOCUS"
                hoverText="EXECUTE"
                textClassName="text-xl sm:text-3xl md:text-4xl"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function BusinessCoachLanding() {
  const heroRef = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scrollBlob = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const floorY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const floorRotate = useTransform(scrollYProgress, [0, 1], [0, 4]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.92]);

  return (
    <main>
      <section
        id="top"
        ref={heroRef}
        className="mesh-hero relative flex min-h-[min(100dvh,920px)] flex-col overflow-hidden pt-16"
      >
        <motion.div style={{ y: scrollBlob }}>
          <FloatingBlob
            delay={0}
            className="pointer-events-none absolute -left-36 top-16 h-[26rem] w-[26rem] rounded-full bg-olive-200/55 blur-3xl"
          />
        </motion.div>
        <motion.div style={{ y: scrollBlob }}>
          <FloatingBlob
            delay={1.2}
            className="pointer-events-none absolute -right-28 bottom-0 h-[30rem] w-[30rem] rounded-full bg-olive-200/40 blur-3xl"
          />
        </motion.div>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/3 h-[40rem] w-[50rem] -translate-x-1/2 opacity-30"
          style={{ y: floorY, rotateX: floorRotate }}
        >
          <div
            className="grid-3d-floor absolute inset-0 border border-olive-200/30 bg-[linear-gradient(90deg,hsl(78_22%_88%/0.35)_1px,transparent_1px),linear-gradient(180deg,hsl(78_22%_88%/0.35)_1px,transparent_1px)] [background-size:48px_48px]"
          />
        </motion.div>

        <div className="relative z-10 flex w-full flex-1 flex-col justify-center">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-8 sm:gap-12 sm:px-6 sm:py-10 md:grid-cols-2 md:gap-x-8 md:gap-y-0 lg:gap-x-12 lg:px-8 xl:px-10">
            <motion.div
              className="relative z-20 w-full min-w-0 max-w-xl md:justify-self-stretch"
              style={{ y: heroY, opacity: heroOpacity }}
            >
              <motion.p
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.55, ease: easeOut }}
                className="font-display inline-flex items-center gap-2 rounded-full border border-olive-200/70 bg-gradient-to-r from-white/95 to-olive-50/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-olive-600 shadow-sm shadow-olive-900/5 backdrop-blur"
              >
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-olive-500"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
                Executive coaching
              </motion.p>
              <h1 className="font-display relative mt-6 text-3xl font-bold leading-[1.05] tracking-tight text-olive-900 sm:text-4xl lg:text-5xl [perspective:1000px] [text-shadow:0_1px_0_hsl(48_30%_100%/0.5)]">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.06, ease: easeOut }}
                  className="flex min-w-0 flex-col gap-0"
                >
                  <span className="block text-olive-900">Transform your</span>
                  <span className="block min-w-0">
                    <AnimatedTextCycle
                      blockLine
                      words={["business", "team", "brand", "growth", "revenue", "vision"]}
                      interval={2800}
                      className="font-display text-olive-600"
                    />
                  </span>
                </motion.div>
                <AnimatedLine className="mt-1 text-olive-600" delay={0.2}>
                  with proven strategies
                </AnimatedLine>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: easeOut }}
                className="mt-6 text-sm leading-relaxed text-olive-800/90 sm:text-base"
              >
                I help entrepreneurs and executives unlock their full potential and build thriving
                businesses through personalized coaching.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.4, ease: easeOut }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <MotionButton
                  asChild
                  className="h-12 rounded-full bg-olive-700 px-8 text-cream shadow-[0_8px_32px_-8px_rgba(60,80,50,0.45)]"
                >
                  <Link href="/#contact">Start the conversation</Link>
                </MotionButton>
                <MotionButton
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-olive-200 bg-white/80 text-olive-800 backdrop-blur hover:bg-white"
                >
                  <Link href="/#approach">See how I work</Link>
                </MotionButton>
              </motion.div>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-olive-700/90">
                {["Structured frameworks", "Confidential", "Result-focused"].map((t, i) => (
                  <motion.li
                    key={t}
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.55 + i * 0.1, ease: easeOut, duration: 0.5 }}
                  >
                    <CheckCircle2 className="h-4 w-4 text-olive-500" />
                    {t}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="relative z-0 w-full min-w-0"
              style={{ y: heroY, perspective: 1200 }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
            >
              <HeroImageWithStats side={HERO_STAT_SIDE}>
                <div className="relative w-full">
                  <div className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-olive-200/40 via-olive-100/20 to-transparent blur-2xl sm:-inset-5" />
                  <ImgStack images={HERO_STACK_IMAGES} autoIntervalMs={2000} className="relative w-full" />
                </div>
              </HeroImageWithStats>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="services" className="relative scroll-mt-20 bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal preset="blur-up">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-olive-500">
              How I can help you
            </p>
            <h2 className="font-display mx-auto mt-3 max-w-2xl text-center text-2xl font-semibold tracking-tight text-olive-900 sm:text-3xl">
              Focus where strategy, leadership, and growth meet
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-olive-800/80">
              Four practice areas, one integrated coaching experience—tailored to your stage, team, and
              ambition.
            </p>
          </ScrollReveal>

          <motion.div
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            {SERVICES.map((s) => (
              <motion.div key={s.title} variants={staggerItem}>
                <motion.div
                  className={cn(
                    "group h-full rounded-2xl border border-olive-200/80 bg-white/90 p-6 shadow-sm",
                    "[transform-style:preserve-3d]",
                  )}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    boxShadow: "0 28px 60px -20px rgba(60, 50, 30, 0.22)",
                    borderColor: "rgba(150, 160, 120, 0.45)",
                    transition: { type: "spring", stiffness: 300, damping: 22 },
                  }}
                  whileTap={{ scale: 0.99 }}
                >
                  <motion.div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-olive-100 text-olive-700"
                    whileHover={{ rotate: [0, -6, 6, 0], scale: 1.08 }}
                    transition={{ duration: 0.45 }}
                  >
                    <s.icon className="h-6 w-6" />
                  </motion.div>
                  <h3 className="font-display text-base font-semibold tracking-tight text-olive-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-olive-800/80">{s.body}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="approach" className="scroll-mt-20 border-y border-olive-200/60 bg-olive-50/30 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal preset="blur-up">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-olive-500">Approach</p>
              <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-olive-900 sm:text-3xl">
                Calm, rigorous, and built for your reality
              </h2>
              <p className="mt-4 text-olive-800/85">
                No motivational fluff—just sharp questions, clear frameworks, and the accountability
                you need when the stakes are high. We work in the overlap of business outcomes and
                personal leadership.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-olive-800/90">
                {[
                  "Biweekly sessions + async support",
                  "Action plans that fit your calendar",
                  "Optional team workshops and offsites",
                ].map((x) => (
                  <motion.li
                    key={x}
                    className="flex gap-2"
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  >
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-olive-500" />
                    {x}
                  </motion.li>
                ))}
              </ul>
            </ScrollReveal>

            <div className="grid gap-4">
              {STEPS.map((st, i) => (
                <ScrollReveal key={st.n} delay={i * 0.1} preset="scale">
                  <div className="flex gap-4 rounded-2xl border border-olive-200/80 bg-white/90 p-5 shadow-sm sm:p-6">
                    <span className="font-display text-xl font-bold text-olive-300">{st.n}</span>
                    <div>
                      <h3 className="font-display text-base font-semibold tracking-tight text-olive-900">{st.title}</h3>
                      <p className="mt-1 text-sm text-olive-800/80">{st.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="coaches" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal preset="blur-up">
            <div className="flex flex-col items-center text-center">
              <motion.span
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <Compass className="h-8 w-8 text-olive-500" />
              </motion.span>
              <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight text-olive-900 sm:text-3xl">
                People behind the work
              </h2>
              <p className="mt-3 max-w-2xl text-olive-800/80">
                Hover the mosaic to focus a coach, or explore the list—grayscale tiles bloom into
                color as you connect name and face.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-12" preset="scale" delay={0.05}>
            <div className="overflow-hidden rounded-3xl border border-olive-200/80 bg-gradient-to-b from-white to-olive-50/30 py-6 shadow-sm sm:py-8">
              <TeamShowcase />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <BandSection />

      <section id="stories" className="scroll-mt-20 border-y border-olive-200/50 bg-gradient-to-b from-cream to-olive-50/20 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal preset="blur-up">
            <h2 className="font-display text-center text-2xl font-semibold tracking-tight text-olive-900 sm:text-3xl">
              What clients say
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-olive-800/80">
              Stories from leaders who needed clarity, not more noise.
            </p>
          </ScrollReveal>
          <ScrollReveal className="mt-6 sm:mt-8" preset="scale" delay={0.05}>
            <div className="mx-auto max-w-2xl rounded-2xl border border-olive-200/60 bg-white/80 px-1 py-0 shadow-sm backdrop-blur-sm sm:rounded-3xl sm:px-2">
              <TestimonialsEditorial items={EDITORIAL_STORIES} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-20 border-t border-olive-200/50 bg-cream py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
            <ScrollReveal preset="blur-up" className="max-w-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-olive-500">
                FAQ
              </p>
              <h2 className="font-display mt-3 text-2xl font-semibold tracking-[-0.02em] text-olive-900 sm:text-3xl sm:leading-tight">
                The practical stuff
              </h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-olive-800/80">
                Straight answers. Anything else, we&rsquo;ll cover on a short discovery call.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.06} preset="fade-up" className="min-w-0">
              <Accordion
                type="single"
                collapsible
                className="border-t border-olive-200/70"
              >
                {FAQ.map((item, i) => (
                  <AccordionItem
                    value={`item-${i}`}
                    key={item.q}
                    className="border-olive-200/60 data-[state=open]:bg-transparent"
                  >
                    <AccordionTrigger className="py-5 text-left text-[0.95rem] font-medium leading-snug text-olive-900 hover:no-underline data-[state=open]:text-olive-700 sm:text-base">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-[0.9rem] leading-relaxed text-olive-800/80 sm:text-[0.95rem]">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-20 border-t border-olive-200/50 bg-olive-900 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-end lg:justify-between">
            <ScrollReveal preset="blur-up" className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-cream sm:text-3xl">
                Let&rsquo;s see if we&rsquo;re a fit
              </h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-olive-200/90 sm:text-[0.95rem]">
                Book a free 30-minute call. We&rsquo;ll talk goals, how coaching works, and
                next steps—no hard pitch.
              </p>
            </ScrollReveal>
            <ScrollReveal
              className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:shrink-0"
              delay={0.05}
              preset="fade-up"
            >
              <a
                href="mailto:hello@clarityco.example?subject=Coaching%20inquiry"
                className="inline-flex h-12 items-center justify-center rounded-full bg-cream px-7 text-sm font-medium text-olive-900 transition hover:bg-white"
              >
                Email to book
              </a>
              <Link
                href="/#services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-olive-500/50 px-6 text-sm font-medium text-olive-200/90 transition hover:border-olive-300 hover:text-cream"
              >
                How we work
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}

function MotionButton({
  asChild,
  className,
  children,
  variant,
  ...rest
}: React.ComponentProps<typeof Button>) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      <Button asChild={asChild} className={className} variant={variant} {...rest}>
        {children as React.ReactNode}
      </Button>
    </motion.div>
  );
}
