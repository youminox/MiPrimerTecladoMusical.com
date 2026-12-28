#!/usr/bin/env node
/**
 * Builds the 300-article zero-cannibalization SEO plan (data/seo-plan.json)
 * for MiPrimerTecladoMusical.com:
 * - 150 Transactional: 65 single-product, 14 top-ranking, 16 brand, 30 product-type, 25 vs-comparison
 * - 150 Informational (Google Trends Spanish piano & keyboard learning, theory, MIDI, maintenance)
 * - 20 exact requiresImage: true (all Day-1 indexed)
 * - 60 Day-1 indexed (20%, balanced across all 7 clusters)
 * - 240 Vault (80%, 2/day = 60/month = 20%/month over 120 days, Round-Robin anti-collision)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-27";

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// The exact 20 Day-1 transactional slugs with unique realistic photography briefs
const IMAGE_BRIEFS = {
  "mejores-teclados-musicales-principiantes":
    "Sleek 61-key portable electronic musical keyboard on a modern double-X stand in a sunlit Spanish living room with sheet music on the stand and closed-back headphones resting beside it",
  "mejores-pianos-digitales-88-teclas-contrapesadas":
    "Full-size 88-key weighted digital piano in matte black on a sturdy Z-style stand next to a bright balcony window, sustain pedal on hardwood floor and warm oak interior",
  "mejores-teclados-musicales-ninos":
    "Colorful compact beginner musical keyboard positioned at child height on a light birch desk in a cozy kid bedroom with soft morning daylight and wooden toy shelves in bokeh",
  "mejores-pianos-digitales-mueble-casa":
    "Elegant dark rosewood cabinet digital piano with sliding key cover, three brass pedals and matching upholstered piano bench against a warm travertine living room wall",
  "mejores-controladores-midi-principiantes":
    "Compact 25-key USB MIDI controller keyboard with illuminated drum pads and rotary knobs beside a laptop and studio monitor speakers on a warm walnut home studio desk",
  "mejores-sintetizadores-principiantes":
    "Analog polyphonic synthesizer with tactile rotary knobs, small OLED waveform display and 37 slim keys on a minimalist dark slate music production table",
  "mejores-soportes-teclado-piano-digital":
    "Heavy-duty black steel Z-style keyboard stand firmly holding a full-length 88-key digital piano over natural oak parquet flooring in a tidy home practice room",
  "mejores-pedales-sustain-universales-piano":
    "Close-up editorial photograph of a classic chrome-lever metal piano sustain pedal resting on a woven wool rug beneath a digital piano stand with a braided audio cable",
  "mejores-banquetas-piano-teclado":
    "Tufted black leather padded wooden piano bench with music storage compartment neatly tucked in front of a console digital piano bathed in soft afternoon light",
  "mejores-auriculares-piano-digital":
    "Studio closed-back over-ear headphones with coiled cable and gold 6.35mm adapter resting gracefully across the ivory and ebony keys of a digital piano",
  "roland-fp-10":
    "Minimalist matte black 88-key portable digital piano with textured ivory-feel keys resting on a sleek modern stand in a bright Mediterranean apartment study",
  "yamaha-p-145":
    "Compact slim-profile 88-key black weighted digital piano on a matching wooden stand in a serene bedroom music corner with soft linen curtains",
  "roland-fp-30x":
    "Refined white 88-key portable digital piano with modern minimalist buttons, matching white wooden stand and tablet on music rest in a contemporary living space",
  "yamaha-psr-e383":
    "Portable 61-key touch-sensitive arranger keyboard with crisp central LCD screen and built-in stereo speakers placed on a bright birch studio table",
  "casio-casiotone-ct-s300":
    "Ultra-portable slim 61-key electronic keyboard with integrated carrying handle and pitch bend wheel resting beside a padded gig bag on a warm wood table",
  "korg-b2":
    "Clean Japanese-designed 88-key weighted digital piano in satin black with sleek angled front speaker grille and wide sheet-music rest in a minimalist studio",
  "alesis-recital-pro":
    "Full 88-key hammer-action beginner digital piano in brushed dark finish placed on a collapsible metal stand next to a guitar and acoustic room plants",
  "akai-mpk-mini-mk3":
    "Compact 25-key beatmaker MIDI controller featuring red-accented MPC-style velocity pads and pitch joystick on a clean creator desk next to studio headphones",
  "yamaha-arius-ydp-145":
    "Classic black walnut home console digital piano with three fixed metal pedals, open key lid and warm pendant lamp illuminating open piano scores",
  "roland-fp-10-vs-yamaha-p-145":
    "Two full-size 88-key black portable digital pianos arranged on a sleek two-tier studio keyboard stand for side-by-side comparison in a sunlit acoustic practice room",
};

// 1) 65 SINGLE-PRODUCT TRANSACTIONAL ITEMS
const SINGLE_PRODUCTS = [
  // Cluster 1: pianos-digitales-portatiles (25)
  ["roland-fp-10", "pianos-digitales-portatiles", "Roland FP-10: Análisis del Teclado PHA-4, Opiniones y Precio", "roland fp-10 opiniones", ["Roland FP-10", "Yamaha P-145", "Korg B2"]],
  ["yamaha-p-145", "pianos-digitales-portatiles", "Yamaha P-145: Análisis Completo, Teclado GHC y Opiniones", "yamaha p-145 analisis", ["Yamaha P-145", "Roland FP-10", "Casio CDP-S110"]],
  ["roland-fp-30x", "pianos-digitales-portatiles", "Roland FP-30X: Análisis, Bluetooth Audio y si Vale la Pena", "roland fp-30x opiniones", ["Roland FP-30X", "Yamaha P-225", "Casio PX-S1100"]],
  ["yamaha-p-225", "pianos-digitales-portatiles", "Yamaha P-225: Reseña Técnica, Motor CFX y Comparativa", "yamaha p-225 opiniones", ["Yamaha P-225", "Roland FP-30X", "Kawai ES120"]],
  ["yamaha-p-45", "pianos-digitales-portatiles", "Yamaha P-45: ¿Sigue Valiendo la Pena Comprarlo Frente al P-145?", "yamaha p-45 opiniones", ["Yamaha P-45", "Yamaha P-145", "Roland FP-10"]],
  ["yamaha-p-525", "pianos-digitales-portatiles", "Yamaha P-525: Análisis de Teclas de Madera GrandTouch-S", "yamaha p-525 analisis", ["Yamaha P-525", "Roland FP-90X", "Kawai ES520"]],
  ["yamaha-p-s500", "pianos-digitales-portatiles", "Yamaha P-S500: Análisis del Piano Inteligente con Stream Lights", "yamaha p-s500 analisis", ["Yamaha P-S500", "Yamaha P-225", "Roland FP-30X"]],
  ["roland-fp-60x", "pianos-digitales-portatiles", "Roland FP-60X: Análisis para Escenario, Altavoces y Directo", "roland fp-60x opiniones", ["Roland FP-60X", "Roland FP-30X", "Kawai ES520"]],
  ["roland-fp-90x", "pianos-digitales-portatiles", "Roland FP-90X: Análisis del Teclado Híbrido PHA-50 de Gama Alta", "roland fp-90x analisis", ["Roland FP-90X", "Yamaha P-525", "Casio PX-S5000"]],
  ["roland-fp-e50", "pianos-digitales-portatiles", "Roland FP-E50: Piano Digital 88 Teclas con Motor Arranger ZEN-Core", "roland fp-e50 opiniones", ["Roland FP-E50", "Korg XE20", "Roland FP-30X"]],
  ["casio-cdp-s110", "pianos-digitales-portatiles", "Casio CDP-S110: Análisis del Piano 88 Contrapesadas Ultracompacto", "casio cdp-s110 opiniones", ["Casio CDP-S110", "Yamaha P-145", "Alesis Recital Pro"]],
  ["casio-cdp-s360", "pianos-digitales-portatiles", "Casio CDP-S360: Piano Contrapesado con 700 Tonos y Ritmos", "casio cdp-s360 analisis", ["Casio CDP-S360", "Casio CDP-S110", "Korg XE20"]],
  ["casio-privia-px-s1100", "pianos-digitales-portatiles", "Casio Privia PX-S1100: Análisis del Piano 88 Teclas Más Delgado", "casio privia px-s1100 opiniones", ["Casio Privia PX-S1100", "Roland FP-30X", "Yamaha P-225"]],
  ["casio-privia-px-s3100", "pianos-digitales-portatiles", "Casio Privia PX-S3100: Reseña con Ritmos, Pantalla y Pitch Bend", "casio privia px-s3100 analisis", ["Casio Privia PX-S3100", "Casio PX-S1100", "Roland FP-E50"]],
  ["casio-privia-px-s5000", "pianos-digitales-portatiles", "Casio Privia PX-S5000: Teclado Smart Hybrid de Madera y Resina", "casio privia px-s5000 opiniones", ["Casio Privia PX-S5000", "Yamaha P-525", "Roland FP-60X"]],
  ["korg-b2", "pianos-digitales-portatiles", "Korg B2: Análisis del Tacto NH, Altavoces y Opiniones Reales", "korg b2 opiniones", ["Korg B2", "Yamaha P-145", "Roland FP-10"]],
  ["korg-liano", "pianos-digitales-portatiles", "Korg Liano: Análisis del Piano 88 Teclas Ultraligero de 6 kg", "korg liano opiniones", ["Korg Liano", "Yamaha NP-35 Piaggero", "Korg B2"]],
  ["korg-xe20", "pianos-digitales-portatiles", "Korg XE20: Piano Digital Contrapesado con Acompañamiento Automático", "korg xe20 analisis", ["Korg XE20", "Roland FP-E50", "Casio CDP-S360"]],
  ["kawai-es120", "pianos-digitales-portatiles", "Kawai ES120: Análisis, Sonido Shigeru Kawai y Tacto RHC", "kawai es120 opiniones", ["Kawai ES120", "Roland FP-30X", "Yamaha P-225"]],
  ["kawai-es520", "pianos-digitales-portatiles", "Kawai ES520: Reseña de Gama Media-Alta con Teclado RHC II", "kawai es520 analisis", ["Kawai ES520", "Roland FP-60X", "Kawai ES120"]],
  ["alesis-recital-pro", "pianos-digitales-portatiles", "Alesis Recital Pro: Análisis del 88 Contrapesadas Económico", "alesis recital pro opiniones", ["Alesis Recital Pro", "Donner DEP-20", "Casio CDP-S110"]],
  ["alesis-recital", "pianos-digitales-portatiles", "Alesis Recital: Análisis de sus 88 Teclas Semicontrapesadas", "alesis recital opiniones", ["Alesis Recital", "Alesis Recital Pro", "Donner DEP-10"]],
  ["alesis-prestige-artist", "pianos-digitales-portatiles", "Alesis Prestige Artist: 88 Teclas Martillo y 256 Voces de Polifonía", "alesis prestige artist analisis", ["Alesis Prestige Artist", "Roland FP-10", "Yamaha P-145"]],
  ["donner-dep-20", "pianos-digitales-portatiles", "Donner DEP-20: Análisis del Superventas 88 Contrapesadas en Amazon", "donner dep-20 opiniones", ["Donner DEP-20", "Alesis Recital Pro", "Casio CDP-S110"]],
  ["donner-dep-10", "pianos-digitales-portatiles", "Donner DEP-10: Análisis del 88 Semicontrapesadas para Empezar", "donner dep-10 opiniones", ["Donner DEP-10", "Alesis Recital", "Donner DEP-20"]],

  // Cluster 2: pianos-digitales-mueble (14)
  ["yamaha-arius-ydp-145", "pianos-digitales-mueble", "Yamaha Arius YDP-145: Análisis Completo del Piano de Mueble", "yamaha arius ydp-145 opiniones", ["Yamaha Arius YDP-145", "Roland RP107", "Casio Celviano AP-270"]],
  ["yamaha-arius-ydp-165", "pianos-digitales-mueble", "Yamaha Arius YDP-165: Análisis del Teclado GH3 y Potencia Sonora", "yamaha arius ydp-165 opiniones", ["Yamaha Arius YDP-165", "Yamaha Arius YDP-145", "Kawai KDP120"]],
  ["yamaha-arius-ydp-105", "pianos-digitales-mueble", "Yamaha Arius YDP-105: El Piano de Consola Más Accesible de Yamaha", "yamaha arius ydp-105 analisis", ["Yamaha Arius YDP-105", "Donner DDP-80", "Casio Privia PX-770"]],
  ["yamaha-arius-ydp-s35", "pianos-digitales-mueble", "Yamaha Arius YDP-S35: Piano de Mueble Slim para Pisos Pequeños", "yamaha arius ydp-s35 opiniones", ["Yamaha Arius YDP-S35", "Roland F107", "Korg LP-380U"]],
  ["casio-celviano-ap-270", "pianos-digitales-mueble", "Casio Celviano AP-270: Análisis del Mueble Clásico de Estudio", "casio celviano ap-270 opiniones", ["Casio Celviano AP-270", "Yamaha Arius YDP-145", "Casio Privia PX-770"]],
  ["casio-celviano-ap-470", "pianos-digitales-mueble", "Casio Celviano AP-470: Tapa Acústica Abatible y 256 Voces", "casio celviano ap-470 analisis", ["Casio Celviano AP-470", "Yamaha Arius YDP-165", "Roland RP701"]],
  ["casio-privia-px-770", "pianos-digitales-mueble", "Casio Privia PX-770: Análisis del Piano de Consola Compacto", "casio privia px-770 opiniones", ["Casio Privia PX-770", "Yamaha Arius YDP-105", "Roland F107"]],
  ["casio-privia-px-870", "pianos-digitales-mueble", "Casio Privia PX-870: Sistema de 4 Altavoces y Proyección Sonora", "casio privia px-870 analisis", ["Casio Privia PX-870", "Yamaha Arius YDP-165", "Casio Celviano AP-470"]],
  ["roland-rp107", "pianos-digitales-mueble", "Roland RP107: Análisis del Piano de Mueble con Teclado PHA-4", "roland rp107 opiniones", ["Roland RP107", "Yamaha Arius YDP-145", "Roland F107"]],
  ["roland-f107", "pianos-digitales-mueble", "Roland F107: Diseño Minimalista Moderno y Bluetooth Integrado", "roland f107 opiniones", ["Roland F107", "Yamaha Arius YDP-S35", "Roland RP107"]],
  ["roland-rp701", "pianos-digitales-mueble", "Roland RP701: Piano Familiar Intuitivo con Bluetooth Audio", "roland rp701 analisis", ["Roland RP701", "Yamaha Arius YDP-165", "Kawai KDP120"]],
  ["korg-lp-380u", "pianos-digitales-mueble", "Korg LP-380U: Piano de Mueble Slim Japonés con Teclado RH3", "korg lp-380u opiniones", ["Korg LP-380U", "Roland F107", "Yamaha Arius YDP-S35"]],
  ["kawai-kdp120", "pianos-digitales-mueble", "Kawai KDP120: Análisis del Favorito de Profesores y Conservatorios", "kawai kdp120 opiniones", ["Kawai KDP120", "Yamaha Arius YDP-145", "Roland RP107"]],
  ["donner-ddp-80", "pianos-digitales-mueble", "Donner DDP-80: Análisis del Piano de Madera Minimalista de Amazon", "donner ddp-80 opiniones", ["Donner DDP-80", "Yamaha Arius YDP-105", "Casio Privia PX-770"]],

  // Cluster 3: teclados-portatiles-principiantes (18)
  ["yamaha-psr-e383", "teclados-portatiles-principiantes", "Yamaha PSR-E383: Análisis del Rey de 61 Teclas con Sensibilidad", "yamaha psr-e383 opiniones", ["Yamaha PSR-E383", "Casio CT-S300", "Casio CT-X700"]],
  ["yamaha-psr-f52", "teclados-portatiles-principiantes", "Yamaha PSR-F52: Análisis del Teclado de Iniciación Económico", "yamaha psr-f52 opiniones", ["Yamaha PSR-F52", "Casio CT-S200", "Yamaha PSR-E383"]],
  ["yamaha-psr-ew320", "teclados-portatiles-principiantes", "Yamaha PSR-EW320: Análisis del Teclado Portátil de 76 Teclas", "yamaha psr-ew320 opiniones", ["Yamaha PSR-EW320", "Yamaha NP-35 Piaggero", "Yamaha PSR-E383"]],
  ["yamaha-psr-e473", "teclados-portatiles-principiantes", "Yamaha PSR-E473: Análisis Avanzado con Quick Sampling y USB Audio", "yamaha psr-e473 opiniones", ["Yamaha PSR-E473", "Roland GO:KEYS 3", "Casio CT-X3000"]],
  ["yamaha-ez-310", "teclados-portatiles-principiantes", "Yamaha EZ-310: Análisis del Teclado de 61 Teclas Iluminadas", "yamaha ez-310 opiniones", ["Yamaha EZ-310", "Casio LK-S250", "Yamaha PSR-E383"]],
  ["yamaha-np-15-piaggero", "teclados-portatiles-principiantes", "Yamaha NP-15 Piaggero: Teclado Ligero Estilo Piano de 61 Teclas", "yamaha np-15 piaggero opiniones", ["Yamaha NP-15 Piaggero", "Casio CT-S1", "Yamaha NP-35 Piaggero"]],
  ["yamaha-np-35-piaggero", "teclados-portatiles-principiantes", "Yamaha NP-35 Piaggero: 76 Teclas Graded Soft Touch Ultraligero", "yamaha np-35 piaggero opiniones", ["Yamaha NP-35 Piaggero", "Korg Liano", "Yamaha PSR-EW320"]],
  ["yamaha-pss-a50", "teclados-portatiles-principiantes", "Yamaha PSS-A50: Miniteclado de 37 Teclas Sensibles con Arpegiador", "yamaha pss-a50 opiniones", ["Yamaha PSS-A50", "Casio SA-81", "Akai MPK Mini MK3"]],
  ["casio-casiotone-ct-s300", "teclados-portatiles-principiantes", "Casio Casiotone CT-S300: Análisis de 61 Teclas Sensibles y Asa", "casio casiotone ct-s300 opiniones", ["Casio Casiotone CT-S300", "Yamaha PSR-E383", "Casio CT-S200"]],
  ["casio-casiotone-ct-s200", "teclados-portatiles-principiantes", "Casio Casiotone CT-S200: Análisis, Pros y Diferencias con el S300", "casio casiotone ct-s200 opiniones", ["Casio Casiotone CT-S200", "Yamaha PSR-F52", "Casio CT-S300"]],
  ["casio-casiotone-ct-s1", "teclados-portatiles-principiantes", "Casio Casiotone CT-S1: Análisis del Teclado Minimalista Motor AiX", "casio casiotone ct-s1 opiniones", ["Casio Casiotone CT-S1", "Yamaha NP-15 Piaggero", "Roland GO:PIANO"]],
  ["casio-casiotone-lk-s250", "teclados-portatiles-principiantes", "Casio Casiotone LK-S250: Teclas Iluminadas con Step-Up Lesson", "casio lk-s250 opiniones", ["Casio Casiotone LK-S250", "Yamaha EZ-310", "Casio CT-S300"]],
  ["casio-ct-x700", "teclados-portatiles-principiantes", "Casio CT-X700: Análisis del Teclado 61 Teclas con Sonido AiX", "casio ct-x700 opiniones", ["Casio CT-X700", "Yamaha PSR-E383", "Casio CT-S300"]],
  ["casio-sa-81", "teclados-portatiles-principiantes", "Casio SA-81: Análisis del Miniteclado de 44 Teclas para Niños", "casio sa-81 opiniones", ["Casio SA-81", "Yamaha PSS-F30", "Yamaha PSR-F52"]],
  ["roland-go-keys-3", "teclados-portatiles-principiantes", "Roland GO:KEYS 3: Teclado Creativo con ZEN-Core y Bluetooth", "roland go keys 3 opiniones", ["Roland GO:KEYS 3", "Yamaha PSR-E473", "Casio CT-S1"]],
  ["roland-go-piano-61", "teclados-portatiles-principiantes", "Roland GO:PIANO (GO-61P): 61 Teclas Tipo Piano con Bluetooth", "roland go piano 61 opiniones", ["Roland GO:PIANO", "Casio CT-S1", "Yamaha NP-15 Piaggero"]],
  ["alesis-harmony-61-mk3", "teclados-portatiles-principiantes", "Alesis Harmony 61 MKIII: Análisis del Pack Completo en Amazon", "alesis harmony 61 mk3 opiniones", ["Alesis Harmony 61 MKIII", "RockJam RJ661", "Yamaha PSR-F52"]],
  ["rockjam-rj661-kit", "teclados-portatiles-principiantes", "RockJam RJ661: Análisis del Kit Superventas de 61 Teclas", "rockjam rj661 opiniones", ["RockJam RJ661", "Alesis Harmony 61 MKIII", "Casio CT-S200"]],

  // Cluster 4: controladores-midi-usb (6)
  ["akai-mpk-mini-mk3", "controladores-midi-usb", "Akai MPK Mini MK3: Análisis del Controlador MIDI Más Vendido", "akai mpk mini mk3 opiniones", ["Akai MPK Mini MK3", "Arturia MiniLab 3", "Novation Launchkey Mini 25 MK4"]],
  ["akai-mpk-mini-plus", "controladores-midi-usb", "Akai MPK Mini Plus: 37 Teclas, Secuenciador y Pads MPC", "akai mpk mini plus opiniones", ["Akai MPK Mini Plus", "Akai MPK Mini MK3", "Arturia KeyStep 37"]],
  ["arturia-minilab-3", "controladores-midi-usb", "Arturia MiniLab 3: Análisis, Analog Lab y Tacto de 25 Teclas", "arturia minilab 3 opiniones", ["Arturia MiniLab 3", "Akai MPK Mini MK3", "M-Audio Oxygen Pro Mini"]],
  ["arturia-keylab-essential-49-mk3", "controladores-midi-usb", "Arturia KeyLab Essential 49 MK3: Análisis para Home Studio", "arturia keylab essential 49 mk3 opiniones", ["Arturia KeyLab Essential 49 MK3", "Novation Launchkey 49 MK4", "M-Audio Oxygen 49 MKV"]],
  ["novation-launchkey-49-mk4", "controladores-midi-usb", "Novation Launchkey 49 MK4: Integración Ableton y Modos de Acordes", "novation launchkey 49 mk4 opiniones", ["Novation Launchkey 49 MK4", "Arturia KeyLab Essential 49 MK3", "Nektar Impact GX61"]],
  ["m-audio-keystation-61-mk3", "controladores-midi-usb", "M-Audio Keystation 61 MK3: Controlador MIDI Limpio de 61 Teclas", "m-audio keystation 61 mk3 opiniones", ["M-Audio Keystation 61 MK3", "Nektar Impact GX61", "Arturia KeyLab Essential 61 MK3"]],

  // Cluster 5: sintetizadores-arrangers (1)
  ["korg-minilogue-xd", "sintetizadores-arrangers", "Korg Minilogue XD: Análisis del Sintetizador Híbrido para Empezar", "korg minilogue xd opiniones", ["Korg Minilogue XD", "Arturia MiniFreak", "Yamaha Reface CS"]],

  // Cluster 6: pedales-soportes-accesorios (1)
  ["m-audio-sp-2", "pedales-soportes-accesorios", "M-Audio SP-2: Análisis del Pedal de Sustain Universal Nº 1", "m-audio sp-2 opiniones", ["M-Audio SP-2", "Yamaha FC4A", "Roland DP-10"]],
];

// 2) 14 TOP-RANKING PILLARS
const TOP_RANKINGS = [
  ["mejores-teclados-musicales-principiantes", "teclados-portatiles-principiantes", "Mejores Teclados Musicales para Principiantes Calidad Precio", "mejores teclados musicales principiantes", ["Yamaha PSR-E383", "Casio CT-S300", "Yamaha PSR-F52", "Casio CT-S1", "Alesis Harmony 61 MKIII"]],
  ["mejores-pianos-digitales-88-teclas-contrapesadas", "pianos-digitales-portatiles", "Mejores Pianos Digitales de 88 Teclas Contrapesadas en Amazon", "mejores pianos digitales 88 teclas contrapesadas", ["Roland FP-10", "Yamaha P-145", "Roland FP-30X", "Yamaha P-225", "Korg B2", "Donner DEP-20"]],
  ["mejores-teclados-musicales-ninos", "teclados-portatiles-principiantes", "Mejores Teclados Musicales para Niños según Edad y Aprendizaje", "mejores teclados musicales para ninos", ["Casio SA-81", "Yamaha PSR-F52", "Yamaha EZ-310", "Casio LK-S250", "Alesis Melody 61 MKII"]],
  ["mejores-pianos-digitales-mueble-casa", "pianos-digitales-mueble", "Mejores Pianos Digitales de Mueble con 3 Pedales para Casa", "mejores pianos digitales de mueble", ["Yamaha Arius YDP-145", "Roland RP107", "Casio Celviano AP-270", "Kawai KDP120", "Donner DDP-80"]],
  ["mejores-controladores-midi-principiantes", "controladores-midi-usb", "Mejores Teclados Controladores MIDI para Principiantes en Amazon", "mejores controladores midi principiantes", ["Arturia MiniLab 3", "Akai MPK Mini MK3", "Arturia KeyLab Essential 49 MK3", "Novation Launchkey 49 MK4", "M-Audio Keystation 61 MK3"]],
  ["mejores-sintetizadores-principiantes", "sintetizadores-arrangers", "Mejores Sintetizadores para Principiantes y Aprender Síntesis", "mejores sintetizadores principiantes", ["Korg Minilogue XD", "Arturia MicroFreak", "Yamaha Reface CS", "Korg Monologue", "Roland AIRA Compact S-1"]],
  ["mejores-soportes-teclado-piano-digital", "pedales-soportes-accesorios", "Mejores Soportes para Teclado Musical y Piano Digital 88 Teclas", "mejores soportes para teclado musical", ["Liquid Stands Z-Style", "RockJam Xfinity Doble X", "Yamaha L-100", "Roland KSC-70"]],
  ["mejores-pedales-sustain-universales-piano", "pedales-soportes-accesorios", "Mejores Pedales de Sustain Universales y Damper para Teclado", "mejores pedales de sustain teclado", ["M-Audio SP-2", "Roland DP-10", "Yamaha FC4A", "Yamaha FC3A", "Nektar NP-2"]],
  ["mejores-banquetas-piano-teclado", "pedales-soportes-accesorios", "Mejores Banquetas y Bancos Regulables para Piano y Teclado", "mejores banquetas para piano", ["Songmics Banqueta con Cajón", "RockJam Banqueta Plegable", "Casio CB-7", "Roland BNC-05"]],
  ["mejores-auriculares-piano-digital", "pedales-soportes-accesorios", "Mejores Auriculares Cerrados para Tocar Piano Digital sin Latencia", "mejores auriculares para piano digital", ["Audio-Technica ATH-M40x", "Audio-Technica ATH-M20x", "Sony MDR-7506", "Sennheiser HD 206"]],
  ["mejores-teclados-76-teclas", "teclados-portatiles-principiantes", "Mejores Teclados Musicales de 76 Teclas Portátiles Calidad Precio", "mejores teclados musicales 76 teclas", ["Yamaha PSR-EW320", "Yamaha NP-35 Piaggero", "Casio CT-S1-76", "Yamaha PSR-EW425"]],
  ["mejores-controladores-midi-88-teclas-contrapesadas", "controladores-midi-usb", "Mejores Controladores MIDI de 88 Teclas Contrapesadas para Estudio", "mejores controladores midi 88 teclas", ["M-Audio Hammer 88", "Arturia KeyLab Essential 88 MK3", "Studiologic SL88 Studio", "Nektar Impact LX88+"]],
  ["mejores-fundas-estuches-teclado-piano", "pedales-soportes-accesorios", "Mejores Fundas Acolchadas y Estuches para Teclado 61 y 88 Teclas", "mejores fundas para teclado musical", ["Gator Cases GKB-88", "RockJam Funda 61 Teclas", "Yamaha SC-KB850", "Casio SC-800P"]],
  ["mejores-kits-teclado-completo-principiantes", "aprendizaje-teoria-metodo", "Mejores Kits de Teclado Musical Completo con Soporte y Banqueta", "mejores kits teclado musical completo", ["Alesis Harmony 61 MKIII", "RockJam RJ661", "Yamaha PSR-E383 Pack", "Donner DEP-20 Pack"]],
];

// 3) 16 BRAND COMMERCIAL GUIDES
const BRANDS = [
  ["teclados-pianos-yamaha", "pianos-digitales-portatiles", "Mejores Teclados y Pianos Digitales Yamaha: Comparativa de Gamas", "mejores teclados y pianos yamaha", ["Yamaha P-145", "Yamaha P-225", "Yamaha PSR-E383", "Yamaha Arius YDP-145"]],
  ["pianos-teclados-roland", "pianos-digitales-portatiles", "Mejores Pianos Digitales y Teclados Roland: FP, GO y Mueble", "mejores pianos digitales roland", ["Roland FP-10", "Roland FP-30X", "Roland RP107", "Roland GO:KEYS 3"]],
  ["teclados-pianos-casio", "teclados-portatiles-principiantes", "Mejores Teclados y Pianos Casio: Casiotone, Privia y Celviano", "mejores teclados casio", ["Casio CT-S300", "Casio CT-S1", "Casio CDP-S110", "Casio Privia PX-S1100"]],
  ["pianos-sintetizadores-korg", "sintetizadores-arrangers", "Mejores Pianos Digitales y Sintetizadores Korg en Amazon", "mejores pianos y sintetizadores korg", ["Korg B2", "Korg Liano", "Korg Minilogue XD", "Korg LP-380U"]],
  ["pianos-digitales-kawai", "pianos-digitales-mueble", "Mejores Pianos Digitales Kawai: Serie ES Portátil y KDP Mueble", "mejores pianos digitales kawai", ["Kawai ES120", "Kawai ES520", "Kawai KDP120"]],
  ["teclados-pianos-alesis", "pianos-digitales-portatiles", "Mejores Teclados y Pianos Alesis Calidad Precio en Amazon", "mejores teclados alesis", ["Alesis Recital Pro", "Alesis Recital", "Alesis Harmony 61 MKIII", "Alesis Prestige Artist"]],
  ["pianos-digitales-donner", "pianos-digitales-portatiles", "Pianos Digitales Donner en Amazon: ¿Valen la Pena DEP-20 y DDP-80?", "pianos digitales donner opiniones", ["Donner DEP-20", "Donner DEP-10", "Donner DDP-80", "Donner DDP-100"]],
  ["teclados-rockjam-amazon", "teclados-portatiles-principiantes", "Teclados Musicales RockJam en Amazon: Qué Kit Elegir y Cuándo Evitar", "teclados rockjam opiniones", ["RockJam RJ661", "RockJam RJ761", "RockJam Xfinity"]],
  ["controladores-midi-sintetizadores-arturia", "controladores-midi-usb", "Mejores Controladores MIDI y Sintetizadores Arturia en Amazon", "mejores teclados arturia", ["Arturia MiniLab 3", "Arturia KeyLab Essential 49 MK3", "Arturia MicroFreak", "Arturia MiniFreak"]],
  ["controladores-midi-akai-professional", "controladores-midi-usb", "Mejores Teclados MIDI Akai Professional: MPK Mini MK3 y Plus", "mejores teclados midi akai", ["Akai MPK Mini MK3", "Akai MPK Mini Plus", "Akai MPK249"]],
  ["controladores-midi-novation", "controladores-midi-usb", "Mejores Teclados Controladores Novation: Launchkey y FLkey", "mejores teclados midi novation", ["Novation Launchkey Mini 25 MK4", "Novation Launchkey 49 MK4", "Novation FLkey 37"]],
  ["controladores-midi-m-audio", "controladores-midi-usb", "Mejores Teclados MIDI y Pedales M-Audio para Empezar en Casa", "mejores teclados m-audio", ["M-Audio Keystation 61 MK3", "M-Audio Oxygen 49 MKV", "M-Audio Hammer 88", "M-Audio SP-2"]],
  ["controladores-midi-nektar", "controladores-midi-usb", "Mejores Controladores MIDI Nektar Económicos: SE49 e Impact GX", "controladores midi nektar opiniones", ["Nektar SE49", "Nektar Impact GX61", "Nektar NP-2"]],
  ["teclados-native-instruments-komplete", "controladores-midi-usb", "Teclados Native Instruments Komplete Kontrol: M32 y Serie A", "native instruments komplete kontrol", ["Komplete Kontrol M32", "Komplete Kontrol A49", "Komplete Kontrol A61"]],
  ["sintetizadores-behringer-economicos", "sintetizadores-arrangers", "Mejores Sintetizadores Behringer Analógicos Económicos en Amazon", "sintetizadores behringer economicos", ["Behringer Poly D", "Behringer Model D", "Behringer MS-1"]],
  ["auriculares-audio-technica-piano", "pedales-soportes-accesorios", "Auriculares Audio-Technica para Piano Digital: M20x, M40x y M50x", "auriculares audio-technica para piano", ["Audio-Technica ATH-M20x", "Audio-Technica ATH-M40x", "Audio-Technica ATH-M50x"]],
];

// 4) 30 PRODUCT-TYPE SEGMENTED COMMERCIAL GUIDES
const PRODUCT_TYPES = [
  ["teclados-61-teclas-con-sensibilidad", "teclados-portatiles-principiantes", "Mejores Teclados de 61 Teclas con Sensibilidad a la Pulsación", "teclados 61 teclas con sensibilidad", ["Yamaha PSR-E383", "Casio CT-S300", "Casio CT-S1", "Casio CT-X700"]],
  ["teclados-teclas-iluminadas-aprender", "teclados-portatiles-principiantes", "Mejores Teclados con Teclas Iluminadas para Aprender Rápido", "teclados con teclas iluminadas", ["Yamaha EZ-310", "Casio LK-S250", "Casio LK-S450"]],
  ["teclados-musicales-ninos-3-a-6-anos", "teclados-portatiles-principiantes", "Mejores Teclados Musicales para Niños de 3 a 6 Años (Sin Juguetes)", "teclados musicales ninos 3 a 6 anos", ["Casio SA-81", "Casio SA-51", "Yamaha PSS-F30"]],
  ["teclados-musicales-ninos-7-a-12-anos", "teclados-portatiles-principiantes", "Mejores Teclados Musicales para Niños de 7 a 12 Años en Edad Escolar", "teclados musicales ninos 7 a 12 anos", ["Yamaha PSR-E383", "Casio CT-S300", "Yamaha EZ-310", "Yamaha PSR-F52"]],
  ["teclados-musicales-adultos-principiantes", "teclados-portatiles-principiantes", "Mejores Teclados y Pianos para Adultos Principiantes desde Cero", "mejores teclados para adultos principiantes", ["Roland FP-10", "Yamaha P-145", "Yamaha PSR-E383", "Casio CT-S1"]],
  ["pianos-digitales-menos-de-500", "pianos-digitales-portatiles", "Mejores Pianos Digitales Contrapesados por Menos de 500 € / USD", "pianos digitales menos de 500 euros", ["Roland FP-10", "Yamaha P-145", "Korg B2", "Casio CDP-S110"]],
  ["pianos-digitales-menos-de-300", "pianos-digitales-portatiles", "Mejores Pianos de 88 Teclas Baratos por Menos de 350 € / USD", "pianos digitales baratos menos de 350", ["Donner DEP-20", "Alesis Recital Pro", "Alesis Recital", "Donner DEP-10"]],
  ["teclados-musicales-menos-de-150", "teclados-portatiles-principiantes", "Mejores Teclados Musicales Baratos por Menos de 150 € / USD", "teclados musicales menos de 150 euros", ["Casio CT-S300", "Yamaha PSR-F52", "Casio CT-S200", "Alesis Harmony 61 MKIII"]],
  ["pianos-digitales-compactos-pisos-pequenos", "pianos-digitales-mueble", "Mejores Pianos Digitales Compactos y Slim para Pisos Pequeños", "pianos digitales compactos pisos pequenos", ["Casio Privia PX-S1100", "Yamaha Arius YDP-S35", "Roland F107", "Korg LP-380U"]],
  ["pianos-digitales-blancos-decoracion", "pianos-digitales-mueble", "Mejores Pianos Digitales Blancos Modernos para Salón y Estudio", "pianos digitales blancos", ["Roland FP-30X Blanco", "Casio PX-S1100 Blanco", "Yamaha YDP-145 Blanco", "Korg B2 Blanco"]],
  ["pianos-digitales-teclas-madera", "pianos-digitales-portatiles", "Mejores Pianos Digitales con Teclas de Madera Real en Amazon", "pianos digitales teclas de madera", ["Yamaha P-525", "Roland FP-90X", "Casio Privia PX-S5000"]],
  ["pianos-digitales-bluetooth-audio-midi", "pianos-digitales-portatiles", "Mejores Pianos Digitales con Bluetooth Audio y MIDI para Apps", "pianos digitales con bluetooth", ["Roland FP-30X", "Casio PX-S1100", "Roland RP107", "Kawai ES120"]],
  ["teclados-musicales-a-pilas-portatiles", "teclados-portatiles-principiantes", "Mejores Teclados Musicales a Pilas para Tocar en Cualquier Lugar", "teclados musicales a pilas portatiles", ["Casio CT-S300", "Casio CT-S1", "Korg Liano", "Roland GO:KEYS 3"]],
  ["controladores-midi-25-teclas-compactos", "controladores-midi-usb", "Mejores Controladores MIDI de 25 Teclas para Mochila y Escritorio", "controladores midi 25 teclas", ["Arturia MiniLab 3", "Akai MPK Mini MK3", "Novation Launchkey Mini 25 MK4"]],
  ["controladores-midi-49-teclas", "controladores-midi-usb", "Mejores Teclados Controladores MIDI de 49 Teclas Calidad Precio", "controladores midi 49 teclas", ["Arturia KeyLab Essential 49 MK3", "Novation Launchkey 49 MK4", "M-Audio Oxygen 49 MKV", "Nektar SE49"]],
  ["controladores-midi-61-teclas", "controladores-midi-usb", "Mejores Controladores MIDI de 61 Teclas para Tocar a Dos Manos", "controladores midi 61 teclas", ["M-Audio Keystation 61 MK3", "Arturia KeyLab Essential 61 MK3", "Nektar Impact GX61"]],
  ["controladores-midi-bluetooth-ipad", "controladores-midi-usb", "Mejores Teclados MIDI Bluetooth sin Cables para iPad y Mac", "teclados midi bluetooth ipad", ["Korg microKEY Air 37", "Roland GO:PIANO", "Casio CT-S1 con WU-BT10"]],
  ["sintetizadores-analogicos-economicos", "sintetizadores-arrangers", "Mejores Sintetizadores Analógicos Reales Baratos para Empezar", "sintetizadores analogicos economicos", ["Korg Monologue", "Korg Minilogue XD", "Behringer Poly D", "Arturia MicroFreak"]],
  ["minisintetizadores-portatiles-altavoces", "sintetizadores-arrangers", "Mejores Minisintetizadores Portátiles con Altavoz Integrado", "minisintetizadores portatiles", ["Yamaha Reface CS", "Yamaha Reface DX", "Korg Volca Keys", "Roland AIRA Compact S-1"]],
  ["teclados-arranger-acompanamiento-automatico", "sintetizadores-arrangers", "Mejores Teclados Arranger con Ritmos y Acompañamiento Automático", "teclados arranger acompanamiento automatico", ["Korg EK-50", "Yamaha PSR-SX600", "Yamaha PSR-E473", "Roland FP-E50"]],
  ["soportes-teclado-tipo-z", "pedales-soportes-accesorios", "Mejores Soportes de Teclado Tipo Z Reforzados para 88 Teclas", "soportes teclado tipo z", ["Liquid Stands Z-Style", "Plixio Soporte Z", "On-Stage KS7350"]],
  ["soportes-teclado-doble-x", "pedales-soportes-accesorios", "Mejores Soportes de Teclado Doble X Plegables con Correas", "soportes teclado doble x", ["RockJam Xfinity Doble X", "Neewer Doble X", "Amazon Basics Doble X"]],
  ["muebles-madera-piano-digital-portatil", "pianos-digitales-mueble", "Mejores Muebles y Soportes de Madera para Pianos Portátiles", "muebles madera piano digital", ["Yamaha L-100", "Yamaha L-200", "Roland KSC-70", "Casio CS-46"]],
  ["pedales-triple-pedal-piano-digital", "pedales-soportes-accesorios", "Unidades de Triple Pedal para Piano Digital: Compatibilidad y Modelos", "triple pedal piano digital", ["Roland KPD-70", "Yamaha LP-1", "Casio SP-34"]],
  ["pedales-expresion-teclado-midi", "pedales-soportes-accesorios", "Mejores Pedales de Expresión y Volumen para Teclado y MIDI", "pedales de expresion teclado midi", ["M-Audio EX-P", "Roland EV-5", "Yamaha FC7"]],
  ["banquetas-piano-regulables-con-cajon", "pedales-soportes-accesorios", "Mejores Banquetas de Piano Regulables con Cajón para Partituras", "banquetas piano regulables con cajon", ["Songmics Banqueta Cajón", "Donner Banqueta Madera", "Yamaha B1"]],
  ["auriculares-cerrados-tocar-piano-noche", "pedales-soportes-accesorios", "Auriculares con Cable Largo y Jack 6,35 mm para Tocar Piano de Noche", "auriculares cable largo piano digital", ["Audio-Technica ATH-M20x", "Audio-Technica ATH-M40x", "Sony MDR-7506", "Sennheiser HD 206"]],
  ["metronomos-mecanicos-digitales-piano", "aprendizaje-teoria-metodo", "Mejores Metrónomos Mecánicos y Digitales para Estudiar Piano", "mejores metronomos para piano", ["Wittner Takell Piccolo", "Korg MA-2", "Donner DPM-1"]],
  ["atriles-partituras-luces-led-piano", "aprendizaje-teoria-metodo", "Mejores Atriles de Partituras y Lámparas LED Pinza para Piano", "atriles partituras y luces led piano", ["K&M Atril Orquesta", "Glocusent Lámpara LED Piano", "Donner Atril Plegable"]],
  ["monitores-altavoces-piano-digital-casa", "pedales-soportes-accesorios", "Mejores Altavoces y Monitores Activos para Amplificar tu Teclado", "altavoces para teclado musical casa", ["PreSonus Eris 3.5", "Edifier R1280DB", "Roland CM-30"]],
];

// 5) 25 VS-COMPARISON HEAD-TO-HEAD BATTLES
const VS_COMPARISONS = [
  ["roland-fp-10-vs-yamaha-p-145", "pianos-digitales-portatiles", "Roland FP-10 vs Yamaha P-145: Comparativa Real y Cuál Comprar", "roland fp-10 vs yamaha p-145", ["Roland FP-10", "Yamaha P-145"]],
  ["roland-fp-30x-vs-yamaha-p-225", "pianos-digitales-portatiles", "Roland FP-30X vs Yamaha P-225: Duelo de Pianos Portátiles 88 Teclas", "roland fp-30x vs yamaha p-225", ["Roland FP-30X", "Yamaha P-225"]],
  ["casio-ct-s300-vs-yamaha-psr-e383", "teclados-portatiles-principiantes", "Casio CT-S300 vs Yamaha PSR-E383: ¿Qué Teclado 61 Teclas Elegir?", "casio ct-s300 vs yamaha psr-e383", ["Casio Casiotone CT-S300", "Yamaha PSR-E383"]],
  ["akai-mpk-mini-mk3-vs-arturia-minilab-3", "controladores-midi-usb", "Akai MPK Mini MK3 vs Arturia MiniLab 3: Comparativa Definitiva", "akai mpk mini mk3 vs arturia minilab 3", ["Akai MPK Mini MK3", "Arturia MiniLab 3"]],
  ["korg-b2-vs-yamaha-p-145", "pianos-digitales-portatiles", "Korg B2 vs Yamaha P-145: Comparativa de Tacto, Altavoces y Precio", "korg b2 vs yamaha p-145", ["Korg B2", "Yamaha P-145"]],
  ["alesis-recital-vs-alesis-recital-pro", "pianos-digitales-portatiles", "Alesis Recital vs Alesis Recital Pro: Semicontrapesado o Martillo", "alesis recital vs alesis recital pro", ["Alesis Recital", "Alesis Recital Pro"]],
  ["donner-dep-20-vs-alesis-recital-pro", "pianos-digitales-portatiles", "Donner DEP-20 vs Alesis Recital Pro: Duelo Económico de 88 Teclas", "donner dep-20 vs alesis recital pro", ["Donner DEP-20", "Alesis Recital Pro"]],
  ["casio-px-s1100-vs-roland-fp-30x", "pianos-digitales-portatiles", "Casio Privia PX-S1100 vs Roland FP-30X: Diseño Slim vs Tacto PHA-4", "casio px-s1100 vs roland fp-30x", ["Casio Privia PX-S1100", "Roland FP-30X"]],
  ["yamaha-arius-ydp-145-vs-roland-rp107", "pianos-digitales-mueble", "Yamaha Arius YDP-145 vs Roland RP107: Qué Mueble Comprar en Casa", "yamaha ydp-145 vs roland rp107", ["Yamaha Arius YDP-145", "Roland RP107"]],
  ["casio-cdp-s110-vs-yamaha-p-145", "pianos-digitales-portatiles", "Casio CDP-S110 vs Yamaha P-145: Comparativa de Entrada 88 Teclas", "casio cdp-s110 vs yamaha p-145", ["Casio CDP-S110", "Yamaha P-145"]],
  ["yamaha-psr-f52-vs-casio-ct-s200", "teclados-portatiles-principiantes", "Yamaha PSR-F52 vs Casio CT-S200: Mejor Primer Teclado Económico", "yamaha psr-f52 vs casio ct-s200", ["Yamaha PSR-F52", "Casio Casiotone CT-S200"]],
  ["roland-go-keys-3-vs-yamaha-psr-e473", "sintetizadores-arrangers", "Roland GO:KEYS 3 vs Yamaha PSR-E473: Creatividad vs Arranger", "roland go keys 3 vs yamaha psr-e473", ["Roland GO:KEYS 3", "Yamaha PSR-E473"]],
  ["korg-liano-vs-yamaha-np-35-piaggero", "pianos-digitales-portatiles", "Korg Liano vs Yamaha NP-35 Piaggero: 88 Ligeras vs 76 Graduadas", "korg liano vs yamaha np-35", ["Korg Liano", "Yamaha NP-35 Piaggero"]],
  ["arturia-keylab-essential-49-vs-novation-launchkey-49", "controladores-midi-usb", "Arturia KeyLab Essential 49 MK3 vs Novation Launchkey 49 MK4", "arturia keylab essential 49 vs novation launchkey 49", ["Arturia KeyLab Essential 49 MK3", "Novation Launchkey 49 MK4"]],
  ["m-audio-sp-2-vs-yamaha-fc4a", "pedales-soportes-accesorios", "M-Audio SP-2 vs Yamaha FC4A: Qué Pedal de Sustain Conviene Más", "m-audio sp-2 vs yamaha fc4a", ["M-Audio SP-2", "Yamaha FC4A"]],
  ["yamaha-p-145-vs-yamaha-p-225", "pianos-digitales-portatiles", "Yamaha P-145 vs Yamaha P-225: ¿Compensa Pagar la Diferencia?", "yamaha p-145 vs yamaha p-225", ["Yamaha P-145", "Yamaha P-225"]],
  ["roland-fp-10-vs-roland-fp-30x", "pianos-digitales-portatiles", "Roland FP-10 vs Roland FP-30X: Diferencias Reales Más Allá del Tacto", "roland fp-10 vs roland fp-30x", ["Roland FP-10", "Roland FP-30X"]],
  ["yamaha-arius-ydp-145-vs-ydp-165", "pianos-digitales-mueble", "Yamaha Arius YDP-145 vs YDP-165: Teclado GHS vs GH3 Explicado", "yamaha ydp-145 vs ydp-165", ["Yamaha Arius YDP-145", "Yamaha Arius YDP-165"]],
  ["casio-ct-s1-vs-yamaha-np-15-piaggero", "teclados-portatiles-principiantes", "Casio Casiotone CT-S1 vs Yamaha NP-15 Piaggero: 61 Teclas Minimalistas", "casio ct-s1 vs yamaha np-15", ["Casio Casiotone CT-S1", "Yamaha NP-15 Piaggero"]],
  ["kawai-es120-vs-roland-fp-30x", "pianos-digitales-portatiles", "Kawai ES120 vs Roland FP-30X: Timbre Japonés vs Versatilidad Roland", "kawai es120 vs roland fp-30x", ["Kawai ES120", "Roland FP-30X"]],
  ["korg-minilogue-xd-vs-arturia-minifreak", "sintetizadores-arrangers", "Korg Minilogue XD vs Arturia MiniFreak: Qué Sintetizador Elegir", "korg minilogue xd vs arturia minifreak", ["Korg Minilogue XD", "Arturia MiniFreak"]],
  ["yamaha-ez-310-vs-casio-lk-s250", "teclados-portatiles-principiantes", "Yamaha EZ-310 vs Casio LK-S250: Duelo de Teclados con Luces Guía", "yamaha ez-310 vs casio lk-s250", ["Yamaha EZ-310", "Casio Casiotone LK-S250"]],
  ["donner-ddp-80-vs-yamaha-arius-ydp-105", "pianos-digitales-mueble", "Donner DDP-80 vs Yamaha Arius YDP-105: Estética Madera vs Garantía", "donner ddp-80 vs yamaha ydp-105", ["Donner DDP-80", "Yamaha Arius YDP-105"]],
  ["akai-mpk-mini-mk3-vs-novation-launchkey-mini-mk4", "controladores-midi-usb", "Akai MPK Mini MK3 vs Novation Launchkey Mini 25 MK4", "akai mpk mini mk3 vs novation launchkey mini", ["Akai MPK Mini MK3", "Novation Launchkey Mini 25 MK4"]],
  ["audio-technica-ath-m20x-vs-ath-m40x-piano", "pedales-soportes-accesorios", "Audio-Technica ATH-M20x vs ATH-M40x para Piano Digital", "ath-m20x vs ath-m40x piano", ["Audio-Technica ATH-M20x", "Audio-Technica ATH-M40x"]],
];

// 6) 150 INFORMATIONAL ARTICLES (Google Trends Spanish demand, 0 images, 0 cannibalization)
const INFORMATIONAL = [
  // Cluster 7: aprendizaje-teoria-metodo (52)
  ["como-empezar-tocar-teclado-desde-cero", "aprendizaje-teoria-metodo", "Cómo Empezar a Tocar el Teclado desde Cero en Casa Paso a Paso", "como empezar a tocar el teclado desde cero"],
  ["donde-esta-el-do-central-en-el-teclado", "aprendizaje-teoria-metodo", "Dónde Está el Do Central en un Teclado de 61, 76 u 88 Teclas", "donde esta el do central en el teclado"],
  ["notas-musicales-en-el-teclado-guia-visual", "aprendizaje-teoria-metodo", "Notas Musicales en el Teclado: Cómo Memorizarlas en 10 Minutos", "notas musicales en el teclado"],
  ["cifrado-americano-piano-teclado-tabla", "aprendizaje-teoria-metodo", "Cifrado Americano en Piano (C, D, E, F, G, A, B): Guía Práctica", "cifrado americano piano teclado"],
  ["los-4-acordes-magicos-pop-en-piano", "aprendizaje-teoria-metodo", "Los 4 Acordes del Pop en Teclado para Tocar Cientos de Canciones", "4 acordes pop piano teclado"],
  ["acordes-mayores-y-menores-piano-principiantes", "aprendizaje-teoria-metodo", "Acordes Mayores y Menores en Teclado: Fórmula de Semitonos Fácil", "acordes mayores y menores piano"],
  ["inversiones-de-acordes-en-piano-explicadas", "aprendizaje-teoria-metodo", "Inversiones de Acordes en Teclado: Cómo Tocar sin Saltar la Mano", "inversiones de acordes piano"],
  ["acordes-con-septima-piano-como-construirlos", "aprendizaje-teoria-metodo", "Acordes con Séptima (Maj7, m7, 7) en Piano: Sonido Profesional Fácil", "acordes con septima piano"],
  ["acordes-suspendidos-sus2-sus4-piano", "aprendizaje-teoria-metodo", "Acordes Sus2 y Sus4 en Teclado: Truco para Baladas Más Emotivas", "acordes sus2 y sus4 piano"],
  ["circulo-de-quintas-aplicado-al-piano", "aprendizaje-teoria-metodo", "Círculo de Quintas Explicado para Teclado: Cómo Usarlo al Tocar", "circulo de quintas piano"],
  ["como-leer-partituras-piano-desde-cero", "aprendizaje-teoria-metodo", "Cómo Leer Partituras de Piano desde Cero: Clave de Sol y Clave de Fa", "como leer partituras piano principiantes"],
  ["clave-de-fa-mano-izquierda-trucos-lectura", "aprendizaje-teoria-metodo", "Clave de Fa en Piano: 5 Trucos para Leer la Mano Izquierda Rápido", "como leer clave de fa piano"],
  ["figuras-musicales-y-compases-en-teclado", "aprendizaje-teoria-metodo", "Figuras Musicales y Compases (4/4, 3/4, 6/8) Aplicados al Teclado", "figuras musicales y compases piano"],
  ["independencia-de-manos-en-piano-ejercicios", "aprendizaje-teoria-metodo", "Independencia de Manos en Piano: 7 Ejercicios Diarios sin Frustración", "ejercicios independencia de manos piano"],
  ["rutina-practica-piano-20-minutos-diarios", "aprendizaje-teoria-metodo", "Rutina de Práctica de Piano de 20 Minutos al Día para Avanzar Rápido", "rutina diaria practica piano principiantes"],
  ["aprender-piano-siendo-adulto-30-40-50-anos", "aprendizaje-teoria-metodo", "Aprender Piano de Adulto (30, 40 o 50+ Años): Método Real sin Mitos", "aprender piano de adulto desde cero"],
  ["como-ensenar-teclado-a-ninos-en-casa", "aprendizaje-teoria-metodo", "Cómo Enseñar Teclado a un Niño en Casa sin que Pierda el Interés", "como ensenar teclado a ninos en casa"],
  ["cuanto-tiempo-se-tarda-aprender-tocar-piano", "aprendizaje-teoria-metodo", "Cuánto Tiempo se Tarda en Aprender a Tocar el Piano o Teclado", "cuanto tiempo se tarda en aprender piano"],
  ["primeras-canciones-faciles-en-teclado-principiantes", "aprendizaje-teoria-metodo", "15 Canciones Fáciles para Tocar en tu Primera Semana de Teclado", "canciones faciles teclado principiantes"],
  ["numeracion-de-los-dedos-piano-digitacion", "aprendizaje-teoria-metodo", "Numeración de Dedos en Piano (1 al 5) y Reglas de Digitación Correcta", "numeracion de dedos piano digitacion"],
  ["paso-del-pulgar-escalas-piano-tecnica", "aprendizaje-teoria-metodo", "El Paso del Pulgar en Escalas de Piano: Cómo Hacerlo Fluido y Limpio", "paso del pulgar escalas piano"],
  ["escala-de-do-mayor-y-escalas-basicas-piano", "aprendizaje-teoria-metodo", "Escalas Mayores y Menores en Piano: Orden Recomendado para Aprender", "escalas basicas piano principiantes"],
  ["escala-pentatonica-improvisar-piano-dia-1", "aprendizaje-teoria-metodo", "Escala Pentatónica en Teclado: Improvisa Melodías Bonitas el Día 1", "escala pentatonica improvisar piano"],
  ["arpegios-mano-izquierda-baladas-pop", "aprendizaje-teoria-metodo", "Arpegios con la Mano Izquierda en Piano: 6 Patrones para Baladas", "arpegios mano izquierda piano baladas"],
  ["patrones-acompanamiento-pop-rock-teclado", "aprendizaje-teoria-metodo", "Patrones de Acompañamiento Pop y Rock en Teclado sin Partitura", "patrones acompanamiento piano pop"],
  ["como-tocar-piano-estilo-worship-iglesia", "aprendizaje-teoria-metodo", "Cómo Tocar Teclado Estilo Worship: Acordes Abiertos y Pads Ambient", "como tocar piano estilo worship"],
  ["tumbao-basico-salsa-en-piano-principiantes", "aprendizaje-teoria-metodo", "Montuno y Tumbao Básico de Salsa en Teclado Explicado Paso a Paso", "como tocar salsa en teclado principiantes"],
  ["como-sacar-canciones-de-oido-en-teclado", "aprendizaje-teoria-metodo", "Cómo Sacar Canciones de Oído en el Teclado: Método en 4 Pasos", "como sacar canciones de oido en piano"],
  ["como-transponer-canciones-en-teclado-musical", "aprendizaje-teoria-metodo", "Cómo Usar el Botón Transpose del Teclado sin Crear Malos Hábitos", "como usar transpose teclado musical"],
  ["practicar-piano-con-metronomo-sin-perderse", "aprendizaje-teoria-metodo", "Cómo Practicar Teclado con Metrónomo sin Perder el Ritmo ni Tensarte", "como practicar piano con metronomo"],
  ["ejercicios-calentamiento-dedos-hanon-principiantes", "aprendizaje-teoria-metodo", "Ejercicios de Calentamiento para Piano Antes de Tocar (Sin Lesiones)", "ejercicios calentamiento dedos piano"],
  ["postura-correcta-munecas-dedos-evitar-dolor-piano", "aprendizaje-teoria-metodo", "Postura Correcta de Manos y Muñecas en Teclado para Evitar Dolor", "evitar dolor munecas al tocar piano"],
  ["como-tocar-mas-rapido-piano-sin-tension", "aprendizaje-teoria-metodo", "Cómo Ganar Velocidad y Agilidad en Piano sin Tensar los Antebrazos", "como ganar velocidad en el piano"],
  ["errores-mas-comunes-principiantes-autodidactas-piano", "aprendizaje-teoria-metodo", "Los 10 Errores que Frenan a Todo Autodidacta del Piano (y Soluciones)", "errores principiantes aprender piano"],
  ["simply-piano-vs-flowkey-vs-skoove-comparativa", "aprendizaje-teoria-metodo", "Simply Piano vs Flowkey vs Skoove: Qué App Funciona Mejor para Aprender", "simply piano vs flowkey vs skoove"],
  ["synthesia-piano-ventajas-y-peligros-aprendizaje", "aprendizaje-teoria-metodo", "Aprender Piano con Synthesia (Barras Cayendo): Cuándo Ayuda y Cuándo Frena", "aprender piano con synthesia opiniones"],
  ["mejores-apps-gratis-aprender-teclado-movil-tablet", "aprendizaje-teoria-metodo", "Mejores Apps Gratuitas para Aprender Teclado en Android, iPad y PC", "apps gratis aprender piano teclado"],
  ["profesor-de-piano-vs-autodidacta-online", "aprendizaje-teoria-metodo", "Profesor Particular de Piano vs Aprender Autodidacta Online: Pros y Coste", "aprender piano autodidacta o profesor"],
  ["teoria-musical-minima-para-tocar-canciones", "aprendizaje-teoria-metodo", "La Teoría Musical Mínima que Sí Necesitas para Tocar Canciones Rápido", "teoria musical basica para teclado"],
  ["que-son-sostenidos-y-bemoles-teclas-negras", "aprendizaje-teoria-metodo", "Teclas Negras del Piano: Sostenidos y Bemoles Explicados sin Enredos", "teclas negras piano sostenidos bemoles"],
  ["que-es-una-octava-en-piano-cuantas-tiene", "aprendizaje-teoria-metodo", "Qué Es una Octava en el Teclado y Cuántas Tiene un 61 vs 88 Teclas", "que es una octava en teclado"],
  ["intervalos-musicales-en-teclado-entrenamiento-oido", "aprendizaje-teoria-metodo", "Intervalos Musicales en Piano: Cómo Reconocerlos de Oído y Visualmente", "intervalos musicales en piano"],
  ["progresiones-de-acordes-tristes-alegres-piano", "aprendizaje-teoria-metodo", "10 Progresiones de Acordes Más Usadas en Piano para Componer Temas", "progresiones de acordes piano"],
  ["como-leer-hojas-de-acordes-lead-sheets-piano", "aprendizaje-teoria-metodo", "Cómo Leer Hojas de Acordes (Lead Sheets) en Teclado en 5 Minutos", "como leer lead sheets acordes piano"],
  ["dinamica-musical-piano-forte-expresividad", "aprendizaje-teoria-metodo", "Dinámica Musical (Piano, Forte, Crescendo): Dale Vida a tus Canciones", "dinamica musical expresividad piano"],
  ["staccato-y-legato-en-teclado-diferencias", "aprendizaje-teoria-metodo", "Articulación en Piano: Diferencia Práctica entre Legato y Staccato", "legato y staccato en piano"],
  ["como-memorizar-canciones-de-piano-sin-olvidarlas", "aprendizaje-teoria-metodo", "Cómo Memorizar Piezas de Piano y no Quedarte en Blanco al Tocar", "como memorizar canciones piano"],
  ["entrenamiento-auditivo-principiantes-teclado", "aprendizaje-teoria-metodo", "Entrenamiento Auditivo Diario con tu Teclado: Guía de 5 Minutos", "entrenamiento auditivo piano principiantes"],
  ["beneficios-cognitivos-tocar-piano-ninos-mayores", "aprendizaje-teoria-metodo", "Beneficios de Tocar el Piano para Niños, Adultos y Personas Mayores", "beneficios de tocar el piano"],
  ["como-vencer-miedo-escenico-tocar-en-publico", "aprendizaje-teoria-metodo", "Cómo Superar los Nervios al Tocar el Teclado Delante de Otras Personas", "superar nervios tocar piano publico"],
  ["como-elegir-repertorio-piano-segun-tu-nivel", "aprendizaje-teoria-metodo", "Cómo Elegir Canciones Adecuadas a tu Nivel de Teclado sin Frustrarte", "repertorio piano por niveles"],
  ["diferencia-entre-melodia-y-armonia-en-piano", "aprendizaje-teoria-metodo", "Melodía vs Armonía en el Teclado: Qué Hace Cada Mano al Tocar", "melodia y armonia en el teclado"],

  // Cluster 1: pianos-digitales-portatiles (20)
  ["diferencia-piano-digital-teclado-electronico-sintetizador", "pianos-digitales-portatiles", "Diferencia Real entre Piano Digital, Teclado Electrónico y Sintetizador", "diferencia entre piano digital y teclado"],
  ["que-son-teclas-contrapesadas-accion-martillo", "pianos-digitales-portatiles", "Qué Son las Teclas Contrapesadas y la Acción de Martillo Graduada", "que son teclas contrapesadas piano"],
  ["teclas-contrapesadas-vs-semicontrapesadas-vs-ligeras", "pianos-digitales-portatiles", "Teclas Contrapesadas vs Semicontrapesadas vs Synth Action: Guía Clara", "teclas contrapesadas vs semicontrapesadas"],
  ["que-es-polifonia-piano-digital-64-128-256", "pianos-digitales-portatiles", "Qué Es la Polifonía en un Piano Digital: ¿Basta con 64 Notas o Necesitas 128?", "que es la polifonia en piano digital"],
  ["que-es-escape-escapement-y-triple-sensor-piano", "pianos-digitales-portatiles", "Qué Son el Escape (Escapement) y el Triple Sensor en un Piano Digital", "que es triple sensor y escape piano"],
  ["diferencia-teclado-pha4-roland-vs-ghc-yamaha", "pianos-digitales-portatiles", "Acción Roland PHA-4 vs Yamaha GHC/GHS vs Korg NH: Comparativa Técnica", "roland pha4 vs yamaha ghc ghs"],
  ["cuanto-mide-y-pesa-un-piano-digital-88-teclas", "pianos-digitales-portatiles", "Medidas y Peso Estándar de un Piano Digital de 88 Teclas en Casa", "medidas piano digital 88 teclas"],
  ["muestreo-vs-modelado-fisico-sonido-piano", "pianos-digitales-portatiles", "Sonido por Muestreo vs Modelado Físico en Pianos Digitales Modernos", "muestreo vs modelado fisico piano digital"],
  ["como-reducir-ruido-teclas-piano-digital-vecinos", "pianos-digitales-portatiles", "Cómo Reducir el Ruido de Golpes de Teclas del Piano Digital para Vecinos", "reducir ruido teclas piano vecinos piso"],
  ["piano-digital-necesita-afinacion-mantenimiento", "pianos-digitales-portatiles", "¿Hay que Afinar un Piano Digital? Mantenimiento Real Año tras Año", "hay que afinar un piano digital"],
  ["cuanto-dura-un-piano-digital-vida-util", "pianos-digitales-portatiles", "Cuánto Dura un Piano Digital y Qué Piezas se Desgastan Primero", "cuanto dura un piano digital"],
  ["consumo-electrico-real-piano-digital-casa", "pianos-digitales-portatiles", "Cuánto Consume un Piano Digital en Electricidad al Mes", "cuanto consume un piano digital"],
  ["como-limpiar-teclas-blancas-piano-sin-amarillear", "pianos-digitales-portatiles", "Cómo Limpiar las Teclas de tu Piano Digital y Evitar que Amarilleen", "como limpiar teclas piano digital"],
  ["tecla-piano-digital-suena-fuerte-o-no-suena-solucion", "pianos-digitales-portatiles", "Por Qué una Tecla Suena Siempre al Máximo o Deja de Sonar (Soluciones)", "tecla piano suena muy fuerte solucion"],
  ["como-transportar-piano-digital-88-teclas-coche", "pianos-digitales-portatiles", "Cómo Transportar un Piano Digital de 88 Teclas sin Dañar las Teclas", "como transportar piano digital coche"],
  ["piano-digital-segunda-mano-checklist-revisar", "pianos-digitales-portatiles", "Comprar un Piano Digital de Segunda Mano: 9 Fallos que Debes Revisar", "comprar piano digital segunda mano checklist"],
  ["salidas-audio-piano-digital-line-out-vs-auriculares", "pianos-digitales-portatiles", "Salidas Line Out vs Salida de Auriculares en un Piano Digital Explicadas", "line out vs auriculares piano digital"],
  ["modo-dual-split-y-duo-en-piano-digital", "pianos-digitales-portatiles", "Modos Dual, Split y Duo (Twin Piano) en Pianos Digitales: Cómo Usarlos", "modo split dual twin piano digital"],
  ["curva-de-velocidad-touch-sensitivity-como-ajustar", "pianos-digitales-portatiles", "Cómo Ajustar la Curva de Sensibilidad (Soft, Medium, Hard) de tu Piano", "ajustar sensibilidad teclas piano digital"],
  ["cuantos-watts-altavoces-necesita-piano-digital", "pianos-digitales-portatiles", "Potencia de Altavoces en Pianos Digitales (7W vs 20W): ¿Cuánto Necesitas?", "potencia altavoces piano digital"],

  // Cluster 2: pianos-digitales-mueble (14)
  ["piano-digital-mueble-vs-portatil-con-soporte", "pianos-digitales-mueble", "Piano Digital de Mueble vs Portátil con Soporte: Comparativa para Casa", "piano digital mueble vs portatil"],
  ["piano-digital-vs-piano-acustico-vertical-piso", "pianos-digitales-mueble", "Piano Digital vs Piano Acústico Vertical en un Piso: Ruido, Coste y Tacto", "piano digital vs piano acustico piso"],
  ["como-funcionan-los-3-pedales-del-piano", "pianos-digitales-mueble", "Para Qué Sirven los 3 Pedales del Piano (Damper, Sostenuto y Una Corda)", "para que sirven los 3 pedales del piano"],
  ["que-es-el-medio-pedal-half-damper-piano", "pianos-digitales-mueble", "Qué Es el Medio Pedal (Half-Damper) y Cuándo Empiezas a Necesitarlo", "que es medio pedal half damper piano"],
  ["donde-colocar-piano-digital-en-casa-humedad-sol", "pianos-digitales-mueble", "Dónde Colocar tu Piano Digital en Casa: Sol, Calefacción y Acústica", "donde colocar piano digital en casa"],
  ["como-montar-piano-digital-mueble-paso-a-paso", "pianos-digitales-mueble", "Cómo Montar un Piano Digital de Mueble en Casa sin Dañar el Bastidor", "como montar piano digital mueble"],
  ["acustica-en-salones-eco-piano-digital", "pianos-digitales-mueble", "Cómo Mejorar el Sonido de tu Piano Digital en un Salón con Eco", "mejorar acustica piano digital salon"],
  ["sirve-piano-digital-para-estudiar-conservatorio", "pianos-digitales-mueble", "¿Sirve un Piano Digital para Estudiar Grado Elemental en Conservatorio?", "piano digital para conservatorio"],
  ["alfombra-antivibracion-bajo-piano-digital", "pianos-digitales-mueble", "Qué Alfombra Poner Debajo del Piano Digital para Proteger Suelo y Vecinos", "alfombra antivibracion piano digital"],
  ["tapa-deslizante-vs-funda-antipolvo-piano", "pianos-digitales-mueble", "Tapa Deslizante de Madera vs Funda Antipolvo: Protección Real del Teclado", "proteger piano digital del polvo"],
  ["piano-hibrido-vs-piano-digital-avanzado", "pianos-digitales-mueble", "Qué Es un Piano Híbrido y En Qué se Diferencia de un Piano Digital", "que es un piano hibrido diferencia"],
  ["altura-mueble-piano-digital-y-espacio-piernas", "pianos-digitales-mueble", "Altura Libre de Rodillas en Pianos de Mueble: Medidas Clave antes de Comprar", "altura rodillas piano digital mueble"],
  ["cuidado-mueble-madera-piano-digital-limpieza", "pianos-digitales-mueble", "Cómo Limpiar el Mueble de Madera o Lacado de tu Piano sin Rayarlo", "limpiar mueble piano digital madera"],
  ["resonancia-de-cuerdas-y-damper-piano-digital", "pianos-digitales-mueble", "Qué Es la Resonancia de Cuerdas y Damper en un Piano Digital Moderno", "resonancia de cuerdas piano digital"],

  // Cluster 3: teclados-portatiles-principiantes (18)
  ["cuantas-teclas-necesito-49-61-76-88", "teclados-portatiles-principiantes", "Cuántas Teclas Necesitas para Empezar: 49, 61, 76 u 88 Explicado", "cuantas teclas necesito para empezar piano"],
  ["que-es-sensibilidad-teclas-touch-response", "teclados-portatiles-principiantes", "Qué Es la Sensibilidad al Tacto (Touch Response) y Por Qué Es Vital", "que es sensibilidad teclas teclado musical"],
  ["teclado-con-teclas-iluminadas-sirve-para-aprender", "teclados-portatiles-principiantes", "¿Sirven Realmente los Teclados con Teclas Iluminadas para Aprender?", "sirven teclados teclas iluminadas"],
  ["miniteclas-vs-teclas-tamano-estandar-ninos", "teclados-portatiles-principiantes", "Miniteclas vs Teclas de Tamaño Estándar: Qué Elegir según la Edad", "miniteclas vs teclas estandar ninos"],
  ["a-que-edad-puede-empezar-un-nino-a-tocar-teclado", "teclados-portatiles-principiantes", "¿A Qué Edad Puede Empezar un Niño a Tocar el Teclado o Piano?", "a que edad empezar piano ninos"],
  ["teclado-61-teclas-cuanto-tiempo-dura-aprendizaje", "teclados-portatiles-principiantes", "¿Cuánto Tiempo te Sirve un Teclado de 61 Teclas Antes de Quedarse Corto?", "cuanto dura teclado 61 teclas aprendizaje"],
  ["como-usar-ritmos-acompanamiento-automatico-teclado", "teclados-portatiles-principiantes", "Cómo Usar los Ritmos y Acordes Automáticos de tu Teclado Portátil", "usar ritmos acompanamiento teclado"],
  ["teclado-musical-sin-sensibilidad-desventajas", "teclados-portatiles-principiantes", "Por Qué Evitar un Teclado sin Sensibilidad si Quieres Tocar Piano", "desventajas teclado sin sensibilidad"],
  ["diferencia-organo-electronico-y-teclado-musical", "teclados-portatiles-principiantes", "Órgano Electrónico vs Teclado Musical vs Piano: Aclarando los Nombres", "diferencia organo electronico y teclado"],
  ["como-poner-pegatinas-notas-en-teclado-sin-dependencia", "teclados-portatiles-principiantes", "Pegatinas de Notas en las Teclas: Cuándo Ponerlas y Cuándo Quitarlas", "pegatinas notas teclado piano consejos"],
  ["teclado-enrollable-silicona-vale-la-pena", "teclados-portatiles-principiantes", "Teclado de Piano Enrollable de Silicona: La Verdad Antes de Comprarlo", "piano enrollable silicona opiniones reales"],
  ["teclado-plegable-88-teclas-pros-y-contras", "teclados-portatiles-principiantes", "Pianos Plegables de 88 Teclas: Ventajas Reales y Limitaciones de Tacto", "piano plegable 88 teclas pros y contras"],
  ["pilas-recargables-vs-adaptador-corriente-teclado", "teclados-portatiles-principiantes", "Usar tu Teclado con Pilas Recargables o Eliminador: Voltaje y Cuidados", "adaptador corriente voltaje teclado musical"],
  ["como-conectar-microfono-a-teclado-musical", "teclados-portatiles-principiantes", "Cómo Conectar un Micrófono al Teclado para Cantar Mientras Tocas", "conectar microfono a teclado musical"],
  ["que-es-rueda-pitch-bend-y-modulacion-teclado", "teclados-portatiles-principiantes", "Para Qué Sirven la Rueda Pitch Bend y Modulación en un Teclado", "para que sirve pitch bend teclado"],
  ["teclados-portatiles-usb-audio-vs-usb-midi", "teclados-portatiles-principiantes", "USB Audio vs USB MIDI en Teclados Portátiles: Diferencia Clave al Grabar", "usb audio vs usb midi teclado"],
  ["como-grabar-tu-teclado-en-el-movil-sin-ruido", "teclados-portatiles-principiantes", "Cómo Grabar el Sonido Directo de tu Teclado en el Móvil (Sin Micrófono)", "grabar sonido teclado directo al movil"],
  ["como-guardar-teclado-portatil-humedad-mascotas", "teclados-portatiles-principiantes", "Cómo Guardar y Proteger un Teclado Portátil del Polvo, Golpes y Mascotas", "como guardar teclado musical casa"],

  // Cluster 4: controladores-midi-usb (18)
  ["que-es-un-teclado-controlador-midi-como-funciona", "controladores-midi-usb", "Qué Es un Controlador MIDI y Por Qué No Suena Solo al Encenderlo", "que es un controlador midi como funciona"],
  ["controlador-midi-vs-teclado-musical-para-aprender", "controladores-midi-usb", "Controlador MIDI vs Teclado Musical con Altavoces: ¿Cuál para Aprender?", "controlador midi vs teclado musical"],
  ["como-conectar-teclado-a-pc-mac-por-usb-midi", "controladores-midi-usb", "Cómo Conectar Cualquier Teclado o Piano al PC o Mac por USB-MIDI", "como conectar teclado musical al pc"],
  ["como-conectar-teclado-a-ipad-o-tablet-android", "controladores-midi-usb", "Cómo Conectar tu Teclado al iPad o Tablet Android (Cables y Adaptadores)", "conectar teclado musical a ipad android"],
  ["que-es-latencia-midi-y-como-bajarla-asio4all", "controladores-midi-usb", "Latencia MIDI en Windows: Cómo Quitar el Retraso al Tocar con ASIO4ALL", "quitar latencia midi windows asio4all"],
  ["mejores-vst-de-piano-gratis-para-teclado-midi", "controladores-midi-usb", "Los 7 Mejores Pianos Virtuales (VST) Gratuitos para tu Teclado MIDI", "mejores vst piano gratis"],
  ["cable-usb-b-vs-usb-c-vs-midi-din-5-pines", "controladores-midi-usb", "Cables MIDI Explicados: USB Tipo B, USB-C y DIN de 5 Pines", "tipos de cables midi teclado"],
  ["que-es-bluetooth-midi-ble-tiene-latencia", "controladores-midi-usb", "Bluetooth MIDI (BLE) en Pianos y Teclados: ¿Tiene Retraso Real?", "bluetooth midi latencia piano"],
  ["como-usar-garageband-con-teclado-midi-principiantes", "controladores-midi-usb", "Cómo Usar GarageBand Gratis con tu Teclado MIDI en Mac o iPad", "usar garageband con teclado midi"],
  ["como-configurar-teclado-midi-en-fl-studio-ableton", "controladores-midi-usb", "Cómo Configurar tu Controlador MIDI en FL Studio y Ableton Live", "configurar teclado midi fl studio ableton"],
  ["para-que-sirven-los-pads-y-knobs-controlador-midi", "controladores-midi-usb", "Para Qué Sirven los Pads, Knobs y Faders en un Controlador MIDI", "para que sirven pads controlador midi"],
  ["que-es-aftertouch-en-teclados-midi-y-sintes", "controladores-midi-usb", "Qué Es el Aftertouch (Channel y Polifónico) en Teclados MIDI", "que es aftertouch teclado midi"],
  ["necesito-interfaz-de-audio-para-teclado-midi", "controladores-midi-usb", "¿Necesitas Interfaz de Audio para Tocar con un Controlador MIDI?", "necesito interfaz audio teclado midi"],
  ["como-grabar-midi-vs-audio-de-tu-piano-digital", "controladores-midi-usb", "Grabar en MIDI vs Grabar Audio Real de tu Piano: Ventajas de Cada Uno", "grabar midi vs audio piano digital"],
  ["teclado-midi-25-vs-49-vs-61-teclas-elegir", "controladores-midi-usb", "Controlador MIDI de 25 vs 49 vs 61 Teclas: Qué Tamaño según tu Música", "controlador midi 25 vs 49 vs 61 teclas"],
  ["solucionar-teclado-midi-no-reconocido-por-windows", "controladores-midi-usb", "Mi PC o Mac No Reconoce el Teclado MIDI por USB: 6 Soluciones Rápidas", "pc no reconoce teclado midi solucion"],
  ["que-son-bancos-de-sonido-soundfonts-y-kontakt", "controladores-midi-usb", "Qué Son los Plugins VST, SoundFonts y Librerías Kontakt para Piano", "que son plugins vst piano"],
  ["como-hacer-streaming-de-piano-en-youtube-twitch", "controladores-midi-usb", "Cómo Transmitir o Grabar Vídeos Tocando el Piano con Audio Limpio", "como grabar videos tocando piano audio limpio"],

  // Cluster 5: sintetizadores-arrangers (14)
  ["que-es-un-sintetizador-y-como-empezar-desde-cero", "sintetizadores-arrangers", "Qué Es un Sintetizador y Cómo Empezar en la Síntesis desde Cero", "que es un sintetizador para principiantes"],
  ["sintetizador-analogico-vs-digital-vs-virtual", "sintetizadores-arrangers", "Sintetizador Analógico vs Digital vs Plugin VST: Diferencias Reales", "sintetizador analogico vs digital"],
  ["sintetizador-monofonico-vs-polifonico-diferencia", "sintetizadores-arrangers", "Sintetizador Monofónico vs Polifónico: Cuál Comprar Primero", "sintetizador monofonico vs polifonico"],
  ["osciladores-filtros-y-envolvente-adsr-explicados", "sintetizadores-arrangers", "Osciladores, Filtros Cutoff y Envolvente ADSR Explicados con Ejemplos", "como funciona envolvente adsr filtro sintetizador"],
  ["sintesis-sustractiva-vs-sintesis-fm-principiantes", "sintetizadores-arrangers", "Síntesis Sustractiva vs Síntesis FM: Cómo Crear tus Primeros Sonidos", "sintesis sustractiva vs fm"],
  ["que-es-un-arpegiador-y-secuenciador-en-teclados", "sintetizadores-arrangers", "Arpegiador vs Secuenciador por Pasos en Sintetizadores y Teclados", "que es arpegiador y secuenciador teclado"],
  ["teclado-workstation-vs-arranger-vs-stage-piano", "sintetizadores-arrangers", "Workstation vs Arranger vs Stage Piano: Qué Tipo de Teclado Es Cada Uno", "diferencia workstation arranger stage piano"],
  ["como-usar-un-sintetizador-sin-ordenador-dawless", "sintetizadores-arrangers", "Cómo Empezar un Setup DAWless con Minisintetizadores en Casa", "setup dawless sintetizadores principiantes"],
  ["sonidos-clasicos-rhodes-wurlitzer-hammond-piano", "sintetizadores-arrangers", "Pianos Eléctricos Clásicos (Rhodes, Wurlitzer, Hammond): Cómo Reconocerlos", "sonidos piano electrico rhodes wurlitzer"],
  ["como-crear-pads-ambient-y-bajos-en-sintetizador", "sintetizadores-arrangers", "Cómo Programar Bajos Potentes y Pads Envolventes en tu Sintetizador", "como crear pads y bajos sintetizador"],
  ["que-es-lfo-en-sintetizadores-para-que-sirve", "sintetizadores-arrangers", "Qué Es el LFO en un Sintetizador y Cómo Da Movimiento a tus Sonidos", "que es lfo sintetizador"],
  ["como-conectar-dos-sintetizadores-por-midi-sync", "sintetizadores-arrangers", "Cómo Sincronizar Dos Sintetizadores o Cajas de Ritmos por MIDI Clock", "sincronizar sintetizadores midi clock"],
  ["que-es-un-vocoder-en-sintetizadores-y-teclados", "sintetizadores-arrangers", "Qué Es un Vocoder y Cómo Usar tu Voz con un Sintetizador", "que es un vocoder teclado"],
  ["como-elegir-teclado-para-tocar-en-banda-directo", "sintetizadores-arrangers", "Cómo Elegir Teclado para Tocar en Banda o Directo: Peso, Salidas y Parches", "como elegir teclado para tocar en banda"],

  // Cluster 6: pedales-soportes-accesorios (14)
  ["como-usar-el-pedal-de-sustain-sin-ensuciar-sonido", "pedales-soportes-accesorios", "Cómo Usar el Pedal de Sustain Correctamente sin Emborronar las Notas", "como usar el pedal de sustain piano"],
  ["pedal-sustain-funciona-al-reves-solucion-polaridad", "pedales-soportes-accesorios", "Mi Pedal de Sustain Funciona al Revés: Cómo Invertir la Polaridad", "pedal sustain funciona al reves solucion"],
  ["altura-correcta-soporte-teclado-y-banqueta-cm", "pedales-soportes-accesorios", "Altura Correcta del Soporte de Teclado y Banqueta en Centímetros", "altura correcta teclado y banqueta"],
  ["soporte-teclado-tipo-x-vs-doble-x-vs-z", "pedales-soportes-accesorios", "Soporte de Teclado en X Simple vs Doble X vs Tipo Z: Cuál No Se Tambalea", "soporte teclado tipo x vs tipo z"],
  ["como-evitar-que-el-pedal-de-sustain-se-resbale", "pedales-soportes-accesorios", "5 Trucos Caseros para que el Pedal de Sustain No Se Resbale al Tocar", "evitar que pedal sustain resbale"],
  ["adaptador-jack-3-5-a-6-35-mm-auriculares-piano", "pedales-soportes-accesorios", "Adaptador Jack 3,5 mm a 6,35 mm para Piano Digital: Estéreo TRS vs Mono", "adaptador auriculares piano digital 6.35"],
  ["por-que-no-usar-auriculares-bluetooth-con-piano", "pedales-soportes-accesorios", "Por Qué NO Conviene Usar Auriculares Bluetooth para Tocar el Piano", "auriculares bluetooth latencia piano digital"],
  ["impedancia-ohmios-auriculares-para-piano-digital", "pedales-soportes-accesorios", "Impedancia de Auriculares (32 vs 80 vs 250 Ohmios) en Pianos Digitales", "impedancia auriculares piano digital"],
  ["como-elegir-banqueta-piano-segun-estatura", "pedales-soportes-accesorios", "Cómo Elegir y Regular tu Banqueta de Piano según Estatura y Edad", "como regular banqueta de piano"],
  ["funda-blanda-vs-semirigida-vs-estuche-teclado", "pedales-soportes-accesorios", "Funda Blanda vs Semirrígida vs Estuche Rígido para Teclado: Guía Práctica", "como elegir funda para teclado musical"],
  ["como-conectar-teclado-a-altavoces-externos-cables", "pedales-soportes-accesorios", "Cómo Conectar un Teclado o Piano Digital a Altavoces Externos sin Zumbido", "conectar teclado a altavoces externos"],
  ["cables-ts-vs-trs-balanceados-para-teclado", "pedales-soportes-accesorios", "Cables Jack TS vs TRS en Teclados Musicales: Cuál Usar en Cada Salida", "cables ts vs trs teclado musical"],
  ["iluminacion-correcta-para-leer-partituras-piano", "pedales-soportes-accesorios", "Cómo Iluminar el Atril de Partituras del Piano sin Reflejos ni Fatiga", "iluminacion atril partituras piano"],
  ["kit-limpieza-y-mantenimiento-basico-teclado", "pedales-soportes-accesorios", "Kit Básico de Mantenimiento y Cuidado Anual para tu Teclado Musical", "mantenimiento basico teclado musical"],
];

// Assemble all 150 transactional items
const allTx = [
  ...TOP_RANKINGS.map(([slug, cluster, title, primaryKeyword, amazonBrandsModels]) => ({
    type: "transactional",
    transactionalSubtype: "top-ranking",
    slug,
    cluster,
    title,
    primaryKeyword,
    amazonBrandsModels,
  })),
  ...SINGLE_PRODUCTS.map(([slug, cluster, title, primaryKeyword, amazonBrandsModels]) => ({
    type: "transactional",
    transactionalSubtype: "single-product",
    slug,
    cluster,
    title,
    primaryKeyword,
    amazonBrandsModels,
  })),
  ...BRANDS.map(([slug, cluster, title, primaryKeyword, amazonBrandsModels]) => ({
    type: "transactional",
    transactionalSubtype: "brand",
    slug,
    cluster,
    title,
    primaryKeyword,
    amazonBrandsModels,
  })),
  ...PRODUCT_TYPES.map(([slug, cluster, title, primaryKeyword, amazonBrandsModels]) => ({
    type: "transactional",
    transactionalSubtype: "product-type",
    slug,
    cluster,
    title,
    primaryKeyword,
    amazonBrandsModels,
  })),
  ...VS_COMPARISONS.map(([slug, cluster, title, primaryKeyword, amazonBrandsModels]) => ({
    type: "transactional",
    transactionalSubtype: "vs-comparison",
    slug,
    cluster,
    title,
    primaryKeyword,
    amazonBrandsModels,
  })),
];

const allInfo = INFORMATIONAL.map(([slug, cluster, title, primaryKeyword]) => ({
  type: "informational",
  transactionalSubtype: null,
  slug,
  cluster,
  title,
  primaryKeyword,
  amazonBrandsModels:
    cluster === "pianos-digitales-portatiles"
      ? ["Roland FP-10", "Yamaha P-145"]
      : cluster === "pianos-digitales-mueble"
        ? ["Yamaha Arius YDP-145", "Roland RP107"]
        : cluster === "teclados-portatiles-principiantes"
          ? ["Yamaha PSR-E383", "Casio Casiotone CT-S300"]
          : cluster === "controladores-midi-usb"
            ? ["Arturia MiniLab 3", "Akai MPK Mini MK3"]
            : cluster === "sintetizadores-arrangers"
              ? ["Korg Minilogue XD", "Yamaha Reface CS"]
              : cluster === "pedales-soportes-accesorios"
                ? ["M-Audio SP-2", "Audio-Technica ATH-M40x"]
                : ["Yamaha PSR-E383", "Roland FP-10"],
}));

if (allTx.length !== 150) throw new Error(`Expected 150 TX, got ${allTx.length}`);
if (allInfo.length !== 150) throw new Error(`Expected 150 INFO, got ${allInfo.length}`);

// Select Day-1 60 articles (32 TX including all 20 requiresImage + 28 INFO) balanced across all 7 clusters
const CLUSTERS = [
  "pianos-digitales-portatiles",
  "pianos-digitales-mueble",
  "teclados-portatiles-principiantes",
  "controladores-midi-usb",
  "sintetizadores-arrangers",
  "pedales-soportes-accesorios",
  "aprendizaje-teoria-metodo",
];

const day1Set = new Set(Object.keys(IMAGE_BRIEFS)); // 20 TX with images already guaranteed Day-1

// Add 12 more TX to reach 32 TX Day-1, ensuring every cluster has strong Day-1 TX coverage
const extraDay1TxSlugs = [
  "mejores-kits-teclado-completo-principiantes", // cluster 7 (learning)
  "korg-minilogue-xd",                           // cluster 5 (synths)
  "pianos-sintetizadores-korg",                  // cluster 5
  "sintetizadores-analogicos-economicos",        // cluster 5
  "roland-rp107",                                // cluster 2 (cabinet)
  "donner-ddp-80",                               // cluster 2
  "pianos-digitales-compactos-pisos-pequenos",   // cluster 2
  "arturia-minilab-3",                           // cluster 4 (MIDI)
  "arturia-keylab-essential-49-mk3",             // cluster 4
  "controladores-midi-49-teclas",                // cluster 4
  "casio-cdp-s110",                              // cluster 1 (pilot single-product without image)
  "donner-dep-20",                               // cluster 1
];
for (const s of extraDay1TxSlugs) day1Set.add(s);

if (day1Set.size !== 32) {
  throw new Error(`Expected 32 Day-1 TX, got ${day1Set.size}`);
}

// Pick 28 INFO for Day-1: 4 from each of the 7 clusters (7 * 4 = 28)
for (const c of CLUSTERS) {
  const clusterInfos = allInfo.filter((a) => a.cluster === c);
  for (let i = 0; i < 4; i++) {
    day1Set.add(clusterInfos[i].slug);
  }
}

if (day1Set.size !== 60) {
  throw new Error(`Expected 60 Day-1 total, got ${day1Set.size}`);
}

const day1Items = [...allTx, ...allInfo].filter((it) => day1Set.has(it.slug));
const vaultTx = allTx.filter((it) => !day1Set.has(it.slug));
const vaultInfo = allInfo.filter((it) => !day1Set.has(it.slug));

// Schedule 240 vault items: 2 items/day over 120 days (2026-12-28 .. 2027-04-26),
// Always pick from the two clusters with the MOST remaining items (preferring 1 TX + 1 INFO)
// so mathematically NO day ever collides on the same cluster.
const remaining = [...vaultTx, ...vaultInfo];
const vaultScheduled = [];

for (let day = 1; day <= 120; day++) {
  const releaseAt = addDays(LAUNCH_DATE, day);

  const counts = {};
  for (const x of remaining) counts[x.cluster] = (counts[x.cluster] || 0) + 1;

  // Sort clusters by remaining count descending
  const clustersByLoad = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  const topCluster = clustersByLoad[0];
  const secondCluster = clustersByLoad[1] || topCluster;

  // Pick first item from topCluster (prefer TX if available in topCluster)
  let idx1 = remaining.findIndex((x) => x.cluster === topCluster && x.type === "transactional");
  if (idx1 === -1) idx1 = remaining.findIndex((x) => x.cluster === topCluster);
  const first = remaining.splice(idx1, 1)[0];

  // Pick second item from secondCluster (or any cluster != first.cluster), preferring opposite type
  const wantType = first.type === "transactional" ? "informational" : "transactional";
  let idx2 = remaining.findIndex((x) => x.cluster === secondCluster && x.type === wantType);
  if (idx2 === -1) idx2 = remaining.findIndex((x) => x.cluster !== first.cluster && x.type === wantType);
  if (idx2 === -1) idx2 = remaining.findIndex((x) => x.cluster === secondCluster);
  if (idx2 === -1) idx2 = remaining.findIndex((x) => x.cluster !== first.cluster);
  const second = remaining.splice(idx2, 1)[0];

  vaultScheduled.push({ ...first, seoStatus: "vault", releaseAt });
  vaultScheduled.push({ ...second, seoStatus: "vault", releaseAt });
}

if (vaultScheduled.length !== 240) {
  throw new Error(`Expected 240 vault scheduled, got ${vaultScheduled.length}`);
}

// Order final plan:
// 1. The 20 Day-1 requiresImage transactional items first
// 2. Remaining 12 Day-1 transactional items
// 3. 28 Day-1 informational items
// 4. 240 Vault items in strict chronological order of releaseAt
const day1Ordered = [
  ...day1Items.filter((it) => Boolean(IMAGE_BRIEFS[it.slug])),
  ...day1Items.filter((it) => !IMAGE_BRIEFS[it.slug] && it.type === "transactional"),
  ...day1Items.filter((it) => it.type === "informational"),
].map((it) => ({
  ...it,
  seoStatus: "indexed",
  releaseAt: LAUNCH_DATE,
}));

const combined = [...day1Ordered, ...vaultScheduled];

// Build unique meta descriptions, secondary keywords, searchIntentSummary, and chronologically safe relatedClusterSlugs
const fullPlan = combined.map((it, idx) => {
  const requiresImage = Boolean(IMAGE_BRIEFS[it.slug]);
  const isTx = it.type === "transactional";
  const metaDescription = isTx
    ? it.transactionalSubtype === "single-product"
      ? `Análisis a fondo de ${it.amazonBrandsModels[0]}: tacto de teclas, sonido real, pros, contras, comparativa frente a rivales y precio en Amazon ES y US.`
      : it.transactionalSubtype === "vs-comparison"
        ? `Comparativa directa ${it.amazonBrandsModels[0]} vs ${it.amazonBrandsModels[1]}: diferencias en acción de teclas, polifonía, altavoces y cuál comprar en Amazon.`
        : it.transactionalSubtype === "brand"
          ? `Guía comercial de ${it.primaryKeyword}: comparamos las series vigentes en Amazon (${it.amazonBrandsModels.slice(0, 3).join(", ")}) para elegir sin equivocarte.`
          : `Comparativa actualizada de ${it.primaryKeyword} en Amazon: tabla técnica, pros y contras de ${it.amazonBrandsModels.slice(0, 3).join(", ")} y guía de compra.`
    : `Guía práctica en español sobre ${it.primaryKeyword}: explicación clara paso a paso, ejercicios útiles, tabla resumen y equipo recomendado para casa.`;

  const secondaryKeywords = isTx
    ? [
        `${it.primaryKeyword} amazon`,
        `${it.primaryKeyword} precio`,
        `${it.primaryKeyword} calidad precio`,
        ...it.amazonBrandsModels.slice(0, 2).map((m) => m.toLowerCase()),
      ].slice(0, 5)
    : [
        `${it.primaryKeyword} paso a paso`,
        `${it.primaryKeyword} principiantes`,
        `guia ${it.primaryKeyword}`,
        `consejos ${it.cluster.replace(/-/g, " ")}`,
      ];

  const searchIntentSummary = isTx
    ? `Intención comercial (${it.transactionalSubtype}) centrada en "${it.primaryKeyword}" evaluando ${it.amazonBrandsModels.join(", ")} en Amazon ES/US.`
    : `Intención educativa/práctica centrada en "${it.primaryKeyword}" con respuesta directa, tabla didáctica y recomendación contextual de equipo.`;

  return {
    id: idx + 1,
    type: it.type,
    transactionalSubtype: it.transactionalSubtype,
    cluster: it.cluster,
    slug: it.slug,
    primaryKeyword: it.primaryKeyword,
    secondaryKeywords,
    searchIntentSummary,
    title: it.title,
    metaDescription: metaDescription.slice(0, 158),
    relatedClusterSlugs: [],
    amazonBrandsModels: it.amazonBrandsModels,
    targetWords: isTx ? "1200-1800" : "900-1300",
    minWords: isTx ? 1100 : 850,
    requiresImage,
    uniqueVisualBrief: requiresImage ? IMAGE_BRIEFS[it.slug] : null,
    seoStatus: it.seoStatus,
    releaseAt: it.releaseAt,
    status: "pending",
  };
});

// Assign 3–4 chronologically safe relatedClusterSlugs per item (target.releaseAt <= item.releaseAt)
for (const item of fullPlan) {
  const candidatesSameCluster = fullPlan.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Prioritize Day-1 pillars + most recent already-released siblings in same cluster
  const pillars = candidatesSameCluster.filter((c) => c.seoStatus === "indexed" && c.type === "transactional");
  const infos = candidatesSameCluster.filter((c) => c.seoStatus === "indexed" && c.type === "informational");
  const recent = candidatesSameCluster
    .filter((c) => c.seoStatus === "vault" && c.releaseAt <= item.releaseAt)
    .reverse();

  const chosen = [];
  for (const list of [pillars, infos, recent]) {
    for (const c of list) {
      if (!chosen.includes(c.slug)) chosen.push(c.slug);
      if (chosen.length >= 4) break;
    }
    if (chosen.length >= 4) break;
  }

  // Ensure every item has at least 3 internal links (fallback to Day-1 top-ranking pillars if needed)
  if (chosen.length < 3) {
    for (const p of fullPlan) {
      if (p.slug !== item.slug && p.seoStatus === "indexed" && p.transactionalSubtype === "top-ranking") {
        if (!chosen.includes(p.slug)) chosen.push(p.slug);
        if (chosen.length >= 3) break;
      }
    }
  }

  item.relatedClusterSlugs = chosen.slice(0, 4);
}

// Write compact 1-line-per-object JSON array
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const lines = fullPlan.map((entry) => JSON.stringify(entry));
fs.writeFileSync(OUT_PATH, `[\n${lines.join(",\n")}\n]\n`, "utf8");
console.log(`Wrote ${fullPlan.length} entries to ${OUT_PATH}`);
