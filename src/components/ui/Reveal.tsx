"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

/** Плавное появление при прокрутке: slow-in/slow-out с лёгким «перелётом» (follow-through). */
export function Reveal({
  delay = 0,
  y = 22,
  children,
  ...rest
}: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 140, damping: 16, mass: 0.9, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Подпрыгивание при наведении: anticipation (присед) → squash & stretch → возврат. */
export const bounceHover = {
  whileHover: { y: [0, 2, -8, 0], scaleY: [1, 0.94, 1.05, 1], scaleX: [1, 1.05, 0.97, 1] },
  transition: { duration: 0.55, ease: "easeInOut" as const },
};
