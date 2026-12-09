// Demo de «Aluminio y PVC P.Bonilla» (Sedaví) sobre el template «Plano» (carpinteria-metalica-4).
// Datos reales de su ficha de Google y de la llamada del 9-dic-2026. PROVISIONALES (ver CLIENTE-REAL.md):
// nombreLegal, NIF, email, anioFundacion (≈30 años), zonas, servicios y textos de servicio.
// Fotos: relleno IA del template (sin permiso todavía para usar las suyas). Sin trabajos.
import { defineSiteConfig } from "@andrei-leads/core";

const ia = (src: string, alt: string) => ({ src: `/ejemplo/${src}`, alt, origen: "ia" as const });

export default defineSiteConfig({
  negocio: {
    nombre: "Aluminio y PVC P.Bonilla",
    nombreLegal: "Aluminio y PVC P.Bonilla", // PROVISIONAL: razón social real
    nif: "B00000000", // PROVISIONAL
    sector: "Carpintería de aluminio y PVC",
    descripcionCorta: "Más de 30 años fabricando e instalando ventanas de aluminio y PVC en Sedaví, Valencia y L'Horta Sud.",
    anioFundacion: 1996, // PROVISIONAL: «30 años en el negocio» (llamada 9-dic); confirmar el año
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34963346867",
    whatsapp: "+34660970347",
    email: "info@pbonilla.example", // PROVISIONAL
    direccion: { calle: "Carrer Azagador de la Torre, 26", cp: "46910", ciudad: "Sedaví", provincia: "Valencia" },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves"], abre: "08:30", cierra: "17:30" },
      { dias: ["viernes"], abre: "08:00", cierra: "15:00" },
    ],
    coordenadas: { lat: 39.427884, lng: -0.378744 },
    fichaGoogle: "https://www.google.com/maps/place/?q=place_id:ChIJIwISzXBJYA0RKN76RDs6bgA",
  },
  zonas: ["Sedaví", "Valencia", "Alfafar", "Benetússer", "Lloc Nou de la Corona", "Massanassa", "Catarroja", "Paiporta"], // PROVISIONAL
  servicios: [
    {
      titulo: "Ventanas de aluminio",
      slug: "ventanas-aluminio",
      descripcion: "Ventanas de aluminio a medida: correderas, practicables y oscilobatientes, con rotura de puente térmico si la quieres.",
      contenido: [
        "Medimos cada hueco y fabricamos la ventana a su medida, sin piezas de catálogo que haya que forzar.",
        "Te explicamos las opciones de perfil y de cristal en la visita, para que elijas sabiendo lo que pones en casa.",
      ],
      incluye: ["Medición en casa", "Ventana a medida", "Desmontaje de la ventana vieja", "Instalación y sellado"],
      imagenes: [ia("servicio-rpt-detalle.jpg", "Canto de un perfil de aluminio con rotura de puente térmico, visto desde arriba")],
      preguntas: [{ pregunta: "¿Cobráis por ir a medir?", respuesta: "No. En Valencia y alrededores medimos gratis." }],
    },
    {
      titulo: "Ventanas de PVC",
      slug: "ventanas-pvc",
      descripcion: "Ventanas de PVC que aíslan bien del frío, del calor y del ruido, y casi no piden mantenimiento.",
      contenido: [
        "El PVC aísla bien por sí mismo y es una buena opción cuando buscas ahorro y poco mantenimiento.",
        "Hacemos oscilobatientes, correderas y balconeras a la medida de tu hueco.",
      ],
      incluye: ["Medición en casa", "Ventana de PVC a medida", "Instalación y sellado", "Retirada de la ventana vieja"],
      imagenes: [ia("servicio-pvc.jpg", "Ventana de PVC blanca vista de frente")],
      preguntas: [],
    },
    {
      titulo: "Ventanales y correderas",
      slug: "ventanales-correderas",
      descripcion: "Grandes ventanales y puertas correderas para el salón y la salida a la terraza.",
      contenido: [
        "Un ventanal bien montado da luz al salón y cierra sin que entre aire.",
        "Cuidamos el ajuste de las hojas y el sellado del contorno para que deslicen suaves durante años.",
      ],
      incluye: ["Medición en casa", "Ventanal a medida", "Instalación y sellado", "Ajuste final"],
      imagenes: [ia("servicio-elevable.jpg", "Corredera grande abierta vista de frente")],
      preguntas: [],
    },
    {
      titulo: "Cerramientos de terraza",
      slug: "cerramientos-terraza",
      descripcion: "Cerramos tu terraza o balcón con aluminio o PVC para ganar una habitación más.",
      contenido: [
        "Cerramos terrazas y balcones con correderas, a juego con el resto de ventanas de la fachada.",
        "Antes de empezar te decimos qué suele pedir la comunidad para un cerramiento.",
      ],
      incluye: ["Visita y medición", "Cerramiento a medida", "Instalación y sellado"],
      imagenes: [ia("obra-03-cerramiento-tavernes.jpg", "Cerramiento de terraza en un tercer piso visto de frente")],
      preguntas: [],
    },
    {
      titulo: "Persianas",
      slug: "persianas",
      descripcion: "Persianas nuevas de aluminio o PVC y cambio de lamas y cajones viejos.",
      contenido: [
        "Un cajón viejo deja pasar aire y ruido. Lo cambiamos y montamos lamas nuevas.",
      ],
      incluye: ["Medición", "Lamas y cajón nuevos", "Retirada de la persiana vieja"],
      imagenes: [ia("obra-04-persiana-benimaclet.jpg", "Cajón y persiana nuevos de lamas de PVC")],
      preguntas: [],
    },
  ],
  trabajos: [],
  resenas: [
    {
      autor: "Laura F.",
      puntuacion: 5,
      fecha: "2026-10",
      fuente: "google",
      texto:
        "Muy contenta con el trabajo realizado. Han instalado los ventanales en mi casa y el resultado ha quedado perfecto. Se nota la profesionalidad, el cuidado por los detalles y la calidad del trabajo desde el primer momento. Además, el trato ha sido cercano, puntual y muy agradable. Sin duda los volvería a recomendar a cualquiera que busque un trabajo bien hecho y de confianza.",
    },
    {
      autor: "Bryan T.",
      puntuacion: 5,
      fecha: "2026-06",
      fuente: "google",
      texto:
        "Muy satisfecho con el trabajo realizado. Me instalaron las ventanas de casa y el resultado ha sido perfecto. Acabados impecables, todo bien ajustado, limpio y con mucha profesionalidad. Además, fueron puntuales, cuidadosos y dejaron todo recogido al terminar. Se nota la calidad del material y del montaje. Sin duda los recomiendo al 100%.",
    },
    { autor: "Julio U.", puntuacion: 5, fecha: "2026-07", fuente: "google", texto: "Un trato muy bueno, cumplieron los plazos que acordamos y quedó perfecto." },
    { autor: "Elia S.", puntuacion: 5, fecha: "2026-07", fuente: "google", texto: "Buen trato y todo perfecto. Lo recomiendo." },
    { autor: "Unai D.", puntuacion: 5, fecha: "2026-07", fuente: "google", texto: "Grandes profesionales, muy recomendable." },
  ],
  proceso: [
    { titulo: "Nos cuentas qué necesitas", texto: "Nos llamas y vemos qué quieres hacer." },
    { titulo: "Medimos gratis", texto: "En Valencia y alrededores vamos a tu casa y tomamos las medidas sin coste." },
    { titulo: "Presupuesto por escrito", texto: "Con el detalle de lo que incluye." },
    { titulo: "Fabricamos e instalamos", texto: "Montamos tus ventanas y lo dejamos terminado y limpio." },
  ],
  acreditaciones: [],
  garantias: ["Medición gratis en Valencia y alrededores"],
  marcas: [],
  empresa: {
    historia: [
      "Llevamos más de 30 años fabricando e instalando ventanas de aluminio y PVC desde Sedaví.",
      "Somos dos socios al frente del negocio y seguimos con la misma idea del primer día: medir bien, montar con cuidado y tratar a cada cliente de cerca.",
    ],
    imagenes: [
      ia("proceso-medicion.jpg", "Flexómetro midiendo un hueco de ventana"),
      ia("taller-mesa-corte.jpg", "Tronzadora y perfiles de aluminio cortados con virutas"),
      ia("taller-perfiles.jpg", "Perfiles de aluminio ordenados en el estante del taller"),
    ],
    equipo: [],
  },
  imagenesHero: [],
  galeria: [],
  preguntas: [{ pregunta: "¿Cobráis por ir a medir?", respuesta: "No. En Valencia y alrededores medimos gratis." }],
  seo: {
    titulo: "Ventanas de aluminio y PVC en Sedaví | P.Bonilla",
    descripcion: "Más de 30 años fabricando e instalando ventanas de aluminio y PVC, ventanales, cerramientos y persianas en Sedaví y Valencia.",
    url: "https://web-aluminio-bonilla.vercel.app",
  },
});
