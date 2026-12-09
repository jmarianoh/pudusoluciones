"use client";

import { MotionConfig, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";

/** Respeta "reducir movimiento" del sistema y activa el foco de luz que sigue al cursor en las tarjetas `.spot`. */
export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mover = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", mover, { passive: true });
    return () => document.removeEventListener("pointermove", mover);
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Aparece desde abajo al entrar en pantalla. `i` escalona elementos de una grilla. */
export function Reveal({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
