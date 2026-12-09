"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./Movimiento";

const PASOS = [
  { t: "Videollamada de 20 minutos", d: "Nos cuentas de tu negocio y qué te gustaría resolver. Sin costo." },
  { t: "Propuesta a precio fijo", d: "Sabes exactamente qué incluye, cuánto cuesta y la fecha de entrega antes de empezar." },
  { t: "Diseño y desarrollo", d: "Ves avances y opinas en cada etapa, por WhatsApp o videollamada." },
  { t: "Publicación y acompañamiento", d: "Publicamos, te enseñamos a usar tu panel y seguimos disponibles." },
];

/** Línea de progreso que se llena a medida que se recorre la sección. */
export default function Pasos() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  return (
    <div ref={ref}>
      <div className="pasos-track" aria-hidden><motion.div style={{ scaleX: scrollYProgress }} /></div>
      <ol className="pasos">
        {PASOS.map((p, i) => (
          <li className="paso" key={p.t}>
            <Reveal i={i}><span className="n" /><h3>{p.t}</h3><p>{p.d}</p></Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
