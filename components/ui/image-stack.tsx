"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { cn } from "@/lib/utils";

const AUTO_MS_DEFAULT = 2000;
const MIN_DRAG = 50;

type Card = {
  id: number;
  src: string;
  zIndex: number;
};

export type ImgStackProps = {
  images: string[];
  /** Auto-rotate top card to back; set `0` to disable. Default 2000ms. */
  autoIntervalMs?: number;
  className?: string;
};

export default function ImgStack({ images, autoIntervalMs = AUTO_MS_DEFAULT, className }: ImgStackProps) {
  const [cards, setCards] = useState<Card[]>(() =>
    images.map((src, index) => ({
      id: index,
      src,
      zIndex: 50 - index * 10,
    })),
  );
  const [isAnimating, setIsAnimating] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const animatingRef = useRef(false);

  const reorder = useCallback(() => {
    if (animatingRef.current) return;
    animatingRef.current = true;
    setIsAnimating(true);
    setCards((prev) => {
      const next = [...prev];
      const first = next.shift()!;
      next.push(first);
      return next.map((card, index) => ({
        ...card,
        zIndex: 50 - index * 10,
      }));
    });
    window.setTimeout(() => {
      animatingRef.current = false;
      setIsAnimating(false);
    }, 300);
  }, []);

  useEffect(() => {
    animatingRef.current = false;
    setIsAnimating(false);
    setCards(
      images.map((src, index) => ({
        id: index,
        src,
        zIndex: 50 - index * 10,
      })),
    );
  }, [images]);

  useEffect(() => {
    if (autoIntervalMs <= 0 || images.length < 2) return;
    const id = window.setInterval(() => {
      if (isDraggingRef.current || animatingRef.current) return;
      reorder();
    }, autoIntervalMs);
    return () => clearInterval(id);
  }, [autoIntervalMs, images.length, reorder]);

  const getCardStyles = (index: number) => {
    const baseRotation = 2;
    const rotationIncrement = 3;
    const offsetIncrement = -12;
    const verticalOffset = -8;

    return {
      x: index * offsetIncrement,
      y: index * verticalOffset,
      rotate: index === 0 ? 0 : -(baseRotation + index * rotationIncrement),
      scale: 1,
      transition: { duration: 0.5 },
    };
  };

  const handleDragStart = useCallback((_: Event, info: PanInfo) => {
    isDraggingRef.current = true;
    dragStartPos.current = { x: info.point.x, y: info.point.y };
  }, []);

  const handleDragEnd = useCallback(
    (_: Event, info: PanInfo) => {
      isDraggingRef.current = false;
      const start = dragStartPos.current;
      const dragDistance = Math.hypot(info.point.x - start.x, info.point.y - start.y);
      if (animatingRef.current) return;
      if (dragDistance < MIN_DRAG) return;
      reorder();
    },
    [reorder],
  );

  if (images.length === 0) return null;

  return (
    <div
      className={cn(
        "relative my-0 h-80 w-full max-w-sm overflow-visible sm:h-96",
        className,
      )}
      role="region"
      aria-label="Photo stack, auto-advances and can be dragged"
    >
      {cards.map((card, index) => {
        const isTopCard = index === 0;
        const cardStyles = getCardStyles(index);
        const canDrag = isTopCard && !isAnimating;

        return (
          <motion.div
            key={card.id}
            className="absolute w-56 origin-bottom overflow-hidden rounded-2xl border border-olive-200/80 bg-white shadow-xl shadow-olive-900/5 sm:w-64"
            style={{
              zIndex: card.zIndex,
              aspectRatio: "5/7",
            }}
            initial={false}
            animate={cardStyles}
            drag={canDrag}
            dragElastic={0.2}
            dragConstraints={{ left: -150, right: 150, top: -150, bottom: 150 }}
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 600, bounceDamping: 10 }}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            whileHover={
              isTopCard
                ? { scale: 1.04, transition: { duration: 0.2 } }
                : undefined
            }
            whileDrag={{
              scale: 1.08,
              rotate: 0,
              zIndex: 100,
              boxShadow: "0 25px 50px -12px rgba(40, 50, 30, 0.2)",
              transition: { duration: 0.1 },
            }}
          >
            <Image
              src={card.src}
              alt="Coaching session photography"
              fill
              className="pointer-events-none rounded-2xl object-cover"
              sizes="(max-width: 640px) 60vw, 256px"
              draggable={false}
              priority={index === 0}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
