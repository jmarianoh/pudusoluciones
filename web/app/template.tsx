"use client";

import { motion } from "motion/react";
import { useEffect } from "react";

// En la primera carga no se anima (el HTML se pinta de inmediato, mejor LCP);
// en las navegaciones siguientes la página entra con un fundido suave.
let primeraCarga = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const inicial = primeraCarga ? false : { opacity: 0, y: 14 };
  useEffect(() => { primeraCarga = false; }, []);
  return (
    <motion.main id="contenido" tabIndex={-1} initial={inicial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.main>
  );
}
