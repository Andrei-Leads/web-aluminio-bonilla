"use client";

import Link from "next/link";
import { useState } from "react";

type Props = {
  /** Lo que se busca en Google Maps: nombre del negocio + dirección (sale su chincheta). */
  consulta: string;
  /** Texto de la dirección para el marcador de posición y el título del iframe. */
  direccion: string;
  /** Enlace de «Abrir en Google Maps» (ficha de Google). */
  enlace: string;
};

/**
 * Mapa de Google Maps incrustado (iframe `maps?output=embed`, sin clave de API, como cbestructuras.com).
 * Google pone cookies al cargarlo, así que NO se carga hasta que el visitante pulsa «Ver mapa»: ese clic
 * es su consentimiento (lo explican /cookies y /privacidad). Sin JS, queda el enlace a Google Maps.
 */
export function MapaGoogle({ consulta, direccion, enlace }: Props) {
  const [abierto, setAbierto] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(consulta)}&z=16&hl=es&output=embed`;

  return (
    <div className="relative aspect-[4/3] w-full max-w-[880px] overflow-hidden border border-texto bg-superficie sm:aspect-[16/7]">
      {abierto ? (
        <iframe
          src={src}
          title={`Mapa de Google con la ubicación: ${direccion}`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="reticula absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center">
          <span className="etiqueta text-texto-suave">PLANO DE SITUACIÓN</span>
          <p className="max-w-[40ch] font-titulo text-[15px] leading-snug font-semibold">{direccion}</p>
          <button
            type="button"
            onClick={() => setAbierto(true)}
            className="inline-flex min-h-11 items-center gap-2 bg-primario px-5 font-titulo text-sm font-semibold text-sobre-primario hover:opacity-90"
          >
            Ver mapa de Google
          </button>
          <p className="max-w-[46ch] text-[13px] leading-snug text-texto-suave">
            Al abrir el mapa, Google puede usar cookies. Más información en la{" "}
            <Link href="/cookies" className="underline underline-offset-[3px]">
              política de cookies
            </Link>
            .{" "}
            <a href={enlace} rel="noopener" className="underline underline-offset-[3px]">
              Abrir en Google Maps ↗
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
