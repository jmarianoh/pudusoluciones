"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const MENSAJES = [
  { de: "cli", hora: "23:41", texto: "Hola! tienen torta de mil hojas para 20 personas para el sábado?" },
  { de: "bot", hora: "23:41", texto: "¡Hola! Sí 😊 La mil hojas para 20 personas está a $32.000. ¿La retiras en el local o te la despachamos?" },
  { de: "cli", hora: "23:42", texto: "despacho a Talcahuano porfa" },
  { de: "bot", hora: "23:42", texto: "¡Listo! El despacho a Talcahuano es $3.500. Puedes pagar con Webpay aquí y queda reservada para el sábado:", link: "pago.lasnalcas.cl/t/1842" },
] as const;

export default function ChatDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const reducido = useReducedMotion();
  const [vistos, setVistos] = useState(0);
  const [escribiendo, setEscribiendo] = useState(false);
  const [ronda, setRonda] = useState(0);

  useEffect(() => {
    if (!visible || reducido) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 400;
    MENSAJES.forEach((m, i) => {
      if (m.de === "bot") {
        timers.push(setTimeout(() => setEscribiendo(true), t));
        t += 1400;
      }
      timers.push(setTimeout(() => { setEscribiendo(false); setVistos(i + 1); }, t));
      t += 1100;
    });
    return () => timers.forEach(clearTimeout);
  }, [visible, reducido, ronda]);

  const repetir = () => { setVistos(0); setRonda((r) => r + 1); };
  // Con "reducir movimiento" se muestra la conversación completa, sin animar.
  const n = reducido ? MENSAJES.length : vistos;

  return (
    <div ref={ref}>
      <div className="chat" role="img" aria-label="Ejemplo de conversación de WhatsApp entre una clienta y el bot de una pastelería">
        <div className="chat-top">
          <span className="av" aria-hidden>🎂</span>
          <div><b>Pastelería Las Nalcas</b><small>{escribiendo ? "escribiendo…" : "en línea"}</small></div>
        </div>
        <div className="chat-body">
          <AnimatePresence>
            {MENSAJES.slice(0, n).map((m, i) => (
              <motion.div
                key={`${ronda}-${i}`}
                className={`msg ${m.de}`}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {m.de === "bot" && <span className="tag-ia">Respuesta automática</span>}
                {m.texto} {"link" in m && <span className="link">{m.link}</span>}
                <time>{m.hora}</time>
              </motion.div>
            ))}
            {escribiendo && (
              <motion.div key="escribiendo" className="escribiendo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <i /><i /><i />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="chat-nota">
        Ejemplo ilustrativo: negocio y precios ficticios.
        {!reducido && vistos === MENSAJES.length && <button type="button" onClick={repetir}>Ver de nuevo</button>}
      </p>
    </div>
  );
}
