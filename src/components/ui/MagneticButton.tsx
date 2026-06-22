"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Magnetic CTA. The label is pulled toward the cursor via motion values
 * (no React state, no re-renders). Collapses to a static control under
 * reduced motion. Renders a Link when `href` is set, else a button.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className,
  strength = 0.4,
  ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 150, damping: 15, mass: 0.3 });

  function onMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const base = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full",
    "px-8 py-3.5 text-[0.72rem] uppercase tracking-luxe",
    "bg-primary text-primary-foreground",
    "transition-[background,transform] duration-300 active:scale-[0.98]",
    "hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    className,
  );

  const inner = <span className="relative z-10">{children}</span>;

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={base} aria-label={ariaLabel}>
          {inner}
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={base} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
