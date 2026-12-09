import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso del sitio pudusoluciones.cl y de la contratación de servicios de Pudú Soluciones.",
  alternates: { canonical: "/terminos-y-condiciones/" },
};

export default function Terminos() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link> / <span>Términos y condiciones</span></nav>
          <h1>Términos y condiciones</h1>
          <p className="actualizado">Última actualización: 9 de diciembre de 2026</p>
        </div>
      </section>
      <section className="sec" style={{ background: "var(--noche)", paddingTop: 70 }}>
        <div className="wrap prose">
          <h2>1. Sobre este sitio</h2>
          <p>El sitio pudusoluciones.cl es operado por Pudú Soluciones, con domicilio en Concepción, Chile. Al navegarlo aceptas estos términos. Si tienes dudas, escríbenos a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

          <h2>2. Información del sitio</h2>
          <p>La información sobre servicios, plazos y características es referencial y no constituye una oferta. Las condiciones de cada proyecto (alcance, precio, forma de pago y fecha de entrega) quedan fijadas en la propuesta escrita que el cliente aprueba antes de comenzar. En caso de diferencias, prima la propuesta.</p>

          <h2>3. Contratación y pagos</h2>
          <ul>
            <li>Los proyectos comienzan una vez aprobada la propuesta y realizado el primer pago acordado.</li>
            <li>Ofrecemos pago en hasta 3 cuotas sin interés, según el medio de pago indicado en la propuesta.</li>
            <li>Los planes de mantenimiento se pagan mensualmente y pueden darse de término según lo indicado en la propuesta.</li>
          </ul>

          <h2>4. Garantía de fecha de entrega</h2>
          <p>Si el proyecto no se entrega en la fecha acordada por escrito en la propuesta, devolvemos el 100% de lo pagado por ese proyecto. La fecha considera los plazos de revisión y aprobación del cliente indicados en la propuesta; los retrasos causados por el cliente desplazan la fecha en el mismo tiempo.</p>

          <h2>5. Propiedad intelectual</h2>
          <p>Los textos, imágenes, logotipos y diseño de este sitio pertenecen a Pudú Soluciones y no pueden usarse sin autorización. La propiedad de los sitios y materiales desarrollados para cada cliente se rige por lo establecido en su propuesta.</p>

          <h2>6. Uso del sitio</h2>
          <p>Te comprometes a usar el sitio de forma lícita y a no intentar dañarlo, interferir con su funcionamiento ni acceder a sistemas o datos sin autorización.</p>

          <h2>7. Enlaces a terceros</h2>
          <p>El sitio puede incluir enlaces a servicios de terceros, como WhatsApp o redes sociales. No somos responsables de sus contenidos ni de sus políticas.</p>

          <h2>8. Responsabilidad</h2>
          <p>Hacemos lo posible para que el sitio esté disponible y la información sea correcta, pero puede tener interrupciones o errores. Nada de lo indicado en estos términos limita los derechos que la Ley N° 19.496 sobre protección de los derechos de los consumidores otorga a quienes contratan como consumidores.</p>

          <h2>9. Datos personales</h2>
          <p>El tratamiento de tus datos se describe en nuestra <Link href="/politica-de-privacidad">política de privacidad</Link>.</p>

          <h2>10. Ley aplicable</h2>
          <p>Estos términos se rigen por las leyes de la República de Chile. Cualquier controversia se someterá a los tribunales competentes de Concepción, sin perjuicio de los derechos que la ley otorga a los consumidores para recurrir a los tribunales de su domicilio.</p>
        </div>
      </section>
    </>
  );
}
