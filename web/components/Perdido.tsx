"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { waLink } from "@/lib/site";
import { Flecha } from "./Iconos";

// Cada dígito del "404" es una constelación: trazos + nodos en los vértices.
const DIGITOS = [
  { d: "M40 30 L40 120 L130 120 M100 30 L100 190", nodos: [[40, 30], [40, 120], [130, 120], [100, 30], [100, 190]] },
  { d: "M260 30 L320 30 L350 80 L350 140 L320 190 L260 190 L230 140 L230 80 Z M260 30 L350 140", nodos: [[260, 30], [320, 30], [350, 80], [350, 140], [320, 190], [260, 190], [230, 140], [230, 80]] },
  { d: "M440 30 L440 120 L530 120 M500 30 L500 190", nodos: [[440, 30], [440, 120], [530, 120], [500, 30], [500, 190]] },
];

// Posiciones fijas (no aleatorias) para que el HTML del servidor y el del navegador coincidan.
const LUCIERNAGAS = [
  [8, 22, 9, 0], [18, 70, 11, 1.2], [30, 35, 8, 2.1], [72, 18, 10, 0.6], [85, 60, 12, 1.8],
  [92, 30, 9, 2.6], [60, 80, 10, 0.3], [45, 12, 13, 1.5], [12, 88, 9, 2.9], [78, 85, 11, 0.9],
];

export default function Perdido() {
  return (
    <section className="p404">
      {LUCIERNAGAS.map(([x, y, d, r], i) => (
        <span key={i} className="luciernaga" style={{ left: `${x}%`, top: `${y}%`, ["--d" as string]: `${d}s`, ["--r" as string]: `${r}s` }} />
      ))}
      <div>
        <svg className="num" viewBox="0 0 570 220" role="img" aria-label="404">
          {DIGITOS.map((g, i) => (
            <g key={i}>
              <motion.path
                d={g.d}
                fill="none"
                stroke="#F7F7F2"
                strokeWidth={4}
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: i * 0.35, ease: "easeInOut" }}
              />
              {g.nodos.map(([cx, cy], j) => (
                <motion.circle
                  key={j}
                  cx={cx}
                  cy={cy}
                  r={8}
                  fill="#07170f"
                  stroke="#52D68A"
                  strokeWidth={4}
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.4, 1] }}
                  transition={{ duration: 0.5, delay: 1 + i * 0.35 + j * 0.06 }}
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                />
              ))}
            </g>
          ))}
        </svg>
        <motion.img
          className="pudu"
          src="/img/pudu-grande.webp"
          alt=""
          width={134}
          height={160}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 2 }}>
          <h1>Este pudú se perdió en el bosque.</h1>
          <p>La página que buscas no existe o cambió de lugar. Te ayudamos a volver al camino.</p>
          <div className="hero-ctas">
            <Link href="/" className="btn btn-primary">Volver al inicio <Flecha /></Link>
            <a href={waLink("Hola PuduSoluciones, llegué a una página que no existe en su sitio.")} className="btn btn-ghost" target="_blank" rel="noopener">Avísanos por WhatsApp</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
