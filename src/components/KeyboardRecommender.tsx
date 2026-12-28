"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

type AgeProfile = "nino-pequeno" | "nino-escolar" | "adulto" | "conservatorio";
type GoalLevel = "hobby-cero" | "piano-serio" | "produccion-midi" | "sintesis-banda";
type BudgetTier = "bajo-150" | "medio-350" | "serio-650" | "alto-1200";
type KeyCountPref = "auto" | "25-49" | "61" | "76" | "88";
type TouchPref = "sensible" | "iluminadas" | "semicontrapesada" | "contrapesada";
type SpaceType = "escritorio" | "soporte-plegable" | "mueble-fijo";

interface InstrumentMatch {
  name: string;
  brand: string;
  subtitle: string;
  priceRange: string;
  keys: string;
  action: string;
  polyphony: string;
  why: string;
  slug: string;
  queryES: string;
  queryUS: string;
}

interface RecommendationResult {
  headline: string;
  diagnosis: string;
  primary: InstrumentMatch;
  alternative: InstrumentMatch;
  accessories: {
    name: string;
    role: string;
    note: string;
    queryES: string;
    queryUS: string;
  }[];
}

function computeRecommendation(
  age: AgeProfile,
  goal: GoalLevel,
  budget: BudgetTier,
  keys: KeyCountPref,
  touch: TouchPref,
  space: SpaceType
): RecommendationResult {
  // 1. Producción musical / Controladores MIDI
  if (goal === "produccion-midi" || keys === "25-49") {
    const compact = space === "escritorio" || budget === "bajo-150" || keys === "25-49";
    return {
      headline: compact
        ? "Controlador MIDI USB compacto de 25 a 37 teclas para escritorio"
        : "Controlador MIDI de 49 a 61 teclas para tocar a dos manos en DAW",
      diagnosis:
        "Para producir música en ordenador o iPad necesitas integración directa con software (Ableton, FL Studio, Logic o GarageBand), pads sensibles y baja latencia USB-C. Recuerda que un controlador MIDI no lleva altavoces propios: genera el sonido en tu PC, Mac o tablet.",
      primary: compact
        ? {
            name: "Arturia MiniLab 3",
            brand: "Arturia",
            subtitle: "25 teclas slim sensibles + 8 pads + faders + Analog Lab",
            priceRange: "95 – 115 € / USD",
            keys: "25 miniteclas",
            action: "Sensible a la velocidad",
            polyphony: "Depende del DAW / VST",
            why: "Mejor tacto de tecla en tamaño mochila y paquete de sonidos de piano y sintetizador incluido desde el minuto uno.",
            slug: "arturia-minilab-3",
            queryES: "Arturia MiniLab 3 controlador MIDI",
            queryUS: "Arturia MiniLab 3 MIDI controller",
          }
        : {
            name: "Arturia KeyLab Essential 49 MK3",
            brand: "Arturia",
            subtitle: "49 teclas tamaño completo con pantalla e integración DAW",
            priceRange: "190 – 225 € / USD",
            keys: "49 teclas",
            action: "Synth action sensible",
            polyphony: "Depende del DAW / VST",
            why: "Permite tocar acordes y melodía con ambas manos sin ocupar toda la mesa, incluyendo Analog Lab V y Ableton Live Lite.",
            slug: "arturia-keylab-essential-49-mk3",
            queryES: "Arturia KeyLab Essential 49 MK3",
            queryUS: "Arturia KeyLab Essential 49 MK3",
          },
      alternative: compact
        ? {
            name: "Akai MPK Mini MK3",
            brand: "Akai Professional",
            subtitle: "El superventas absoluto para beats con pads tipo MPC",
            priceRange: "85 – 105 € / USD",
            keys: "25 miniteclas",
            action: "Synth action rápida",
            polyphony: "Depende del DAW / VST",
            why: "Imbatible si priorizas baterías, hip-hop o música urbana gracias a sus 8 pads estilo MPC.",
            slug: "akai-mpk-mini-mk3",
            queryES: "Akai MPK Mini MK3",
            queryUS: "Akai MPK Mini MK3",
          }
        : {
            name: "Novation Launchkey 49 MK4",
            brand: "Novation",
            subtitle: "49 teclas con modos de escalas, acordes y control total",
            priceRange: "210 – 245 € / USD",
            keys: "49 teclas",
            action: "Sensible de respuesta rápida",
            polyphony: "Depende del DAW / VST",
            why: "Ideal si usas Ableton Live o necesitas asistentes creativos de escalas y arpegiador integrado.",
            slug: "novation-launchkey-49-mk4",
            queryES: "Novation Launchkey 49 MK4",
            queryUS: "Novation Launchkey 49 MK4",
          },
      accessories: [
        {
          name: "M-Audio SP-2",
          role: "Pedal de sustain universal",
          note: "Incluye interruptor de polaridad compatible con Arturia, Akai y Novation.",
          queryES: "M-Audio SP-2 pedal sustain",
          queryUS: "M-Audio SP-2 sustain pedal",
        },
        {
          name: "Audio-Technica ATH-M40x",
          role: "Auriculares cerrados de estudio",
          note: "Respuesta plana y cero latencia para monitorizar tus VSTs de piano.",
          queryES: "Audio-Technica ATH-M40x auriculares estudio",
          queryUS: "Audio-Technica ATH-M40x studio headphones",
        },
      ],
    };
  }

  // 2. Síntesis / banda
  if (goal === "sintesis-banda") {
    return {
      headline:
        budget === "bajo-150" || budget === "medio-350"
          ? "Sintetizador portátil creativo con altavoces y controles físicos"
          : "Sintetizador polifónico real para aprender diseño sonoro y directo",
      diagnosis:
        "Para aprender síntesis sustractiva o tocar en grupo conviene un panel con potenciómetros dedicados donde cada mando modifica el filtro o la envolvente al instante, evitando menús escondidos.",
      primary:
        budget === "bajo-150" || budget === "medio-350"
          ? {
              name: "Yamaha Reface CS",
              brand: "Yamaha",
              subtitle: "Sintetizador virtual analógico portátil con altavoces integrados",
              priceRange: "320 – 380 € / USD",
              keys: "37 miniteclas HQ",
              action: "Miniteclas de alta respuesta",
              polyphony: "8 voces",
              why: "Controles deslizantes ultra intuitivos, looper de frases y posibilidad de funcionar a pilas en cualquier sofá o ensayo.",
              slug: "yamaha-reface-cs",
              queryES: "Yamaha Reface CS sintetizador",
              queryUS: "Yamaha Reface CS synthesizer",
            }
          : {
              name: "Korg Minilogue XD",
              brand: "Korg",
              subtitle: "Sintetizador analógico polifónico de 4 voces + motor digital",
              priceRange: "580 – 650 € / USD",
              keys: "37 teclas slim",
              action: "Sensible a la velocidad",
              polyphony: "4 voces híbridas",
              why: "El estándar educativo y de escenario: osciloscopio OLED en tiempo real para ver la forma de onda que estás creando.",
              slug: "korg-minilogue-xd",
              queryES: "Korg Minilogue XD sintetizador",
              queryUS: "Korg Minilogue XD synthesizer",
            },
      alternative: {
        name: "Roland GO:KEYS 3",
        brand: "Roland",
        subtitle: "61 teclas con motor ZEN-Core, acompañamientos y Bluetooth",
        priceRange: "340 – 390 € / USD",
        keys: "61 teclas",
        action: "Sensible tipo caja",
        polyphony: "128 voces",
        why: "Si además de sonidos de sintetizador quieres 61 teclas completas, altavoces potentes y ritmos para improvisar.",
        slug: "roland-go-keys-3",
        queryES: "Roland GO KEYS 3 teclado",
        queryUS: "Roland GO KEYS 3 keyboard",
      },
      accessories: [
        {
          name: "Soporte Doble X RockJam Xfinity",
          role: "Soporte metálico estable",
          note: "Bloqueo rápido en altura con correas de sujeción para evitar deslizamientos.",
          queryES: "RockJam Xfinity soporte teclado doble X",
          queryUS: "RockJam Xfinity double X keyboard stand",
        },
        {
          name: "Audio-Technica ATH-M20x",
          role: "Auriculares cerrados",
          note: "Cable largo de 3 metros y aislamiento óptimo para diseñar sonidos de noche.",
          queryES: "Audio-Technica ATH-M20x",
          queryUS: "Audio-Technica ATH-M20x",
        },
      ],
    };
  }

  // 3. Niños pequeños (3–6 años)
  if (age === "nino-pequeno") {
    return {
      headline: "Teclado musical ligero adaptado a manos infantiles (3 a 6 años)",
      diagnosis:
        "En edades tempranas lo prioritario es despertar el oído musical sin frustrar dedos pequeños con teclas pesadas. Evita juguetes desafinados y apuesta por miniteclas o 61 teclas suaves con afinación real de Yamaha o Casio.",
      primary:
        budget === "bajo-150"
          ? {
              name: "Casio SA-81",
              brand: "Casio",
              subtitle: "44 miniteclas, polifonía de 32 notas y 100 tonos reales",
              priceRange: "75 – 95 € / USD",
              keys: "44 miniteclas",
              action: "Suave infantil sin resistencia",
              polyphony: "32 voces",
              why: "Tamaño perfecto para manos pequeñas, salida de auriculares, metrónomo y botón directo de piano para empezar jugando.",
              slug: "casio-sa-81",
              queryES: "Casio SA-81 teclado infantil",
              queryUS: "Casio SA-81 mini keyboard",
            }
          : {
              name: "Yamaha EZ-310",
              brand: "Yamaha",
              subtitle: "61 teclas iluminadas con sensibilidad y lecciones paso a paso",
              priceRange: "260 – 310 € / USD",
              keys: "61 teclas iluminadas",
              action: "Sensible a la pulsación",
              polyphony: "48 voces",
              why: "Las luces guían cada nota para que el niño toque canciones desde la primera semana mientras desarrolla oído y ritmo.",
              slug: "yamaha-ez-310",
              queryES: "Yamaha EZ-310 teclado teclas iluminadas",
              queryUS: "Yamaha EZ-310 lighted keyboard",
            },
      alternative: {
        name: "Yamaha PSR-F52",
        brand: "Yamaha",
        subtitle: "61 teclas tamaño estándar, ultraligero y resistente",
        priceRange: "110 – 135 € / USD",
        keys: "61 teclas",
        action: "Ligera sin contrapeso",
        polyphony: "32 voces",
        why: "Si prefieres que el niño tenga ya 61 teclas de tamaño completo a precio muy contenido y con excelente durabilidad.",
        slug: "yamaha-psr-f52",
        queryES: "Yamaha PSR-F52 teclado musical",
        queryUS: "Yamaha PSR-F52 keyboard",
      },
      accessories: [
        {
          name: "Banqueta Plegable Acolchada RockJam",
          role: "Altura regulable para niños",
          note: "Permite mantener los antebrazos paralelos al teclado desde el primer día.",
          queryES: "RockJam banqueta teclado plegable acolchada",
          queryUS: "RockJam padded keyboard bench",
        },
        {
          name: "Soporte Doble X Ajustable",
          role: "Soporte seguro para casa",
          note: "Se regula a menor altura infantil y se pliega en segundos tras practicar.",
          queryES: "soporte teclado doble X ajustable correas",
          queryUS: "double X keyboard stand straps",
        },
      ],
    };
  }

  // 4. Piano de mueble fijo en salón / conservatorio con presupuesto alto
  if (
    space === "mueble-fijo" &&
    (budget === "alto-1200" || age === "conservatorio") &&
    keys !== "61"
  ) {
    return {
      headline: "Piano digital de mueble de 88 teclas contrapesadas con triple pedal",
      diagnosis:
        "Al contar con un rincón fijo en casa y buscar progresión real a largo plazo, un piano digital de consola ofrece máxima estabilidad estructural, triple pedal fijo (damper, sostenuto y una corda) y proyección acústica superior.",
      primary: {
        name: "Yamaha Arius YDP-145",
        brand: "Yamaha",
        subtitle: "88 teclas GHS contrapesadas + muestreo de cola Yamaha CFX",
        priceRange: "890 – 1.050 € / USD",
        keys: "88 teclas contrapesadas",
        action: "Graded Hammer Standard (GHS)",
        polyphony: "192 voces",
        why: "El mueble doméstico más recomendado por profesores para los primeros 5–7 años de estudio gracias a su fiabilidad y timbre equilibrado.",
        slug: "yamaha-arius-ydp-145",
        queryES: "Yamaha Arius YDP-145 piano digital",
        queryUS: "Yamaha Arius YDP-145 digital piano",
      },
      alternative: {
        name: "Roland RP107",
        brand: "Roland",
        subtitle: "Consola compacta con teclado PHA-4 Standard y Bluetooth MIDI",
        priceRange: "850 – 990 € / USD",
        keys: "88 teclas contrapesadas",
        action: "PHA-4 Standard con escape",
        polyphony: "256 voces",
        why: "Supera al Arius YDP-145 en polifonía (256 voces) y ofrece tacto tipo marfil con escape simulado para repertorio clásico.",
        slug: "roland-rp107",
        queryES: "Roland RP107 piano digital",
        queryUS: "Roland RP107 digital piano",
      },
      accessories: [
        {
          name: "Banqueta de Piano Songmics con Cajón",
          role: "Asiento estable con almacenamiento",
          note: "Espacio interior para libros de partituras y altura estándar de piano vertical.",
          queryES: "Songmics banqueta piano cajon partituras",
          queryUS: "Songmics piano bench storage",
        },
        {
          name: "Audio-Technica ATH-M40x",
          role: "Auriculares para estudiar de noche",
          note: "Incluyen adaptador de rosca 6,35 mm para conectar directamente al piano.",
          queryES: "Audio-Technica ATH-M40x",
          queryUS: "Audio-Technica ATH-M40x",
        },
      ],
    };
  }

  // 5. Piano serio 88 teclas contrapesadas portátil
  if (
    goal === "piano-serio" ||
    age === "conservatorio" ||
    touch === "contrapesada" ||
    keys === "88" ||
    budget === "serio-650" ||
    budget === "alto-1200"
  ) {
    if (budget === "bajo-150" || budget === "medio-350") {
      return {
        headline: "Piano digital de 88 teclas económico para empezar sin romper el presupuesto",
        diagnosis:
          "Quieres las 88 teclas completas con un presupuesto ajustado (menos de 350 € / USD). En este tramo priorizamos modelos contrapesados de entrada como Donner DEP-20 o Alesis Recital Pro para no sacrificar el rango de 7 octavas.",
        primary: {
          name: "Donner DEP-20",
          brand: "Donner",
          subtitle: "88 teclas contrapesadas con acción de martillo y 128 voces",
          priceRange: "310 – 365 € / USD",
          keys: "88 teclas contrapesadas",
          action: "Graded Hammer Action",
          polyphony: "128 voces",
          why: "El rey calidad-precio de Amazon en su franja: ofrece teclas verdaderamente contrapesadas, 238 tonos y altavoces de 25 W.",
          slug: "donner-dep-20",
          queryES: "Donner DEP-20 piano digital 88 teclas",
          queryUS: "Donner DEP-20 88 key weighted digital piano",
        },
        alternative: {
          name: "Alesis Recital Pro",
          brand: "Alesis",
          subtitle: "88 teclas con acción de martillo y sensibilidad ajustable",
          priceRange: "320 – 379 € / USD",
          keys: "88 teclas contrapesadas",
          action: "Hammer-Action contrapesada",
          polyphony: "128 voces",
          why: "Gran alternativa portátil que incluso funciona con pilas D y trae modo lección dividido para profesor y alumno.",
          slug: "alesis-recital-pro",
          queryES: "Alesis Recital Pro piano digital 88",
          queryUS: "Alesis Recital Pro 88 key",
        },
        accessories: [
          {
            name: "Soporte Tipo Z Liquid Stands / Plixio",
            role: "Soporte ultraestable para 88 teclas",
            note: "No choca con tus rodillas al tocar sentado y soporta pianos pesados sin balanceo.",
            queryES: "soporte teclado tipo Z reforzado 88 teclas",
            queryUS: "Liquid Stands Z style keyboard stand",
          },
          {
            name: "M-Audio SP-2",
            role: "Pedal de sustain metálico tipo piano",
            note: "Reemplaza al pedal cuadrado de plástico con tacto real y selector de polaridad.",
            queryES: "M-Audio SP-2 pedal sustain",
            queryUS: "M-Audio SP-2 sustain pedal",
          },
        ],
      };
    }

    const highBudget = budget === "alto-1200";
    return {
      headline: highBudget
        ? "Piano digital portátil avanzado de 88 teclas contrapesadas con Bluetooth"
        : "El mejor piano digital de 88 teclas contrapesadas calidad-precio",
      diagnosis:
        "Para desarrollar técnica de dedos, control de matices y poder estudiar repertorio clásico o moderno sin cambiar de instrumento al año siguiente, el estándar real empieza en 88 teclas con acción de martillo graduada.",
      primary: highBudget
        ? {
            name: "Roland FP-30X",
            brand: "Roland",
            subtitle: "Teclado PHA-4 con escape, 256 voces y Bluetooth Audio/MIDI",
            priceRange: "620 – 720 € / USD",
            keys: "88 teclas contrapesadas",
            action: "PHA-4 Standard (tacto marfil + escape)",
            polyphony: "256 voces",
            why: "Referencia absoluta para estudiantes intermedios y avanzados: altavoces estéreo de 22 W y conexión inalámbrica directa con apps.",
            slug: "roland-fp-30x",
            queryES: "Roland FP-30X piano digital",
            queryUS: "Roland FP-30X digital piano",
          }
        : {
            name: "Roland FP-10",
            brand: "Roland",
            subtitle: "El tacto PHA-4 más realista por debajo de 500 € / USD",
            priceRange: "410 – 475 € / USD",
            keys: "88 teclas contrapesadas",
            action: "PHA-4 Standard con escape",
            polyphony: "96 voces",
            why: "Monta exactamente la misma mecánica de teclas que el FP-30X a un precio imbatible en Amazon, además de incluir Bluetooth MIDI.",
            slug: "roland-fp-10",
            queryES: "Roland FP-10 piano digital 88 teclas",
            queryUS: "Roland FP-10 88 key digital piano",
          },
      alternative: highBudget
        ? {
            name: "Yamaha P-225",
            brand: "Yamaha",
            subtitle: "Ultra compacto con acción GHC y sonido de cola Yamaha CFX",
            priceRange: "640 – 720 € / USD",
            keys: "88 teclas contrapesadas",
            action: "Graded Hammer Compact (GHC)",
            polyphony: "192 voces",
            why: "Más ligero y estrecho que el FP-30X, con interfaz USB Audio integrada para grabar directo en tu móvil o portátil.",
            slug: "yamaha-p-225",
            queryES: "Yamaha P-225 piano digital",
            queryUS: "Yamaha P-225 digital piano",
          }
        : {
            name: "Yamaha P-145",
            brand: "Yamaha",
            subtitle: "Sucesor moderno del mítico P-45 con chasis más delgado",
            priceRange: "415 – 479 € / USD",
            keys: "88 teclas contrapesadas",
            action: "Graded Hammer Compact (GHC)",
            polyphony: "64 voces",
            why: "Sonido brillante marca de la casa, peso de solo 11,1 kg y compatibilidad directa con la app Yamaha Smart Pianist.",
            slug: "yamaha-p-145",
            queryES: "Yamaha P-145 piano digital",
            queryUS: "Yamaha P-145 digital piano",
          },
      accessories: [
        {
          name: "Soporte Tipo Z Reforzado (o Mueble Oficial)",
          role: "Estabilidad real sin vibraciones",
          note: "Para pianos de 11 a 15 kg evita soportes simples en X: un soporte tipo Z garantiza firmeza total.",
          queryES: "soporte teclado tipo Z piano 88 teclas",
          queryUS: "heavy duty Z keyboard stand 88 key",
        },
        {
          name: "Roland DP-10 / Yamaha FC4A",
          role: "Pedal damper estilo piano acústico",
          note: "Base antideslizante y recorrido metálico; imprescindible para sustituir el interruptor cuadrado de serie.",
          queryES: "Roland DP-10 pedal sustain",
          queryUS: "Roland DP-10 damper pedal",
        },
      ],
    };
  }

  // 6. Teclados con teclas iluminadas
  if (touch === "iluminadas") {
    return {
      headline: "Teclado de 61 teclas iluminadas con sensibilidad para aprender guiado",
      diagnosis:
        "Las teclas iluminadas eliminan la barrera inicial de leer partituras y son muy motivadoras tanto para niños escolares como para adultos autodidactas, siempre que elijas un modelo con sensibilidad a la velocidad.",
      primary: {
        name: "Yamaha EZ-310",
        brand: "Yamaha",
        subtitle: "61 teclas iluminadas sensibles + 650 voces y modo Keys to Success",
        priceRange: "260 – 310 € / USD",
        keys: "61 teclas iluminadas",
        action: "Sensible a la pulsación",
        polyphony: "48 voces",
        why: "Combina luces guía con respuesta dinámica real y puerto USB-MIDI para ampliar con apps en tablet.",
        slug: "yamaha-ez-310",
        queryES: "Yamaha EZ-310 teclado iluminado",
        queryUS: "Yamaha EZ-310 lighted keys keyboard",
      },
      alternative: {
        name: "Casio Casiotone LK-S250",
        brand: "Casio",
        subtitle: "61 teclas iluminadas con asa integrada y app Casio Music Space",
        priceRange: "165 – 195 € / USD",
        keys: "61 teclas iluminadas",
        action: "Sensible (2 niveles)",
        polyphony: "48 voces",
        why: "Opción más económica y ligera con sistema Step-Up Lesson integrado y funcionamiento a pilas.",
        slug: "casio-casiotone-lk-s250",
        queryES: "Casio LK-S250 teclado iluminado",
        queryUS: "Casio LK-S250 lighted keyboard",
      },
      accessories: [
        {
          name: "RockJam Xfinity Doble X",
          role: "Soporte plegable rápido",
          note: "Ligero y rápido de guardar tras cada sesión de práctica de 20 minutos.",
          queryES: "RockJam Xfinity soporte teclado doble X",
          queryUS: "RockJam Xfinity double X keyboard stand",
        },
        {
          name: "M-Audio SP-2",
          role: "Pedal de sustain universal",
          note: "Compatible tanto con Yamaha como con Casio gracias a su interruptor de polaridad.",
          queryES: "M-Audio SP-2 pedal sustain",
          queryUS: "M-Audio SP-2 sustain pedal",
        },
      ],
    };
  }

  // 7. Teclados de 76 teclas
  if (keys === "76") {
    return {
      headline: "Teclado portátil de 76 teclas sensibles: equilibrio entre rango y ligereza",
      diagnosis:
        "76 teclas te regalan más de una octava extra respecto a un teclado de 61 para tocar baladas y piezas de piano pop a dos manos sin llegar al peso ni al largo (132 cm) de un piano de 88 teclas.",
      primary: {
        name: "Yamaha PSR-EW320",
        brand: "Yamaha",
        subtitle: "76 teclas sensibles + 650 sonidos + USB Audio/MIDI integrado",
        priceRange: "310 – 360 € / USD",
        keys: "76 teclas",
        action: "Sensible a la pulsación",
        polyphony: "48 voces",
        why: "El 76 teclas más completo para principiantes que quieren acompañamientos, funciones didácticas y grabación directa por USB.",
        slug: "yamaha-psr-ew320",
        queryES: "Yamaha PSR-EW320 teclado 76 teclas",
        queryUS: "Yamaha PSR-EW320 76 key keyboard",
      },
      alternative: {
        name: "Yamaha NP-35 Piaggero",
        brand: "Yamaha",
        subtitle: "76 teclas Graded Soft Touch en un chasis minimalista de 6 kg",
        priceRange: "340 – 395 € / USD",
        keys: "76 teclas",
        action: "Graded Soft Touch (suave graduado)",
        polyphony: "64 voces",
        why: "Estética sobria estilo piano sin distracciones de cientos de botones, ideal para centrarte en tocar canciones con buen sonido.",
        slug: "yamaha-np-35-piaggero",
        queryES: "Yamaha NP-35 Piaggero",
        queryUS: "Yamaha NP-35 Piaggero",
      },
      accessories: [
        {
          name: "Soporte Doble X Reforzado",
          role: "Base plegable para 76 teclas",
          note: "Soporta holgadamente los 5–6 kg del instrumento ocupando muy poco espacio.",
          queryES: "soporte teclado doble X reforzado",
          queryUS: "double X keyboard stand heavy duty",
        },
        {
          name: "Yamaha FC4A",
          role: "Pedal de sustain estilo piano",
          note: "Tacto orgánico y polaridad nativa para cualquier teclado Yamaha.",
          queryES: "Yamaha FC4A pedal sustain",
          queryUS: "Yamaha FC4A sustain pedal",
        },
      ],
    };
  }

  // 8. Default óptimo: 61 teclas con sensibilidad (Niños escolares y adultos hobby)
  const ultraBudget = budget === "bajo-150";
  return {
    headline: ultraBudget
      ? "Teclado de 61 teclas con sensibilidad por debajo de 160 € / USD"
      : "El teclado portátil de 61 teclas con sensibilidad nº 1 para empezar",
    diagnosis:
      "Para aprender tus primeras canciones, practicar acordes pop y comprobar tu constancia sin una inversión elevada, el requisito mínimo indispensable es tener 61 teclas de tamaño estándar con sensibilidad a la velocidad (suena más fuerte o suave según cómo pulses).",
    primary: ultraBudget
      ? {
          name: "Casio Casiotone CT-S300",
          brand: "Casio",
          subtitle: "61 teclas sensibles + rueda pitch bend + asa integrada (3,3 kg)",
          priceRange: "145 – 169 € / USD",
          keys: "61 teclas",
          action: "Sensible a la pulsación (2 niveles)",
          polyphony: "48 voces",
          why: "El único teclado superventas en este precio que ofrece sensibilidad real, conectividad USB-MIDI para apps y diseño ultraportátil.",
          slug: "casio-casiotone-ct-s300",
          queryES: "Casio Casiotone CT-S300 teclado",
          queryUS: "Casio Casiotone CT-S300 keyboard",
        }
      : {
          name: "Yamaha PSR-E383",
          brand: "Yamaha",
          subtitle: "61 teclas sensibles + 650 voces + USB Audio/MIDI y modo lección",
          priceRange: "215 – 255 € / USD",
          keys: "61 teclas",
          action: "Sensible a la velocidad",
          polyphony: "48 voces",
          why: "La recomendación universal para empezar: mejor sonido de piano de su gama, función Auto Chord Play y conexión USB directa al ordenador.",
          slug: "yamaha-psr-e383",
          queryES: "Yamaha PSR-E383 teclado musical",
          queryUS: "Yamaha PSR-E383 portable keyboard",
        },
    alternative: ultraBudget
      ? {
          name: "Alesis Harmony 61 MKIII",
          brand: "Alesis",
          subtitle: "Pack todo en uno con soporte, banqueta, auriculares y micrófono",
          priceRange: "115 – 145 € / USD",
          keys: "61 teclas",
          action: "Ligera sin sensibilidad",
          polyphony: "32 voces",
          why: "Si buscas un regalo llave en mano con todos los accesorios en la misma caja por debajo de 150 € / USD.",
          slug: "alesis-harmony-61-mk3",
          queryES: "Alesis Harmony 61 MKIII pack teclado",
          queryUS: "Alesis Harmony 61 MKIII keyboard bundle",
        }
      : {
          name: "Casio Casiotone CT-S1",
          brand: "Casio",
          subtitle: "61 teclas sensibles con motor de sonido AiX y diseño minimalista",
          priceRange: "219 – 249 € / USD",
          keys: "61 teclas",
          action: "Sensible tipo caja de piano",
          polyphony: "64 voces",
          why: "Si prefieres un diseño elegante para el salón con 61 sonidos de altísima calidad y altavoces sorprendentes.",
          slug: "casio-casiotone-ct-s1",
          queryES: "Casio Casiotone CT-S1 teclado",
          queryUS: "Casio Casiotone CT-S1 keyboard",
        },
    accessories: [
      {
        name: "RockJam Xfinity Doble X",
        role: "Soporte estable y plegable",
        note: "Altura regulable para tocar sentado o de pie y correas de seguridad incluidas.",
        queryES: "RockJam Xfinity soporte teclado doble X",
        queryUS: "RockJam Xfinity double X keyboard stand",
      },
      {
        name: "M-Audio SP-2",
        role: "Pedal de sustain universal",
        note: "Transforma por completo la expresividad de un teclado de 61 teclas desde el primer mes.",
        queryES: "M-Audio SP-2 pedal sustain",
        queryUS: "M-Audio SP-2 sustain pedal",
      },
    ],
  };
}

export default function KeyboardRecommender({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [age, setAge] = useState<AgeProfile>("adulto");
  const [goal, setGoal] = useState<GoalLevel>("hobby-cero");
  const [budget, setBudget] = useState<BudgetTier>("serio-650");
  const [keys, setKeys] = useState<KeyCountPref>("auto");
  const [touch, setTouch] = useState<TouchPref>("contrapesada");
  const [space, setSpace] = useState<SpaceType>("soporte-plegable");

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const result = useMemo(
    () => computeRecommendation(age, goal, budget, keys, touch, space),
    [age, goal, budget, keys, touch, space]
  );

  const pillClass = (active: boolean) =>
    `rounded-2xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
      active
        ? "border-[#c8101a] bg-[#100d0c] text-[#ece0d8] shadow-md"
        : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
    }`;

  return (
    <section
      id="recomendador"
      className="scroll-mt-20 border-y border-[#100d0c]/15 bg-[#f5ede7] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
            Recomendador Interactivo · 6 Parámetros Reales
          </span>
          <h2 className="mt-4 font-display text-[clamp(38px,5.6vw,78px)] text-[#100d0c]">
            Encuentra tu teclado ideal.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4b3f3a]">
            Selecciona tu edad, objetivo musical, presupuesto, teclas, sensibilidad y espacio disponible. Calculamos el instrumento exacto y sus accesorios compatibles en Amazon España y USA/Latinoamérica.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: 6 Interactive Controls */}
          <div className="lg:col-span-6 space-y-6 rounded-3xl border border-[#100d0c]/15 bg-[#ece0d8] p-5 sm:p-7">
            {/* 1. Edad */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                1. Edad y perfil del estudiante
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    ["nino-pequeno", "Niño pequeño (3–6 años)"],
                    ["nino-escolar", "Niño / Joven (7–14 años)"],
                    ["adulto", "Adulto principiante (15+)"],
                    ["conservatorio", "Estudiante conservatorio"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAge(val)}
                    className={pillClass(age === val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Experiencia / Meta */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                2. Experiencia y objetivo musical
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    ["hobby-cero", "Empezar desde cero / Pop"],
                    ["piano-serio", "Aprender piano a 2 manos"],
                    ["produccion-midi", "Producción PC / Mac / iPad"],
                    ["sintesis-banda", "Sintetizador / Tocar en grupo"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setGoal(val)}
                    className={pillClass(goal === val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Presupuesto */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                3. Presupuesto aproximado (€ / USD)
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    ["bajo-150", "Económico (< 170 €/$)"],
                    ["medio-350", "Equilibrado (170–360 €/$)"],
                    ["serio-650", "Piano serio (360–650 €/$)"],
                    ["alto-1200", "Gama media-alta (650+ €/$)"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setBudget(val)}
                    className={pillClass(budget === val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Cantidad de teclas */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                4. Cantidad de teclas
              </p>
              <div className="mt-2.5 grid grid-cols-3 sm:grid-cols-5 gap-2">
                {(
                  [
                    ["auto", "Auto"],
                    ["25-49", "25–49"],
                    ["61", "61"],
                    ["76", "76"],
                    ["88", "88"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setKeys(val)}
                    className={pillClass(keys === val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Sensibilidad */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                5. Sensibilidad y tacto de tecla
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    ["sensible", "Ligera con sensibilidad"],
                    ["iluminadas", "Teclas iluminadas guía"],
                    ["semicontrapesada", "Semicontrapesada"],
                    ["contrapesada", "Contrapesada (martillo)"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setTouch(val)}
                    className={pillClass(touch === val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Espacio */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                6. Espacio disponible en casa
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {(
                  [
                    ["escritorio", "Escritorio / Armario"],
                    ["soporte-plegable", "Soporte plegable"],
                    ["mueble-fijo", "Rincón fijo salón"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSpace(val)}
                    className={pillClass(space === val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Result Card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-3xl border-2 border-[#100d0c] bg-white p-6 sm:p-8 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#c8101a]/12 px-3 py-1 text-xs font-black uppercase text-[#c8101a]">
                  Resultado a Medida
                </span>
                <span className="text-xs font-bold text-[#4b3f3a]">
                  {result.primary.keys} · {result.primary.priceRange}
                </span>
              </div>

              <h3 className="mt-3 text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
                {result.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b3f3a]">{result.diagnosis}</p>

              {/* Winner #1 */}
              <div className="mt-5 rounded-2xl border border-[#c8101a]/25 bg-[#f5ede7] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 text-[11px] font-black uppercase text-[#ece0d8]">
                    #1 Recomendación Principal
                  </span>
                  <span className="text-xs font-black text-[#7a4a00]">
                    {result.primary.priceRange}
                  </span>
                </div>
                <p className="mt-2 text-2xl font-black tracking-tight text-[#100d0c]">
                  {result.primary.name}
                </p>
                <p className="text-xs font-bold text-[#4b3f3a]">{result.primary.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <span className="rounded-lg bg-white px-2.5 py-1">{result.primary.keys}</span>
                  <span className="rounded-lg bg-white px-2.5 py-1">{result.primary.action}</span>
                  <span className="rounded-lg bg-white px-2.5 py-1">
                    Polifonía: {result.primary.polyphony}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#2a221f]">{result.primary.why}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <AmazonButton
                    spec={{ queryES: result.primary.queryES, queryUS: result.primary.queryUS }}
                    label={`Ver ${result.primary.name} en Amazon`}
                  />
                  {publishedSet.has(result.primary.slug) && (
                    <Link
                      href={`/${result.primary.slug}/`}
                      className="text-sm font-black text-[#100d0c] underline decoration-[#c8101a] decoration-2 underline-offset-4 hover:text-[#c8101a]"
                    >
                      Leer análisis completo →
                    </Link>
                  )}
                </div>
              </div>

              {/* Alternative #2 */}
              <div className="mt-4 rounded-2xl border border-[#100d0c]/15 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#0a2a9c]">
                      #2 Alternativa recomendada · {result.alternative.priceRange}
                    </span>
                    <p className="text-lg font-black text-[#100d0c]">{result.alternative.name}</p>
                    <p className="text-xs text-[#4b3f3a]">{result.alternative.why}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <AmazonButton
                      spec={{
                        queryES: result.alternative.queryES,
                        queryUS: result.alternative.queryUS,
                      }}
                      label="Ver en Amazon"
                    />
                    {publishedSet.has(result.alternative.slug) && (
                      <Link
                        href={`/${result.alternative.slug}/`}
                        className="text-xs font-black text-[#100d0c] underline hover:text-[#c8101a]"
                      >
                        Ver reseña →
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Compatible Accessories */}
              <div className="mt-5 border-t border-[#100d0c]/12 pt-4">
                <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                  Accesorios compatibles recomendados
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {result.accessories.map((acc) => (
                    <div
                      key={acc.name}
                      className="rounded-2xl border border-[#100d0c]/12 bg-[#ece0d8]/50 p-3.5 flex flex-col justify-between gap-2"
                    >
                      <div>
                        <p className="text-[11px] font-black uppercase text-[#7a4a00]">
                          {acc.role}
                        </p>
                        <p className="text-sm font-black text-[#100d0c]">{acc.name}</p>
                        <p className="mt-1 text-xs text-[#4b3f3a]">{acc.note}</p>
                      </div>
                      <AmazonButton
                        spec={{ queryES: acc.queryES, queryUS: acc.queryUS }}
                        label="Ver accesorio"
                        className="!min-h-[36px] !px-3.5 !text-xs self-start"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#100d0c] px-4 py-3 text-xs text-[#ece0d8]">
                <span>¿Dudas entre dos modelos o medidas exactas para tu espacio?</span>
                <button
                  type="button"
                  onClick={() =>
                    openChat(
                      `El recomendador me sugiere ${result.primary.name} o ${result.alternative.name}. ¿Cuál conviene más para mi caso?`
                    )
                  }
                  className="rounded-full bg-[#c8101a] px-3.5 py-1.5 font-black text-white hover:bg-[#a90c15] cursor-pointer"
                >
                  Preguntar al Asesor IA →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
