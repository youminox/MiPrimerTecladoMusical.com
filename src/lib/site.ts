export const SITE_DOMAIN = "MiPrimerTecladoMusical.com";
export const SITE_NAME = "Mi Primer Teclado Musical";
export const SITE_URL = "https://miprimertecladomusical.com";
export const SITE_TAGLINE =
  "Guía en español y recomendador interactivo de pianos digitales, teclados musicales, sintetizadores, controladores MIDI y aprendizaje desde cero.";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-27";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Perú",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "pianos-digitales-portatiles",
    name: "Pianos Digitales Portátiles de 88 Teclas",
    shortName: "Pianos 88 Portátiles",
    icon: "🎹",
    badge: "Roland FP-10 · FP-30X · Yamaha P-145 · P-225 · Korg B2 · Kawai ES120",
    accent: "#c8101a",
    description:
      "Análisis técnicos de pianos digitales portátiles de 88 teclas contrapesadas con acción de martillo graduada, polifonía real y conectividad Bluetooth para estudiar piano serio en casa o en directo.",
    seoTitle: "Pianos Digitales Portátiles de 88 Teclas Contrapesadas — Análisis y Comparativas",
    seoDescription:
      "Compara Roland FP-10, FP-30X, Yamaha P-145, P-225, Casio PX-S1100, Korg B2, Kawai ES120, Alesis Recital Pro y Donner DEP-20 con pruebas reales de tacto y sonido.",
  },
  {
    id: "pianos-digitales-mueble",
    name: "Pianos Digitales de Mueble para Casa",
    shortName: "Pianos de Mueble",
    icon: "🏠",
    badge: "Yamaha Arius YDP-145 · YDP-165 · Roland RP107 · Casio Celviano · Donner DDP-80",
    accent: "#7a4a00",
    description:
      "Pianos digitales de consola con mueble de madera, tapa deslizante y triple pedal fijo para salones, dormitorios y estudiantes de conservatorio que buscan estética y estabilidad permanente.",
    seoTitle: "Pianos Digitales de Mueble y Consola con 3 Pedales para Casa",
    seoDescription:
      "Analizamos Yamaha Arius YDP-145, YDP-165, Roland RP107, F107, Casio Celviano AP-270, Privia PX-770, Korg LP-380U, Kawai KDP120 y Donner DDP-80.",
  },
  {
    id: "teclados-portatiles-principiantes",
    name: "Teclados Portátiles de Iniciación y Niños",
    shortName: "Teclados 61 y Niños",
    icon: "🎼",
    badge: "Yamaha PSR-E383 · PSR-F52 · Casio CT-S300 · CT-S1 · EZ-310 · Alesis Harmony",
    accent: "#0a2a9c",
    description:
      "Teclados electrónicos de 32, 44, 61 y 76 teclas con sensibilidad a la pulsación, teclas iluminadas y packs infantiles para niños, adultos principiantes y aprendizaje divertido desde el primer día.",
    seoTitle: "Teclados Musicales Portátiles de 61 y 76 Teclas para Principiantes y Niños",
    seoDescription:
      "Guías y análisis de Yamaha PSR-E383, PSR-F52, PSR-EW320, EZ-310, Casio Casiotone CT-S300, CT-S1, LK-S250, SA-81, Roland GO:KEYS 3 y Alesis Harmony 61.",
  },
  {
    id: "controladores-midi-usb",
    name: "Controladores MIDI USB y Producción",
    shortName: "Controladores MIDI",
    icon: "🎛️",
    badge: "Akai MPK Mini MK3 · Arturia MiniLab 3 · KeyLab 49 · Novation Launchkey · M-Audio",
    accent: "#0a2a9c",
    description:
      "Teclados controladores MIDI de 25, 37, 49, 61 y 88 teclas con pads, faders y conexión USB-C o Bluetooth para tocar pianos virtuales VST, producir beats en PC/Mac y aprender en iPad.",
    seoTitle: "Teclados Controladores MIDI USB y Bluetooth para Home Studio y iPad",
    seoDescription:
      "Compara Akai MPK Mini MK3, Arturia MiniLab 3, KeyLab Essential 49 MK3, Novation Launchkey 49 MK4, M-Audio Keystation 61 y Nektar junto a guías de latencia y VSTs.",
  },
  {
    id: "sintetizadores-arrangers",
    name: "Sintetizadores y Teclados Arranger",
    shortName: "Sintetizadores",
    icon: "⚡",
    badge: "Korg Minilogue XD · Arturia MicroFreak · Yamaha Reface · Roland AIRA · Korg EK-50",
    accent: "#c8101a",
    description:
      "Sintetizadores analógicos, híbridos y FM accesibles para aprender diseño sonoro desde cero, además de teclados arranger con acompañamientos profesionales para tocar en directo o componer.",
    seoTitle: "Sintetizadores para Principiantes y Teclados Arranger — Guías y Análisis",
    seoDescription:
      "Descubre Korg Minilogue XD, Monologue, Volca, Arturia MicroFreak, MiniFreak, Yamaha Reface CS/CP/DX, Roland AIRA Compact y teclados arranger con ritmos.",
  },
  {
    id: "pedales-soportes-accesorios",
    name: "Pedales, Soportes, Banquetas y Auriculares",
    shortName: "Accesorios y Pedales",
    icon: "🎧",
    badge: "M-Audio SP-2 · Yamaha FC4A · Roland DP-10 · Soportes Z/X · Songmics · ATH-M40x",
    accent: "#7a4a00",
    description:
      "Todo el equipamiento esencial para tocar cómodo y sin lesiones: pedales de sustain con polaridad compatible, soportes en Z y doble X, muebles de madera, banquetas acolchadas y auriculares cerrados.",
    seoTitle: "Pedales de Sustain, Soportes de Teclado, Banquetas y Auriculares de Piano",
    seoDescription:
      "Compara M-Audio SP-2, Yamaha FC4A, Roland DP-10, soportes en Z y doble X, banquetas Songmics, auriculares Audio-Technica ATH-M20x/M40x y fundas de 88 teclas.",
  },
  {
    id: "aprendizaje-teoria-metodo",
    name: "Aprendizaje, Acordes, Apps y Mantenimiento",
    shortName: "Aprender y Teoría",
    icon: "📖",
    badge: "Acordes Pop · Lectura Musical · Rutinas 20 min · Simply Piano · Flowkey · Cuidado",
    accent: "#100d0c",
    description:
      "Guías prácticas en tendencia para aprender teclado o piano desde cero a cualquier edad: acordes esenciales, lectura sin frustración, independencia de manos, apps interactivas y cuidado del instrumento.",
    seoTitle: "Cómo Aprender a Tocar el Teclado y Piano desde Cero — Teoría, Apps y Cuidado",
    seoDescription:
      "Aprende acordes, escalas, lectura de partituras, postura sin dolor, uso del pedal sustain, apps como Simply Piano y Flowkey, y mantenimiento de tu piano digital.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
