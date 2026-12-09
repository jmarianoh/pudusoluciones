"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "./Iconos";

const LINKS = [
  { href: "/#para-ti", label: "¿Es para ti?" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/servicios/bots-whatsapp-ia", label: "Bots e IA" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/#faq", label: "Preguntas" },
];

export default function Header() {
  const pathname = usePathname().replace(/(.)\/$/, "$1"); // trailingSlash: "/nosotros/" -> "/nosotros"
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
  }, []);

  // Fuera del inicio no hay foto de fondo detrás del header: siempre sólido.
  const clase = `header${scrolled ? " scrolled" : ""}${pathname !== "/" ? " solido" : ""}`;

  return (
    <header className={clase}>
      <div className="wrap">
        <Link href="/" className="brand">
          <img src="/img/pudu.png" alt="" width={134} height={160} />
          <b>pudú<span>soluciones</span></b>
        </Link>
        <button className="menu-btn" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <Menu />
        </button>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Principal" onClick={() => setOpen(false)}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/contacto" className="btn btn-primary">Agenda una videollamada</Link>
        </nav>
      </div>
    </header>
  );
}
