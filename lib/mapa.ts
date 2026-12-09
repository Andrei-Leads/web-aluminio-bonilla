import { urlComoLlegar, type SiteConfig } from "@andrei-leads/core";

/**
 * Props de <MapaGoogle> desde los datos. Con `coordenadas` busca el punto exacto (chincheta sin la ficha
 * del negocio, así no sale la nota media de Google); sin ellas, la dirección. Buscar por el nombre del
 * negocio sacaría su ficha con estrellas.
 */
export function datosMapa(config: Pick<SiteConfig, "negocio" | "contacto">) {
  const d = config.contacto.direccion;
  const direccion = `${d.calle}, ${d.cp} ${d.ciudad} (${d.provincia})`;
  return {
    consulta: config.contacto.coordenadas
      ? `${config.contacto.coordenadas.lat},${config.contacto.coordenadas.lng}`
      : `${d.calle}, ${d.cp} ${d.ciudad}`,
    direccion,
    enlace: config.contacto.fichaGoogle ?? urlComoLlegar(config.contacto),
  };
}
