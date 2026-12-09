import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo Pudú Soluciones trata los datos personales de quienes visitan el sitio y nos contactan.",
  alternates: { canonical: "/politica-de-privacidad/" },
};

export default function Privacidad() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link> / <span>Política de privacidad</span></nav>
          <h1>Política de privacidad</h1>
          <p className="actualizado">Última actualización: 9 de diciembre de 2026</p>
        </div>
      </section>
      <section className="sec" style={{ background: "var(--noche)", paddingTop: 70 }}>
        <div className="wrap prose">
          <p>En Pudú Soluciones nos tomamos en serio tus datos. Esta política explica qué información recibimos, para qué la usamos y cómo puedes ejercer tus derechos, de acuerdo con la Ley N° 19.628 sobre protección de datos personales, modificada por la Ley N° 21.719.</p>

          <h2>1. Responsable</h2>
          <p>El responsable del tratamiento es Pudú Soluciones, con domicilio en Concepción, Región del Biobío, Chile. Puedes escribirnos a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

          <h2>2. Qué datos recibimos</h2>
          <ul>
            <li><strong>Cuando nos contactas:</strong> el formulario del sitio no envía tus datos a nuestros servidores; arma un mensaje y abre WhatsApp en tu dispositivo para que tú decidas si enviarlo. Si nos escribes por WhatsApp o correo, recibimos tu nombre, número o correo y lo que nos cuentes en el mensaje.</li>
            <li><strong>Cuando navegas:</strong> el servidor donde está alojado el sitio registra datos técnicos básicos (dirección IP, navegador, páginas visitadas y fecha) para que el sitio funcione y sea seguro.</li>
          </ul>
          <p>Este sitio no usa cookies de publicidad ni de seguimiento. Si en el futuro incorporamos herramientas de medición, actualizaremos esta política y te pediremos consentimiento cuando corresponda.</p>

          <h2>3. Para qué los usamos</h2>
          <ul>
            <li>Responder tus consultas y coordinar la videollamada.</li>
            <li>Preparar y enviarte una propuesta o cotización.</li>
            <li>Prestar el servicio que contrates y darte soporte.</li>
            <li>Cumplir obligaciones legales, por ejemplo tributarias.</li>
          </ul>
          <p>No vendemos ni arrendamos tus datos. Tampoco te enviaremos publicidad sin tu autorización.</p>

          <h2>4. Base de licitud</h2>
          <p>Tratamos tus datos porque tú nos los entregas al contactarnos (consentimiento), porque son necesarios para preparar o ejecutar un contrato contigo, o porque una ley nos obliga a conservarlos.</p>

          <h2>5. Con quién se comparten</h2>
          <p>Usamos servicios de terceros para comunicarnos y operar, como WhatsApp (Meta), el proveedor de correo y el proveedor de hosting. Cada uno trata los datos según sus propias políticas. Solo compartimos lo estrictamente necesario para prestar el servicio.</p>

          <h2>6. Cuánto tiempo los guardamos</h2>
          <p>Conservamos tus datos mientras sean necesarios para la finalidad por la que los recibimos y la relación comercial siga vigente. Después los eliminamos, salvo que una ley nos obligue a mantenerlos por más tiempo.</p>

          <h2>7. Tus derechos</h2>
          <p>Puedes solicitar en cualquier momento el acceso, la rectificación, la supresión o la portabilidad de tus datos, oponerte a su tratamiento o pedir su bloqueo. Escríbenos a <a href={`mailto:${EMAIL}`}>{EMAIL}</a> indicando tu solicitud y te responderemos dentro de los plazos legales. Si consideras que no atendimos bien tu solicitud, puedes recurrir a la Agencia de Protección de Datos Personales.</p>

          <h2>8. Seguridad</h2>
          <p>El sitio funciona con conexión cifrada (HTTPS) y aplicamos medidas razonables para proteger la información que nos entregas.</p>

          <h2>9. Cambios a esta política</h2>
          <p>Si cambiamos esta política publicaremos la nueva versión en esta página, indicando la fecha de actualización.</p>
        </div>
      </section>
    </>
  );
}
