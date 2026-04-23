"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type TiltImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

const spring = { stiffness: 280, damping: 32, mass: 0.6 };

export function TiltImageCard({
  src,
  alt,
  className,
  imageClassName,
  priority,
}: TiltImageProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const sMx = useSpring(mx, spring);
  const sMy = useSpring(my, spring);

  const rotateX = useTransform(sMy, [0, 1], [9, -9]);
  const rotateY = useTransform(sMx, [0, 1], [-11, 11]);

  return (
    <div className={cn("will-change-transform [perspective:1100px]", className)}>
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 22, mass: 0.6 }}
    >
      <div
        className="overflow-hidden rounded-2xl border border-olive-200/80 bg-white shadow-[0_24px_60px_-20px_rgba(80,60,40,0.25),0_0_0_1px_rgba(255,255,255,0.5)_inset]"
        style={{ transform: "translateZ(24px)" }}
      >
        <div className="relative aspect-[4/5] w-full min-h-[200px]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className={cn("object-cover", imageClassName)}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-olive-900/25 via-transparent to-white/5" />
        </div>
      </div>
    </motion.div>
    </div>
  );
}
