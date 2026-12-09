import Link from "next/link";
import { EMAIL, REDES, WHATSAPP_VISIBLE, waLink } from "@/lib/site";
import { SERVICIOS } from "@/lib/servicios";
import { Facebook, Instagram, TikTok, WhatsApp, X } from "./Iconos";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand brand-lg">
              <img src="/img/pudu.png" alt="" width={134} height={160} loading="lazy" />
              <b>pudú<span>soluciones</span></b>
            </Link>
            <p className="lema">Páginas web, tiendas online y bots de WhatsApp para pymes. Desde Concepción para todo Chile.</p>
            <div className="redes">
              <a href={REDES.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Instagram /></a>
              <a href={REDES.tiktok} target="_blank" rel="noopener" aria-label="TikTok"><TikTok /></a>
              <a href={REDES.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Facebook /></a>
              <a href={REDES.x} target="_blank" rel="noopener" aria-label="X"><X /></a>
            </div>
          </div>
          <div>
            <h2>Servicios</h2>
            <ul>
              {SERVICIOS.map((s) => (
                <li key={s.slug}><Link href={`/servicios/${s.slug}`}>{s.nombre}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Pudú Soluciones</h2>
            <ul>
              <li><Link href="/nosotros">Nosotros</Link></li>
              <li><Link href="/#proceso">Cómo trabajamos</Link></li>
              <li><Link href="/#faq">Preguntas frecuentes</Link></li>
              <li><Link href="/contacto">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contacto</h2>
            <ul>
              <li><a href={waLink()} target="_blank" rel="noopener">{WHATSAPP_VISIBLE}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li>Concepción, Región del Biobío</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PuduSoluciones · pudusoluciones.cl</span>
          <span>
            <Link href="/politica-de-privacidad">Privacidad</Link> · <Link href="/terminos-y-condiciones">Términos y condiciones</Link>
          </span>
        </div>
      </div>
      <a href={waLink()} className="wa-float" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp"><WhatsApp /></a>
    </footer>
  );
}
