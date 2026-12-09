import type { Metadata } from "next";
import { metadatosPagina, PoliticaPrivacidad } from "@andrei-leads/core";

import { LecturaLegal } from "@/components/secciones/LecturaLegal";
import config from "@/site.config";

export const metadata: Metadata = metadatosPagina(config, { ruta: "/privacidad", titulo: "Política de privacidad", indexable: false });

// El <h1> lo pone core: aquí solo va la columna de lectura con las migas.
export default function Page() {
  return (
    <LecturaLegal ruta="/privacidad" texto="Privacidad">
      <PoliticaPrivacidad config={config} />
      <section aria-labelledby="mapa-google" className="mt-8 max-w-[68ch] text-base leading-[1.65] [&_p]:mt-3">
        <h2 id="mapa-google">Mapa de Google Maps</h2>
        <p>
          En la página de inicio y en contacto hay un mapa de Google Maps (Google Ireland Limited). No se carga hasta que pulsas «Ver mapa
          de Google». Al pulsarlo, tu navegador se conecta con Google, que recibe tu dirección IP y puede instalar sus propias cookies
          según su política de privacidad (policies.google.com/privacy). Si no lo pulsas, no se carga nada de Google.
        </p>
      </section>
    </LecturaLegal>
  );
}
