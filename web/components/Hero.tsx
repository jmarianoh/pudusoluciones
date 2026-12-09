"use client";

import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";
import { Flecha, Pin } from "./Iconos";

const PALABRAS = ["Páginas web", "Tiendas online", "Bots de WhatsApp", "Reservas online"];

export default function Hero() {
  const [n, setN] = useState(0);
  const { scrollY } = useScroll();
  const fondoY = useTransform(scrollY, [0, 900], [0, 180]);
  const copiaY = useTransform(scrollY, [0, 600], [0, -60]);
  const copiaOpacidad = useTransform(scrollY, [0, 500], [1, 0.15]);

  useEffect(() => {
    const t = setInterval(() => setN((v) => (v + 1) % PALABRAS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="inicio">
      <motion.div className="hero-bg" style={{ y: fondoY }}>
        <img src="/img/hero.webp" alt="Pudú geométrico de líneas luminosas en un bosque valdiviano del sur de Chile" width={1344} height={752} fetchPriority="high" />
      </motion.div>
      <div className="wrap">
        {/* La entrada escalonada es CSS (.hero-copy>*): el texto se pinta sin esperar a que cargue el JS. */}
        <motion.div className="hero-copy" style={{ y: copiaY, opacity: copiaOpacidad }}>
          <span className="ubicacion"><Pin />Desde Concepción para todo Chile</span>
          <p className="pregunta">¿Se te escapan ventas por no alcanzar a contestar los DM?</p>
          <h1>
            <span className="sr-only">Páginas web, tiendas online, bots de WhatsApp y reservas online para pymes chilenas.</span>
            <span aria-hidden className="rot">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={PALABRAS[n]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  {PALABRAS[n]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span aria-hidden>para pymes chilenas.</span>
          </h1>
          <p className="lead">
            Tu negocio vendiendo y agendando en línea, con un panel que tú mismo actualizas y atención directa por WhatsApp. Sin tickets ni intermediarios.
          </p>
          <div>
            <div className="hero-ctas">
              <Link href="/contacto" className="btn btn-primary">Agenda una videollamada gratis <Flecha /></Link>
              <a href={waLink()} className="btn btn-ghost" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>
            </div>
            <p className="cta-meta">20 minutos · sin costo · sin compromiso</p>
          </div>
          <div className="pagos">
            <b>Tu tienda recibe pagos con</b><span>Webpay</span><span>Mercado Pago</span><span>Flow</span><span>Transferencia</span>
          </div>
        </motion.div>
      </div>
      <span className="scroll-hint" aria-hidden />
    </section>
  );
}
