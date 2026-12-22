import { getAppliance, getApplianceMonthlyKwh } from "./appliances";
import {
  EXAMPLE_ELECTRICITY_PRICE,
  formatCurrency,
  formatElectricityPrice,
  formatKwh,
} from "./electricity";

export type EditorialQuickFact = {
  label: string;
  value: string;
};

export type EditorialSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
};

export type EditorialFaq = {
  question: string;
  answer: string;
};

export type EditorialSource = {
  title: string;
  url: string;
};

export type EditorialRelatedLink = {
  href: string;
  title: string;
};

export type EditorialComparison = {
  title: string;
  description: string;
  firstLabel: string;
  secondLabel: string;
  rows: {
    criterion: string;
    first: string;
    second: string;
  }[];
};

export type EditorialGuide = {
  slug: string;
  indexable: boolean;
  eyebrow: string;
  title: string;
  seoTitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  intro: string;
  directAnswer: string;
  quickFacts: EditorialQuickFact[];
  comparison?: EditorialComparison;
  sections: EditorialSection[];
  faq: EditorialFaq[];
  sources: EditorialSource[];
  related: EditorialRelatedLink[];
};

/**
 * Hogar de ejemplo de la guía de consumo mensual. Suma los escenarios
 * educativos visibles de cada ficha para mostrar qué usos mueven la cifra;
 * no es una media estadística de los hogares españoles.
 */
function exampleMonthlyKwh(slug: string, units = 1) {
  const item = getAppliance(slug);
  if (!item) {
    throw new Error(`Ficha inexistente en el hogar de ejemplo: ${slug}`);
  }
  return getApplianceMonthlyKwh(item) * units;
}

const householdBaseItems = [
  { label: "Frigorífico combi", kwh: exampleMonthlyKwh("frigorifico") },
  { label: "Lavadora", kwh: exampleMonthlyKwh("lavadora") },
  { label: "Lavavajillas", kwh: exampleMonthlyKwh("lavavajillas") },
  { label: "Placa de inducción", kwh: exampleMonthlyKwh("placa-de-induccion") },
  { label: "Horno", kwh: exampleMonthlyKwh("horno") },
  { label: "Microondas", kwh: exampleMonthlyKwh("microondas") },
  { label: "Televisor", kwh: exampleMonthlyKwh("televisor") },
  { label: "Router wifi", kwh: exampleMonthlyKwh("router-wifi") },
  { label: "Diez bombillas LED", kwh: exampleMonthlyKwh("bombilla-led", 10) },
];
const householdBaseKwh = householdBaseItems.reduce(
  (total, entry) => total + entry.kwh,
  0,
);
const householdWaterKwh = exampleMonthlyKwh("termo-electrico");
const householdHeatingKwh = exampleMonthlyKwh("radiador-de-aceite");
const householdCarKwh = exampleMonthlyKwh("coche-electrico");

function kwhText(value: number) {
  return formatKwh(Math.round(value), 0);
}

function costText(value: number) {
  return formatCurrency(value * EXAMPLE_ELECTRICITY_PRICE);
}

/**
 * Potencias y coste por hora de los ejemplos de calefacción, leídos de las
 * fichas para que la comparativa nunca diverja de ellas.
 */
const heaterComparisonSlugs = [
  "manta-electrica",
  "toallero-electrico",
  "brasero-electrico",
  "emisor-termico",
  "estufa-halogena",
  "calefactor-electrico",
  "radiador-de-aceite",
  "acumulador-de-calor",
];

function heaterWattsValue(slug: string) {
  const item = getAppliance(slug);
  if (!item || item.calculation.method !== "power") {
    throw new Error(`Ficha de calefacción sin potencia: ${slug}`);
  }
  return item.calculation.watts;
}

function heaterWatts(slug: string) {
  return heaterWattsValue(slug).toLocaleString("es-ES", { useGrouping: "always" });
}

function heaterHourCost(slug: string) {
  return formatCurrency((heaterWattsValue(slug) / 1000) * EXAMPLE_ELECTRICITY_PRICE);
}


/**
 * Comparativa de secado: potencias y kWh por ciclo leídos de las fichas.
 * Las horas por colada son supuestos visibles de la guía, no mediciones.
 */
const DRYING_RACK_HOURS = 4;
const DRYING_DEHUMIDIFIER_HOURS = 5;

function formatEs(value: number) {
  return value.toLocaleString("es-ES", { useGrouping: "always" });
}

function dryingWatts(slug: string): string;
function dryingWatts(slug: string, raw: true): number;
function dryingWatts(slug: string, raw?: true) {
  const item = getAppliance(slug);
  if (!item || item.calculation.method !== "power") {
    throw new Error(`Ficha de secado sin potencia: ${slug}`);
  }
  return raw ? item.calculation.watts : formatEs(item.calculation.watts);
}

function dryingDryer() {
  const item = getAppliance("secadora");
  if (!item || item.calculation.method !== "cycle" || !item.labelKwhPer100Cycles) {
    throw new Error("La ficha de secadora debe calcularse por ciclos");
  }
  return { kwh: item.calculation.kwhPerCycle, label: item.labelKwhPer100Cycles };
}

const dryingRackKwh = (dryingWatts("tendedero-electrico", true) / 1000) * DRYING_RACK_HOURS;
const dryingDehumidifierKwh =
  (dryingWatts("deshumidificador", true) / 1000) * DRYING_DEHUMIDIFIER_HOURS;
const dryingDryerKwh = dryingDryer().kwh;
const dryingDryerLabel = dryingDryer().label;

function dryingKwhText(value: number) {
  return formatKwh(value, 2);
}

function dryingCostText(value: number) {
  return formatCurrency(value * EXAMPLE_ELECTRICITY_PRICE);
}

export const editorialGuides: EditorialGuide[] = [
  {
    slug: "secar-ropa-que-gasta-menos",
    indexable: true,
    eyebrow: "Comparativa de secado",
    title: "¿Qué gasta menos para secar la ropa en invierno?",
    seoTitle: "Secadora, tendedero eléctrico o deshumidificador: qué gasta menos",
    description:
      "Compara los kWh y el coste por colada de tender sin electricidad, el tendedero eléctrico, el deshumidificador y la secadora, con los supuestos a la vista.",
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-25",
    intro:
      "En invierno la ropa tendida dentro de casa tarda días en secarse y llena la vivienda de humedad. Las alternativas eléctricas son tres: un tendedero calefactado, un deshumidificador junto a la ropa o una secadora. Cada una gasta distinto y resuelve un problema distinto, así que la comparación justa es por colada y con las horas que de verdad funciona cada aparato.",
    directAnswer: `Tender sin electricidad no cuesta nada, pero en una casa fría y cerrada es lento y añade humedad. De las opciones eléctricas, con los ejemplos de VatioClaro un tendedero eléctrico de ${dryingWatts("tendedero-electrico")} W durante ${formatEs(DRYING_RACK_HOURS)} horas gasta ${dryingKwhText(dryingRackKwh)} por colada (${dryingCostText(dryingRackKwh)}), un deshumidificador de ${dryingWatts("deshumidificador")} W durante ${formatEs(DRYING_DEHUMIDIFIER_HOURS)} horas, ${dryingKwhText(dryingDehumidifierKwh)} (${dryingCostText(dryingDehumidifierKwh)}), y la secadora del ejemplo, ${dryingKwhText(dryingDryerKwh)} (${dryingCostText(dryingDryerKwh)}) a ${formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE)}. La diferencia real la marcan las horas de uso y los kWh por 100 ciclos de tu secadora.`,
    quickFacts: [
      { label: "Fórmula por colada", value: "kW × horas × precio" },
      { label: "Secadora", value: "kWh/100 ciclos ÷ 100" },
      { label: "Lo que más ahorra", value: "Centrifugar más fuerte" },
      { label: "Ojo con", value: "La humedad en casa" },
    ],
    comparison: {
      title: "Energía y coste de una colada con los ejemplos de VatioClaro",
      description: `Potencias y kWh por ciclo de los ejemplos editables de cada ficha; las horas por colada son supuestos de esta guía. Precio de análisis de ${formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE)}. No es una medición de modelos concretos: cambia los datos por los de tus aparatos.`,
      firstLabel: "Supuesto por colada",
      secondLabel: "Energía y coste por colada",
      rows: [
        {
          criterion: "Tendedero sin electricidad",
          first: "Ropa tendida en casa o en el exterior",
          second: "0 kWh · 0,00 €",
        },
        {
          criterion: "Tendedero eléctrico",
          first: `${dryingWatts("tendedero-electrico")} W durante ${formatEs(DRYING_RACK_HOURS)} h`,
          second: `${dryingKwhText(dryingRackKwh)} · ${dryingCostText(dryingRackKwh)}`,
        },
        {
          criterion: "Deshumidificador junto a la ropa",
          first: `${dryingWatts("deshumidificador")} W durante ${formatEs(DRYING_DEHUMIDIFIER_HOURS)} h`,
          second: `${dryingKwhText(dryingDehumidifierKwh)} · ${dryingCostText(dryingDehumidifierKwh)}`,
        },
        {
          criterion: "Secadora",
          first: `${formatEs(dryingDryerLabel)} kWh/100 ciclos de etiqueta`,
          second: `${dryingKwhText(dryingDryerKwh)} · ${dryingCostText(dryingDryerKwh)}`,
        },
      ],
    },
    sections: [
      {
        title: "Lo que hay que evaporar: la clave está en la lavadora",
        paragraphs: [
          "Todas las opciones hacen lo mismo: evaporar el agua que la ropa trae de la lavadora. Cuanta menos agua, menos energía o menos horas necesita cualquier método. Por eso el primer ahorro no está en el secado, sino en el centrifugado.",
          "La etiqueta energética de las lavadoras incluye una clase de eficiencia de centrifugado de la A a la G, calculada con la humedad residual: el agua que queda en la ropa en proporción a su peso seco. Una clase A deja menos de un 45 %; una B, entre un 45 % y un 54 %; una D, entre un 63 % y un 72 %. Con 7 kg de ropa seca, pasar de una D a una B puede suponer más de medio litro de agua menos por colada.",
        ],
        callout:
          "Ejemplo: 7 kg de ropa con un 50 % de humedad residual llevan unos 3,5 litros de agua. Con un 70 %, casi 5 litros. Ese litro y medio de diferencia lo paga la secadora o lo suelta la ropa en el aire de casa.",
      },
      {
        title: "Tendedero eléctrico: poca potencia, muchas horas",
        paragraphs: [
          `Un tendedero calefactado suele tener una potencia baja, como los ${dryingWatts("tendedero-electrico")} W del ejemplo, así que cada hora cuesta poco: ${dryingCostText(dryingWatts("tendedero-electrico", true) / 1000)}. El problema es que una colada completa puede necesitar muchas horas, y muchos modelos no tienen termostato: consumen su potencia completa mientras están encendidos.`,
          "Funciona mejor con prendas finas extendidas sobre las varillas y con funda, que retiene el aire templado. Las toallas gruesas y los vaqueros tardan mucho más. Y el agua que evapora queda dentro de casa: en una habitación cerrada sin ventilar sube la humedad y aparecen condensaciones en las ventanas.",
        ],
      },
      {
        title: "Deshumidificador: seca la ropa y la casa a la vez",
        paragraphs: [
          "Un deshumidificador con la ropa tendida en una habitación cerrada recoge en su depósito el agua que suelta la ropa. Gasta más por hora que un tendedero eléctrico, pero tiene una ventaja que ninguna otra opción da: evita que esa humedad acabe en paredes y ventanas.",
          "Si ya tienes uno por problemas de humedad, usarlo para secar la ropa aprovecha un consumo que harías igualmente. Los modelos con compresor rinden menos con temperaturas bajas; consulta el rango de funcionamiento del fabricante si la habitación está muy fría.",
        ],
      },
      {
        title: "Secadora: rápida, y su gasto está en la etiqueta",
        paragraphs: [
          "La secadora es la opción más rápida y la única que no depende de la temperatura de la casa. Su consumo no se calcula con la potencia máxima, sino con los kWh por 100 ciclos de la etiqueta energética vigente: divídelos entre 100 y tendrás los kWh de una colada.",
          "Las secadoras de bomba de calor reutilizan el calor del aire y suelen tener mejor clase energética que las de resistencia, que calientan el aire, lo usan una vez y lo condensan o lo expulsan. Para dos modelos concretos, compara sus kWh por 100 ciclos: cada 100 kWh/100 ciclos equivalen a 1 kWh por colada, unos 0,25 € a 0,25 €/kWh.",
        ],
      },
      {
        title: "Cómo decidir en tu casa",
        paragraphs: [
          "Calcula el coste de cada opción con tus aparatos y tus horas reales y decide también por lo que necesitas: rapidez, no llenar la casa de humedad o no gastar nada.",
        ],
        bullets: [
          "Si hay sol o viento, tender fuera sigue siendo lo más barato incluso en invierno.",
          "Si la casa tiene humedad o condensaciones, el deshumidificador resuelve las dos cosas.",
          "Si haces muchas coladas o necesitas la ropa el mismo día, mira los kWh por 100 ciclos de la secadora.",
          "Con cualquier opción, centrifugar a más revoluciones reduce el agua que hay que evaporar.",
          "Si tu contrato tiene precios por periodos, programa la secadora o el tendedero en horas valle.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué gasta menos, la secadora o el tendedero eléctrico?",
        answer: `Depende de las horas que uses el tendedero. Con los ejemplos de VatioClaro, ${formatEs(DRYING_RACK_HOURS)} horas de un tendedero de ${dryingWatts("tendedero-electrico")} W son ${dryingKwhText(dryingRackKwh)} frente a ${dryingKwhText(dryingDryerKwh)} de la secadora. Si el tendedero necesita toda la noche o tiene más potencia, puede igualar a una secadora de bomba de calor eficiente.`,
      },
      {
        question: "¿Se puede secar la ropa con un deshumidificador?",
        answer:
          "Sí. Coloca la ropa tendida y el deshumidificador en una habitación pequeña con la puerta y la ventana cerradas, y deja espacio entre prendas para que circule el aire. El aparato recoge el agua que suelta la ropa y evita que la humedad se quede en la casa. Revisa que el depósito no se llene antes de terminar.",
      },
      {
        question: "¿Es malo tender la ropa dentro de casa en invierno?",
        answer:
          "No es malo por sí mismo, pero una colada puede soltar varios litros de agua al aire. En una vivienda fría y poco ventilada eso favorece condensaciones y moho. Ventila unos minutos cuando la ropa esté seca, tiéndela en la estancia mejor ventilada o usa un deshumidificador si el problema se repite.",
      },
      {
        question: "¿Cuánto cuesta poner la secadora una vez?",
        answer:
          "Divide los kWh por 100 ciclos de su etiqueta entre 100 y multiplícalo por tu precio del kWh. Con 140 kWh/100 ciclos, como en el ejemplo, son 1,4 kWh: unos 0,35 € a 0,25 €/kWh. Una colada más pequeña o un programa distinto del de etiqueta pueden consumir otra cantidad.",
      },
    ],
    sources: [
      {
        title: "BOE (DOUE) — Reglamento Delegado (UE) 2019/2014, etiquetado energético de lavadoras (clases de centrifugado, cuadro 3 del anexo II)",
        url: "https://boe.es/doue/2019/315/L00029-00067.pdf",
      },
      {
        title: "Comisión Europea — Nueva etiqueta energética de secadoras",
        url: "https://energy-efficient-products.ec.europa.eu/product-list/tumble-dryers_en",
      },
      {
        title: "IDAE — Guía práctica de la energía",
        url: "https://www.idae.es/guia-practica-de-la-energia-consumo-eficiente-y-responsable",
      },
    ],
    related: [
      { href: "/consumo/tendedero-electrico", title: "Calcular el coste del tendedero eléctrico" },
      { href: "/consumo/secadora", title: "Calcular el coste de la secadora" },
      { href: "/consumo/deshumidificador", title: "Calcular el coste del deshumidificador" },
      { href: "/consumo/lavadora", title: "Calcular el coste de la lavadora" },
    ],
  },
  {
    slug: "calefaccion-electrica-que-gasta-menos",
    indexable: true,
    eyebrow: "Comparativa de calefacción",
    title: "¿Qué calefacción eléctrica gasta menos?",
    seoTitle: "Qué calefacción eléctrica gasta menos: coste por hora",
    description:
      "Compara el coste por hora de radiador, emisor, calefactor, estufa halógena, brasero, manta, acumulador y bomba de calor con las fórmulas a la vista.",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    intro:
      "Radiadores de aceite, emisores térmicos, calefactores, estufas halógenas, toalleros y acumuladores tienen algo en común: calientan con una resistencia, y una resistencia convierte cada kWh de electricidad en un kWh de calor. Ninguno es «de bajo consumo» por su tecnología. Lo que cambia la factura es la potencia, las horas de uso, si calientas toda la habitación o solo a la persona, el precio de la hora en que consumes y si usas una bomba de calor, que es la única que entrega más calor que la electricidad que gasta.",
    directAnswer: `Para calentar una habitación, la calefacción eléctrica que menos gasta es una bomba de calor (un split con modo calor o la aerotermia), porque entrega varios kWh de calor por cada kWh eléctrico. Entre los aparatos de resistencia, todos gastan lo mismo por cada kWh de calor; lo más barato es calentar solo a la persona: una manta eléctrica de ${heaterWatts("manta-electrica")} W cuesta unos ${heaterHourCost("manta-electrica")} por hora y un brasero de ${heaterWatts("brasero-electrico")} W unos ${heaterHourCost("brasero-electrico")}, frente a ${heaterHourCost("radiador-de-aceite")} de un radiador de ${heaterWatts("radiador-de-aceite")} W a plena potencia (${formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE)}).`,
    quickFacts: [
      { label: "Resistencia", value: "1 kWh eléctrico = 1 kWh de calor" },
      { label: "Bomba de calor", value: "Varios kWh de calor por kWh eléctrico" },
      { label: "Coste por hora", value: "kW × precio del kWh" },
      { label: "Más barato", value: "Calentar a la persona, no la casa" },
    ],
    comparison: {
      title: "Coste de una hora a plena potencia con los ejemplos de VatioClaro",
      description: `Potencias de los ejemplos editables de cada ficha y precio de análisis de ${formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE)}. Con termostato, la resistencia no está encendida toda la hora y el coste real es menor. No es una medición de modelos concretos.`,
      firstLabel: "Potencia del ejemplo",
      secondLabel: "Coste por hora a plena potencia",
      rows: heaterComparisonSlugs.map((slug) => ({
        criterion: getAppliance(slug)?.name ?? slug,
        first: `${heaterWatts(slug)} W`,
        second: heaterHourCost(slug),
      })),
    },
    sections: [
      {
        title: "La regla que desmonta el «bajo consumo»",
        paragraphs: [
          "Un emisor térmico, un radiador de aceite, un calefactor de aire o una estufa de cuarzo de 1.000 W consumen exactamente 1 kWh por cada hora con la resistencia encendida, y entregan 1 kWh de calor. El aceite, el fluido térmico, la cerámica o los ladrillos de un acumulador cambian cómo y cuándo se reparte ese calor, no cuánta energía hace falta.",
          "Por eso, cuando un anuncio promete que un emisor «gasta la mitad», compara potencias y horas reales. Un aparato con buen termostato y programación puede gastar menos porque está menos tiempo encendido o calienta solo cuando hay alguien, no porque convierta mejor la electricidad.",
        ],
        callout:
          "Fórmula: coste de una hora = potencia en kW × precio del kWh. Un aparato de 2.000 W a 0,25 €/kWh cuesta 0,50 € por cada hora con la resistencia encendida.",
      },
      {
        title: "Calentar a la persona cuesta mucho menos que calentar la casa",
        paragraphs: [
          `La forma más barata de no pasar frío con electricidad es llevar el calor al cuerpo: una manta eléctrica de ${heaterWatts("manta-electrica")} W o un brasero bajo la mesa camilla de ${heaterWatts("brasero-electrico")} W necesitan mucha menos potencia que un aparato que tiene que calentar todo el aire de la estancia. Una estufa halógena dirigida hacia el sofá funciona con la misma lógica: da calor inmediato a quien está delante.`,
          "La contrapartida es que la habitación sigue fría. Si necesitas moverte por la casa o evitar humedades, esas soluciones no sustituyen a la calefacción, pero pueden reducir mucho las horas en que la enciendes.",
        ],
      },
      {
        title: "La bomba de calor es la única que multiplica",
        paragraphs: [
          "Un aire acondicionado con bomba de calor o un equipo de aerotermia no generan el calor con una resistencia: lo trasladan desde el aire exterior. En condiciones normales entregan varios kWh de calor por cada kWh eléctrico, según su COP o, para toda la temporada, su SCOP.",
          "Si ya tienes un split con modo calor, suele ser la forma más barata de calentar esa estancia con electricidad. Para el mismo calor, un equipo con un rendimiento de 3 necesita un tercio de la energía que un radiador. Ese rendimiento baja cuando hace mucho frío fuera y depende de la instalación, así que no lo tomes como una cifra fija.",
        ],
      },
      {
        title: "Cuándo importa la hora: acumuladores y tarifa con discriminación horaria",
        paragraphs: [
          "Un acumulador de calor consume lo mismo que un radiador para el mismo calor, pero carga de madrugada. Si tu contrato tiene precios distintos por periodos, esa energía se paga al precio del valle, que en la tarifa 2.0TD va de 0:00 a 8:00 los laborables y todo el día los fines de semana y festivos nacionales.",
          "Con un precio único todo el día, el acumulador pierde esa ventaja. Antes de instalarlo o de cambiar de tarifa, revisa cuántos kWh consumes en cada periodo en los datos de tu distribuidora y calcula el coste con cada opción.",
        ],
      },
      {
        title: "Cómo calcular tu caso en cinco minutos",
        paragraphs: [
          "Busca la potencia de tu aparato en la placa de características, estima cuántas horas al día está realmente encendida la resistencia y multiplica: kW × horas × días × precio del kWh. Si tiene termostato, un medidor de enchufe durante un par de días te dará los kWh reales, que es el dato más fiable.",
        ],
        bullets: [
          "Potencia en kW: los vatios divididos entre 1.000.",
          "Horas reales de resistencia, no horas enchufado.",
          "Precio del kWh de tu contrato y, si lo tiene, del periodo en que consumes.",
          "Potencia contratada: varios aparatos de 2.000 W a la vez pueden hacer saltar el ICP.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Los emisores térmicos de bajo consumo gastan menos?",
        answer:
          "No por cada kWh de calor. Un emisor térmico es un aparato de resistencia como un radiador de aceite o un calefactor. Puede gastar menos si su termostato y su programación lo mantienen menos tiempo encendido, pero un emisor de 1.000 W consume 1 kWh por cada hora con la resistencia activa.",
      },
      {
        question: "¿Qué gasta menos, un radiador de aceite o un calefactor?",
        answer:
          "A igual potencia y mismas horas de resistencia encendida, consumen lo mismo. El calefactor de aire calienta antes y se enfría antes; el radiador de aceite tarda más, pero conserva el calor. Elige por el uso: unos minutos en el baño o una habitación durante horas.",
      },
      {
        question: "¿Cuánto cuesta tener la calefacción eléctrica encendida todo el día?",
        answer:
          "Multiplica la potencia por las horas reales de resistencia y por tu precio. Un aparato de 2.000 W con la resistencia activa ocho horas consume 16 kWh, unos 4 € al día a 0,25 €/kWh. Con termostato y una casa bien aislada, la resistencia estará encendida menos tiempo y el coste bajará.",
      },
      {
        question: "¿Merece la pena el aire acondicionado para calentar?",
        answer:
          "Si es un equipo con bomba de calor, suele ser la opción eléctrica más barata para calentar una estancia, porque entrega más calor que la electricidad que consume. Revisa en su ficha el SCOP o la clase energética en modo calor y ten en cuenta que su rendimiento baja con temperaturas exteriores muy frías.",
      },
    ],
    sources: [
      {
        title: "Comisión Europea — Calefactores locales y etiqueta energética",
        url: "https://energy-efficient-products.ec.europa.eu/product-list/local-space-heaters_en",
      },
      {
        title: "IDAE — Guía de la bomba de calor (2023)",
        url: "https://www.idae.es/sites/default/files/documentos/publicaciones_idae/Guias_IDAE_La_Bomba_de_calor_2023_V11.pdf",
      },
      {
        title: "BOE — Circular 3/2020 de la CNMC, metodología de los peajes de transporte y distribución",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-1066",
      },
    ],
    related: [
      { href: "/guias/radiador-electrico-vs-bomba-calor", title: "Radiador eléctrico frente a bomba de calor" },
      { href: "/consumo/acumulador-de-calor", title: "Calcular la carga de un acumulador" },
      { href: "/consumo/manta-electrica", title: "Calcular el coste de la manta eléctrica" },
      { href: "/guias/horarios-luz-punta-llano-valle", title: "Consultar las horas valle" },
    ],
  },
  {
    slug: "por-que-ha-subido-factura-luz",
    indexable: true,
    eyebrow: "Diagnóstico de factura",
    title: "¿Por qué ha subido mi factura de la luz?",
    seoTitle: "Por qué ha subido tu factura de la luz",
    description:
      "Compara consumo, precio, periodo, potencia, lecturas y servicios para localizar por qué ha subido tu factura eléctrica y saber a quién reclamar.",
    publishedAt: "2026-07-29",
    updatedAt: "2026-07-29",
    intro:
      "Una factura más alta no demuestra por sí sola que el contador esté mal ni que hayas consumido mucho más. El total puede cambiar por los días facturados, el precio del contrato, servicios adicionales o la regularización de una lectura estimada. Para encontrar la causa, compara dos recibos equivalentes y separa cada componente.",
    directAnswer:
      "Empieza por cuatro datos: días facturados, kWh consumidos, coste de la energía y potencia contratada. Si suben los kWh, busca cambios de uso. Si son parecidos, revisa precio, descuentos, servicios, impuestos y regularizaciones. No cambies de tarifa hasta entender qué partida explica la diferencia.",
    quickFacts: [
      {
        label: "Primera comparación",
        value: "kWh al día, no solo el total del recibo",
      },
      {
        label: "Dato clave",
        value: "Lectura real o estimada",
      },
      {
        label: "Coste fijo",
        value: "La potencia se paga aunque consumas poco",
      },
      {
        label: "Si hay un error",
        value: "Factura: comercializadora; contador: distribuidora",
      },
    ],
    sections: [
      {
        title: "1. Compara periodos equivalentes",
        paragraphs: [
          "No compares únicamente el importe final. Una factura de treinta y cinco días puede ser mayor que otra de veintiocho aunque tu hogar se haya comportado igual. Divide los kWh entre los días del periodo para obtener un consumo diario comparable. Haz lo mismo con el importe de energía antes de impuestos si el recibo ofrece ese desglose.",
          "Compara también con el mismo mes del año anterior, porque climatización, horas de luz y temperatura del agua cambian con la estación. Si no tienes esa factura, usa dos periodos cercanos y anota cambios de ocupación, clima o equipamiento.",
        ],
        bullets: [
          "Número de días incluidos en cada recibo.",
          "Consumo total en kWh y consumo medio diario.",
          "Lecturas inicial y final del contador.",
          "Fecha de emisión frente a fechas reales de consumo.",
        ],
        callout:
          "Un total mayor con el mismo consumo diario puede deberse simplemente a que se han facturado más días.",
      },
      {
        title: "2. Separa consumo y precio",
        paragraphs: [
          "Los kWh indican cuánta energía has usado; el precio indica cuánto se cobra por cada unidad según tu contrato. Dos facturas con los mismos kWh pueden tener importes distintos. Busca el nombre de la oferta, la fecha de renovación y si el precio es fijo, por periodos o indexado. La herramienta oficial «Entiende tu factura», accesible desde el QR del recibo, ayuda a identificar estas condiciones.",
          "Comprueba si terminó un descuento o servicio bonificado y si la comercializadora comunicó una actualización. No juzgues una tarifa por un precio destacado: compara el coste anual con tu perfil, servicios, revisiones y permanencia.",
        ],
      },
      {
        title: "3. Revisa potencia, servicios y otros conceptos",
        paragraphs: [
          "La potencia contratada genera una parte fija que no depende de los kWh consumidos. En suministros domésticos puede haber una potencia para punta y otra para valle. Si se ha modificado alguna de ellas, o si la factura abarca más días, esa partida puede variar aunque el uso de electrodomésticos sea idéntico.",
          "Busca después mantenimiento, asistencia, seguros u otros productos, que deben aparecer separados. También pueden variar el alquiler del contador y los tributos. Compara cada línea con el recibo anterior y marca las que cambian.",
        ],
        bullets: [
          "Potencia punta y potencia valle.",
          "Servicios adicionales y descuentos asociados.",
          "Alquiler del contador.",
          "Impuestos y otros conceptos identificados en la factura.",
        ],
      },
      {
        title: "4. Comprueba si la lectura es real o estimada",
        paragraphs: [
          "Una lectura estimada puede alejarse del consumo real. Cuando llega una lectura válida, la distribuidora y la comercializadora regularizan la diferencia, lo que puede producir un recibo inusualmente alto o bajo. Verifica en la factura el tipo de lectura y contrasta los números con la pantalla del contador solo si puedes hacerlo de forma segura y siguiendo las indicaciones de tu distribuidora.",
          "Si la lectura parece incompatible con el contador, guarda una fotografía fechada sin manipularlo. Precio, contrato y factura corresponden normalmente a la comercializadora; lectura, medida y contador, a la distribuidora. Ambas deben figurar en el recibo.",
        ],
      },
      {
        title: "5. Busca cambios de consumo que pasan desapercibidos",
        paragraphs: [
          "Si el precio y los días son comparables pero aumentan los kWh, revisa primero los equipos de mucha potencia o muchas horas de uso. Un calefactor de resistencia, aire acondicionado, termo eléctrico, bomba de piscina o deshumidificador puede sumar más que decenas de cargadores. También influyen un frigorífico con mala ventilación, una puerta que no cierra bien o una consigna de climatización más exigente.",
          "Consulta la curva horaria de la distribuidora. Un consumo estable de madrugada apunta a cargas continuas; picos concretos pueden relacionarse con cocina, climatización o agua caliente. La curva orienta, pero no identifica por sí sola el aparato.",
        ],
        bullets: [
          "Anota aparatos nuevos, averías y cambios de horario.",
          "Compara días laborables con fines de semana.",
          "Mide en el enchufe solo equipos compatibles con el medidor.",
          "No intervengas en el contador ni en el cuadro si no estás cualificado.",
        ],
      },
      {
        title: "6. Si tienes placas solares, revisa también los excedentes",
        paragraphs: [
          "En autoconsumo, una factura puede aumentar aunque el consumo total de la vivienda no lo haga si has autoconsumido menos energía solar, has vertido menos excedentes o la compensación todavía no se ha aplicado correctamente. Compara energía tomada de la red, excedentes registrados y precio o condición de compensación, no solo la producción que muestra el inversor.",
          "La compensación simplificada no elimina necesariamente potencia, alquiler, impuestos u otros conceptos. Una batería virtual es un producto comercial distinto. Si falta la compensación, confirma que la instalación está activada y que la modalidad figura en el contrato.",
        ],
      },
      {
        title: "7. Usa una comprobación ordenada antes de reclamar",
        paragraphs: [
          "Descarga la factura actual y una comparable. Marca primero días y kWh; después precio de energía, potencia y extras; por último lectura y autoconsumo. Esta secuencia evita discutir sobre el total sin saber qué componente ha cambiado. Guarda capturas del contrato, comunicaciones de renovación y cualquier lectura que respalde tu revisión.",
          "Formula una pregunta concreta sobre precio, lectura, descuento o activación y solicita justificante de la gestión. No envíes la factura completa a terceros desconocidos: contiene CUPS, dirección y datos personales.",
        ],
      },
      {
        title: "8. A quién reclamar y qué documentación conservar",
        paragraphs: [
          "Dirige a la comercializadora las cuestiones de contrato, tarifa, servicios y facturación. Dirige a la distribuidora las incidencias de contador, lecturas, calidad o interrupciones. Si una empresa considera que corresponde a la otra, pide que identifique el motivo y el canal correcto. La CNMC publica orientación y listados, pero no resuelve reclamaciones individuales.",
          "Conserva facturas, contrato, lecturas y número de reclamación. Si la respuesta no es satisfactoria, consulta las vías de resolución alternativa y el organismo de consumo competente. Describe hechos comprobables sin atribuir una causa técnica no verificada.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puede subir la factura aunque haya consumido los mismos kWh?",
        answer:
          "Sí. Puede cambiar el número de días, el precio contractual, la potencia, un descuento, un servicio adicional, los impuestos o una regularización. Compara cada partida y el coste medio, no solo el total.",
      },
      {
        question: "¿Una factura alta significa que el contador está averiado?",
        answer:
          "No. Primero contrasta lectura, periodo, curva de consumo y condiciones del contrato. Si la lectura no coincide o el patrón es imposible, contacta con la distribuidora y conserva evidencias sin manipular el equipo.",
      },
      {
        question: "¿Debo cambiar inmediatamente de compañía?",
        answer:
          "No antes de localizar la causa y revisar permanencia, servicios y fecha de renovación. El comparador oficial de la CNMC permite valorar ofertas con un perfil de consumo real.",
      },
      {
        question: "¿Por qué no aparece la compensación de mis placas?",
        answer:
          "Puede faltar la activación administrativa, el contrato de compensación o la recepción correcta de medidas. Revisa los datos del contrato y pregunta a comercializadora e instalador con fechas y documentación.",
      },
    ],
    sources: [
      {
        title: "CNMC — Entiende tu factura",
        url: "https://www.cnmc.es/prensa/entiende-tu-factura-20231002",
      },
      {
        title: "CNMC — Comercialización y suministro eléctrico",
        url: "https://www.cnmc.es/node/406175",
      },
      {
        title: "BOE — Modelo de factura para comercializadores de referencia",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-7120",
      },
    ],
    related: [
      {
        href: "/guias/como-entender-factura-luz",
        title: "Cómo entender cada apartado de la factura",
      },
      {
        href: "/guias/potencia-contratada",
        title: "Cómo elegir la potencia contratada",
      },
      {
        href: "/calculadora",
        title: "Calcular el coste de un consumo",
      },
    ],
  },
  {
    slug: "potencia-contratada",
    indexable: true,
    eyebrow: "Coste fijo y simultaneidad",
    title: "Qué potencia eléctrica contratar en casa",
    seoTitle: "Qué potencia contratar: guía para punta y valle",
    description:
      "Aprende a revisar tu potencia máxima demandada, estimar aparatos simultáneos y elegir potencias punta y valle sin promesas de ahorro ni cortes evitables.",
    publishedAt: "2026-07-29",
    updatedAt: "2026-07-29",
    intro:
      "La potencia contratada limita cuánta electricidad puedes demandar a la vez y forma parte del coste fijo. No equivale al consumo mensual: los kW describen capacidad instantánea y los kWh, energía acumulada. Para elegirla, observa usos simultáneos y máximos registrados, no una tabla genérica.",
    directAnswer:
      "Consulta en la factura o en el área de tu distribuidora la máxima potencia demandada durante el último año en punta y valle. Compárala con tus potencias contratadas y con los aparatos que realmente necesitas usar al mismo tiempo. Reduce solo si existe margen repetido, y conserva una reserva razonable para arranques, estacionalidad y cambios próximos.",
    quickFacts: [
      {
        label: "Potencia",
        value: "kW disponibles al mismo tiempo",
      },
      {
        label: "Consumo",
        value: "kWh acumulados durante un periodo",
      },
      {
        label: "Tarifa doméstica",
        value: "Puede tener potencia punta y valle distintas",
      },
      {
        label: "Mejor evidencia",
        value: "Máximos demandados de varios meses",
      },
    ],
    sections: [
      {
        title: "Potencia y consumo no son lo mismo",
        paragraphs: [
          "Un horno de alta potencia usado pocos minutos puede aportar menos kWh al mes que un equipo pequeño encendido todo el día. Sin embargo, el horno influye más en la potencia necesaria cuando coincide con vitrocerámica, termo o climatización. Por eso bajar el consumo no siempre permite bajar la potencia y, al revés, reducir potencia no reduce los kWh.",
          "La factura incluye términos relacionados con la potencia contratada para cada periodo. Esa parte se cobra durante los días del suministro aunque la vivienda esté vacía. Ajustarla puede reducir el coste fijo, pero una reducción excesiva puede provocar interrupciones del control de potencia cuando coinciden demasiadas cargas.",
        ],
        callout:
          "Los kW responden a «cuántas cosas a la vez»; los kWh, a «cuánto y durante cuánto tiempo».",
      },
      {
        title: "Localiza tus dos potencias y tus máximos",
        paragraphs: [
          "Busca en los datos del contrato las potencias de los periodos punta y valle. La regulación permite contratar valores distintos. La factura también debe ofrecer información sobre máximos demandados, y el área de cliente de la distribuidora puede mostrar curvas y registros con más detalle. Datadis facilita acceso autorizado a datos aportados por distribuidoras participantes.",
          "No tomes un único pico como referencia absoluta. Revisa varios meses e incluye invierno y verano si tienes climatización eléctrica. Un máximo aislado puede ser excepcional; una demanda cercana a la contratada cada mes indica menos margen.",
        ],
        bullets: [
          "Anota potencia contratada en punta y valle.",
          "Recoge máximos demandados de los últimos doce meses disponibles.",
          "Identifica el mes y la hora de los picos.",
          "Relaciona esos picos con hábitos o equipos estacionales.",
        ],
      },
      {
        title: "Calcula la simultaneidad real",
        paragraphs: [
          "Sumar todas las potencias de la vivienda suele sobredimensionar el resultado, porque rara vez funcionan todos los aparatos a máxima carga al mismo tiempo. En cambio, ignorar coincidencias habituales también falla. Construye escenas reales: preparar la cena, ducharse con termo, teletrabajar en verano o cargar un vehículo por la noche.",
          "Para cada escena, suma la potencia eléctrica de entrada de los equipos que pueden coincidir. No uses potencia térmica, frigorías, BTU ni la capacidad de una fuente de alimentación como si fueran consumo constante. Compresores, motores y resistencias regulan o ciclan; utiliza la placa, manual o una medición adecuada como orientación y compárala con el máximo real.",
        ],
        bullets: [
          "Cocina: placa, horno, lavavajillas y pequeños aparatos.",
          "Confort: climatización, calefactor o bomba de calor.",
          "Agua caliente: termo y horarios de recuperación.",
          "Movilidad: cargador y potencia configurada.",
        ],
      },
      {
        title: "Aprovecha punta y valle sin trasladar riesgos",
        paragraphs: [
          "Dos potencias permiten adaptar capacidad a horarios distintos. Una vivienda que concentra termo, lavadora o carga del vehículo en valle podría necesitar más capacidad en ese periodo y menos durante el resto. Pero la decisión depende del horario real de los equipos y de si se pueden programar de forma segura.",
          "No desplaces un aparato a la noche solo por la potencia si el fabricante desaconseja el funcionamiento sin supervisión o existe riesgo asociado. La eficiencia y la seguridad tienen prioridad. Tampoco asumas que valle significa siempre energía más barata: la potencia y el precio de la energía son componentes diferentes, y el contrato determina cómo se cobra cada kWh.",
        ],
      },
      {
        title: "Deja margen para arranques y cambios de uso",
        paragraphs: [
          "La máxima demandada es una base práctica, pero no una recomendación automática. Algunos equipos tienen picos de arranque, y los patrones futuros pueden cambiar. Antes de reducir, piensa si instalarás aire acondicionado, inducción, termo, secadora, aerotermia o un punto de recarga. También puede variar el número de ocupantes o el tiempo en casa.",
          "No existe un margen universal: depende de la estabilidad, la posibilidad de escalonar tareas y la tolerancia a interrupciones. Con equipos médicos, ascensores o necesidades especiales, solicita asesoramiento cualificado.",
        ],
      },
      {
        title: "Estima el ahorro sin prometer una cifra",
        paragraphs: [
          "Para estimar el efecto de una reducción, usa los precios de potencia que figuran en tu contrato o factura, los kW que retirarías y los días del año. Calcula por separado punta y valle, y añade los impuestos aplicables que la factura muestre. No uses un precio encontrado en un artículo como si fuera universal o permanente.",
          "Compara ese ahorro anual estimado con el coste administrativo del cambio y con el posible coste de recuperar potencia más adelante. Aumentar potencia puede requerir derechos, verificación o documentación de la instalación según el caso. Una reducción pequeña puede ser razonable si es estable; cambiar varias veces por una diferencia marginal puede no compensar.",
        ],
        callout:
          "Introduce en la calculadora los importes de tu propia factura: así el resultado es un escenario, no una promesa.",
      },
      {
        title: "Cómo solicitar una modificación",
        paragraphs: [
          "La modificación se solicita a la comercializadora, que tramita el cambio con la distribuidora. Confirma qué potencia quieres en cada periodo, qué coste tendrá la gestión, qué documentación se exige y cuándo será efectiva. Guarda la solicitud y comprueba el resultado en la siguiente factura.",
          "Antes de aceptar una recomendación telefónica, pide las condiciones por escrito. El cambio de potencia no obliga por sí mismo a contratar mantenimiento, seguros ni una nueva tarifa. Si también cambias de oferta, separa ambas decisiones para poder evaluar el coste de cada una y revisa cualquier permanencia.",
        ],
      },
      {
        title: "Método prudente en cinco pasos",
        paragraphs: [
          "Primero recopila máximos de un año. Segundo, identifica las escenas de mayor simultaneidad. Tercero, comprueba futuros aparatos y estacionalidad. Cuarto, simula el coste con datos de tu contrato. Quinto, elige valores con margen y solicita confirmación escrita. Si los datos son irregulares, observa más tiempo antes de reducir.",
          "Después del cambio, vigila máximos y posibles interrupciones durante varias semanas. Si el control actúa, no aumentes a ciegas: identifica qué combinación lo provocó y decide si puedes escalonar usos o necesitas recuperar capacidad. La potencia correcta es la que cubre necesidades reales con un coste fijo proporcionado.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo tener una potencia distinta en punta y en valle?",
        answer:
          "Sí, en la tarifa doméstica 2.0TD se pueden contratar dos potencias. Su conveniencia depende de cuándo coinciden tus equipos, no solo de cuándo consumes más kWh.",
      },
      {
        question: "¿La máxima demandada indica exactamente qué debo contratar?",
        answer:
          "No. Es la mejor evidencia inicial, pero conviene revisar varios meses, picos de arranque, estacionalidad y necesidades futuras antes de elegir.",
      },
      {
        question: "¿Bajar la potencia reduce el consumo?",
        answer:
          "No reduce los kWh de los aparatos. Reduce capacidad simultánea y puede reducir una parte fija de la factura. El consumo se reduce cambiando horas, hábitos, equipos o demanda térmica.",
      },
      {
        question: "¿Qué ocurre si contrato demasiado poco?",
        answer:
          "En un suministro doméstico interrumpible, el control de potencia puede cortar temporalmente cuando la demanda supera el límite. Los casos no interrumpibles y potencias superiores tienen reglas diferentes.",
      },
    ],
    sources: [
      {
        title: "CNMC — La potencia contratada",
        url: "https://www.cnmc.es/sites/default/files/editor_contenidos/Energia/Consumidores/3.3.%20La%20potencia%20contratada.pdf",
      },
      {
        title: "CNMC — Comercialización y suministro eléctrico",
        url: "https://www.cnmc.es/node/406175",
      },
      {
        title: "Red Eléctrica — PVPC y periodos horarios",
        url: "https://www.ree.es/es/operacion/sistema-electrico/pvpc",
      },
    ],
    related: [
      {
        href: "/calculadora",
        title: "Calculadora de consumo eléctrico",
      },
      {
        href: "/guias/por-que-ha-subido-factura-luz",
        title: "Diagnosticar una factura más alta",
      },
      {
        href: "/consumo/electrodomesticos-que-mas-consumen",
        title: "Electrodomésticos que más consumen",
      },
    ],
  },
  {
    slug: "etiqueta-energetica-a-euros",
    indexable: true,
    eyebrow: "Compra informada",
    title: "Cómo convertir la etiqueta energética en euros",
    seoTitle: "Etiqueta energética: calcula el coste en euros",
    description:
      "Interpreta kWh al año o por 100 ciclos, usa el QR de EPREL y compara el coste de dos electrodomésticos con tus hábitos y precio de electricidad.",
    publishedAt: "2026-07-29",
    updatedAt: "2026-07-29",
    intro:
      "La letra de eficiencia es útil, pero no cuenta toda la historia. Dos electrodomésticos de la misma clase pueden tener distinto tamaño, capacidad y consumo declarado. Para estimar lo que pagarás necesitas localizar la unidad correcta de la etiqueta, adaptarla a tu uso y multiplicarla por el precio de energía de tu propio contrato. El resultado será una estimación comparable, no una garantía de consumo.",
    directAnswer:
      "Si la etiqueta muestra kWh al año, multiplícalos por tu precio efectivo por kWh. Si muestra kWh por 100 ciclos, divide entre 100, multiplica por los ciclos que haces al año y después por tu precio. Compara modelos de capacidad y función similares, y consulta el QR de EPREL para confirmar la ficha oficial.",
    quickFacts: [
      {
        label: "Frío",
        value: "Suele declararse en kWh al año",
      },
      {
        label: "Lavado",
        value: "Suele declararse en kWh por 100 ciclos",
      },
      {
        label: "QR",
        value: "Abre la ficha del modelo en EPREL",
      },
      {
        label: "Comparación justa",
        value: "Misma función, capacidad y programa",
      },
    ],
    sections: [
      {
        title: "Qué significa la escala de A a G",
        paragraphs: [
          "La etiqueta europea sitúa el producto en una clase de eficiencia dentro de su categoría. A representa mayor eficiencia y G menor, pero la letra no es una medida directa de euros. La clasificación se calcula con reglas y ensayos normalizados que dependen del tipo de producto. No compares la A de una lavadora con la A de un frigorífico.",
          "La escala se reajustó para varias familias y desaparecieron los antiguos signos «+». Por eso una etiqueta antigua A+++ y una nueva A no se pueden traducir letra por letra. Usa siempre el consumo numérico y confirma que ambos modelos pertenecen al mismo sistema de etiquetado.",
        ],
        callout:
          "La letra sirve para orientarse; los kWh permiten calcular y comparar.",
      },
      {
        title: "Identifica la unidad antes de calcular",
        paragraphs: [
          "Frigoríficos y congeladores suelen mostrar energía anual. Lavadoras y lavavajillas expresan el consumo ponderado por cien ciclos del programa de referencia. Una lavasecadora puede mostrar datos diferentes para lavado y para el ciclo completo. Televisores y pantallas emplean métricas asociadas a horas de uso y modos concretos.",
          "No conviertas «kWh por 100 ciclos» en consumo mensual dividiendo entre doce. Primero debes relacionarlo con tu número real de ciclos. Tampoco interpretes kW como kWh: la potencia máxima describe ritmo de uso de energía, mientras la etiqueta resume energía bajo un ensayo definido.",
        ],
        bullets: [
          "kWh/año: energía estimada para un año de referencia.",
          "kWh/100 ciclos: energía de cien ciclos normalizados.",
          "Litros/ciclo: agua, no electricidad.",
          "dB: ruido, no consumo energético.",
        ],
      },
      {
        title: "Fórmula para aparatos con consumo anual",
        paragraphs: [
          "Para un frigorífico, congelador u otro aparato con kWh/año, la fórmula base es consumo anual declarado multiplicado por el precio por kWh. Usa el precio de energía que aparece en tu contrato o calcula un coste efectivo coherente con tu tarifa. Si tienes varios precios horarios, una única cifra será necesariamente una simplificación.",
          "El ensayo permite comparar modelos, pero tu cocina puede ser más cálida, puedes abrir más la puerta o seleccionar otra temperatura. Presenta el resultado como escenario. Para obtener una referencia mensual divide el coste anual entre doce, sabiendo que el consumo real puede variar por estación y uso.",
        ],
        callout:
          "Coste anual estimado = kWh/año de la etiqueta × precio introducido por el usuario.",
      },
      {
        title: "Fórmula para lavadoras, lavavajillas y secadoras",
        paragraphs: [
          "Divide los kWh por cien ciclos entre cien para obtener la energía declarada por ciclo. Multiplica por los ciclos que realizas cada semana o mes y transforma ese hábito en una cifra anual. Finalmente multiplica por el precio por kWh. Mantén separado el consumo de agua si quieres comparar el coste total de uso.",
          "El resultado corresponde al programa de referencia de la etiqueta. Un programa rápido, intensivo, con mayor temperatura o una carga diferente puede comportarse de otra forma. El programa eco suele durar más porque reduce la potencia térmica y optimiza agua y energía; una mayor duración no implica automáticamente más consumo.",
        ],
        callout:
          "Coste anual estimado = (kWh/100 ciclos ÷ 100) × ciclos anuales × precio introducido.",
      },
      {
        title: "Cómo comparar dos modelos de forma justa",
        paragraphs: [
          "Compara capacidad semejante: un frigorífico mucho mayor puede consumir más kWh y aun así ser eficiente para su volumen. En lavado, revisa carga nominal, duración del programa, consumo de agua, centrifugado y ruido. Comprar capacidad que nunca usarás puede anular parte de la ventaja de una letra mejor.",
          "Calcula la diferencia anual de energía entre los modelos y multiplícala por tu precio. Después estima cuántos años usarías el aparato y valora precio de compra, reparabilidad, garantía y adecuación. No sumes un ahorro idéntico durante toda la vida útil sin reconocer que el precio de la energía y el uso pueden cambiar.",
        ],
        bullets: [
          "Misma familia y versión de etiqueta.",
          "Capacidad o tamaño comparable.",
          "Programa o condición de ensayo equivalente.",
          "Coste de compra, uso, agua y mantenimiento.",
        ],
      },
      {
        title: "Usa el QR y la base EPREL",
        paragraphs: [
          "Las etiquetas nuevas incluyen un código QR que abre la ficha del modelo en el Registro Europeo de Productos para el Etiquetado Energético, EPREL. Allí puedes comprobar identificador, clase, consumos y otros parámetros presentados por el proveedor conforme a las reglas aplicables. La referencia debe coincidir exactamente con el aparato anunciado.",
          "El QR es especialmente útil en compras por internet y cuando existen variantes con nombres parecidos. Si una tienda muestra una imagen genérica, solicita la etiqueta del modelo exacto. No compartas códigos QR de facturas eléctricas como si fueran etiquetas: contienen otra clase de información y pueden incorporar datos del contrato.",
        ],
      },
      {
        title: "Por qué tu consumo real puede diferir",
        paragraphs: [
          "Los ensayos normalizados crean una base común, no reproducen cada hogar. Temperatura ambiente, carga, programa, mantenimiento, ventilación, aperturas y antigüedad influyen. Un frigorífico junto al horno o sin espacio trasero puede trabajar más; una lavadora con programas calientes puede apartarse del valor eco.",
          "Para verificar un aparato enchufable se puede usar un medidor adecuado a su potencia y categoría durante un periodo representativo. No midas equipos cableados, de alta potencia o instalaciones fijas sin personal cualificado. Una medición de pocas horas tampoco debe extrapolarse a todo el año si el aparato cicla o cambia con la estación.",
        ],
      },
      {
        title: "Decide por coste de uso, no por eslóganes",
        paragraphs: [
          "Una clase eficiente puede ser una buena señal, pero el mejor aparato es el que cubre la necesidad sin sobredimensionarse. Un modelo grande, conectado y lleno de funciones puede gastar más energía total que uno sencillo de capacidad adecuada aunque su letra sea mejor. La etiqueta permite hacer visible ese matiz.",
          "Guarda una captura de la etiqueta y los supuestos de tu cálculo: ciclos, años, precio y capacidad. Así podrás actualizar el escenario si cambia tu uso. VatioClaro no necesita elegir una marca; su valor está en convertir datos verificables en una comparación transparente.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Una lavadora A siempre consume menos que una B?",
        answer:
          "Dentro de condiciones comparables suele ser más eficiente, pero revisa capacidad y kWh por 100 ciclos. Un aparato mayor puede consumir más energía total aunque aproveche mejor cada kilogramo.",
      },
      {
        question: "¿Qué precio por kWh debo introducir?",
        answer:
          "Usa un precio de energía obtenido de tu contrato o facturas, de forma coherente con lo que quieras comparar. No copies una cifra genérica como si fuera válida para todos los hogares.",
      },
      {
        question: "¿El dato incluye el consumo en espera?",
        answer:
          "Depende de la familia de producto y de su reglamento. Consulta la ficha EPREL y la documentación del modelo para conocer los modos incluidos en el ensayo.",
      },
      {
        question: "¿Puedo comparar una etiqueta antigua A+++ con una nueva A?",
        answer:
          "No mediante la letra. Compara consumos numéricos, capacidad y condiciones de ensayo, porque las escalas y métodos pueden ser distintos.",
      },
    ],
    sources: [
      {
        title: "Comisión Europea — Productos energéticamente eficientes",
        url: "https://energy-efficient-products.ec.europa.eu/index_en",
      },
      {
        title: "Comisión Europea — Etiqueta de lavadoras",
        url: "https://energy-efficient-products.ec.europa.eu/product-list/washing-machines_en",
      },
      {
        title: "MITECO — Etiquetado energético",
        url: "https://www.miteco.gob.es/es/energia/eficiencia/etiquetado-y-vigilancia/etiquetado-energetico.html",
      },
    ],
    related: [
      {
        href: "/calculadora/etiqueta-energetica",
        title: "Pasar los kWh de tu etiqueta a euros",
      },
      {
        href: "/calculadora/amortizacion",
        title: "Calcular en cuántos años se amortiza un aparato eficiente",
      },
      {
        href: "/consumo",
        title: "Consumo de electrodomésticos",
      },
      {
        href: "/guias/como-calcular-consumo-electrico",
        title: "Cómo calcular el consumo eléctrico",
      },
      {
        href: "/calculadora",
        title: "Calculadora de coste eléctrico",
      },
    ],
  },
  {
    slug: "como-entender-factura-luz",
    indexable: true,
    eyebrow: "Factura paso a paso",
    title: "Cómo entender la factura de la luz",
    seoTitle: "Cómo entender la factura de la luz en 2026",
    description:
      "Guía para localizar contrato, potencia, energía, lecturas, impuestos, servicios y autoconsumo en una factura eléctrica sin confundir conceptos.",
    publishedAt: "2026-07-29",
    updatedAt: "2026-07-29",
    intro:
      "Las facturas cambian de diseño según la comercializadora, pero contienen bloques comparables. Saber dónde está cada dato permite comprobar el recibo, estimar cambios y usar las herramientas oficiales sin entregar información sensible a intermediarios. Esta guía explica el recorrido de lectura; no sustituye las condiciones particulares de tu contrato.",
    directAnswer:
      "Lee la factura en este orden: periodo y días, datos del contrato, potencia, energía consumida, lecturas, servicios, tributos y total. Después abre el QR oficial de la CNMC para contrastar tipo de contrato y ofertas. Si tienes autoconsumo, revisa por separado energía de red y compensación de excedentes.",
    quickFacts: [
      {
        label: "CUPS",
        value: "Identifica el punto de suministro",
      },
      {
        label: "Comercializadora",
        value: "Contrata y factura la energía",
      },
      {
        label: "Distribuidora",
        value: "Red, contador y lecturas",
      },
      {
        label: "QR de la CNMC",
        value: "Ayuda a entender y comparar el contrato",
      },
    ],
    sections: [
      {
        title: "Empieza por el periodo de facturación",
        paragraphs: [
          "Localiza las fechas inicial y final y cuenta los días. La fecha de emisión no es el inicio del consumo. Este dato permite comparar recibos y entender por qué una factura puede ser mayor aunque el consumo diario sea parecido. Anota también si el cobro es mensual o responde a una regularización.",
          "Divide los kWh entre los días para obtener una primera referencia. La estacionalidad importa: no concluyas que existe un problema porque julio supera a mayo si has usado refrigeración, ni porque enero supera a octubre con calefacción eléctrica. Compara preferentemente con periodos equivalentes.",
        ],
      },
      {
        title: "Identifica contrato, CUPS y empresas",
        paragraphs: [
          "El CUPS identifica de forma estable el punto de suministro, no a la persona titular. Trátalo como dato sensible y no publiques una factura completa. En el bloque del contrato encontrarás titular, dirección, tarifa o peaje de acceso, potencias, número de contador, comercializadora y, habitualmente, distribuidora.",
          "La comercializadora vende y factura la energía y gestiona cambios contractuales. La distribuidora mantiene la red de la zona, recoge medidas y atiende determinadas incidencias técnicas. No puedes elegir distribuidora por oferta comercial; sí puedes elegir comercializadora dentro de las opciones disponibles y requisitos aplicables.",
        ],
        callout:
          "Factura o tarifa: comercializadora. Lectura, contador o avería de red: distribuidora.",
      },
      {
        title: "Comprende el término de potencia",
        paragraphs: [
          "La potencia contratada se expresa en kW y representa capacidad simultánea. En 2.0TD pueden figurar valores para punta y valle. La factura calcula esta parte según potencia, precio contractual o regulado y días. Se paga aunque el consumo de energía sea pequeño.",
          "Busca también la potencia máxima demandada del último año o accede al área de la distribuidora. Si está repetidamente muy por debajo de lo contratado, puede existir margen, pero no reduzcas basándote en una sola cifra. Considera picos, estacionalidad, aparatos futuros y el coste de recuperar potencia.",
        ],
      },
      {
        title: "Comprende el término de energía",
        paragraphs: [
          "La energía se expresa en kWh. El recibo puede separar consumo por periodos o mostrar precios distintos según la oferta. Multiplicar kWh por precio ayuda a verificar la parte principal, pero el cálculo completo puede incluir componentes y ajustes definidos por el contrato o la regulación.",
          "Si tienes PVPC, el coste de energía refleja precios horarios según la metodología vigente. Si estás en mercado libre, puede existir precio fijo, por periodos o indexado. Las franjas regulatorias no significan que todos los contratos libres cobren el mismo precio en cada hora; lee tus condiciones.",
        ],
        bullets: [
          "kW: capacidad instantánea contratada.",
          "kWh: energía acumulada y facturada.",
          "Precio fijo: revisa duración y actualización.",
          "Precio indexado: revisa índice, margen y otros componentes.",
        ],
      },
      {
        title: "Revisa lecturas y gráfica de consumo",
        paragraphs: [
          "La factura identifica lecturas inicial y final y si son reales o estimadas. Una estimación puede corregirse cuando llega un dato válido. Comprueba que la diferencia de lecturas y los kWh facturados sean coherentes con la información ofrecida, teniendo en cuenta periodos y posibles coeficientes.",
          "La gráfica histórica ayuda a detectar cambios, pero compara unidades y periodos. Para más detalle, consulta la curva horaria de la distribuidora. No confíes en aplicaciones que piden credenciales bancarias o una factura completa sin explicar finalidad, responsable y protección de datos.",
        ],
      },
      {
        title: "Localiza servicios, alquiler e impuestos",
        paragraphs: [
          "Además de potencia y energía pueden aparecer alquiler del contador, financiación regulada, servicios de mantenimiento, asistencia, seguros y tributos. Los productos adicionales deben distinguirse de la electricidad. Comprueba si los contrataste, su duración, precio, renovación y procedimiento de baja.",
          "Los impuestos pueden cambiar por norma y fecha, así que evita aprender un porcentaje de memoria a partir de un artículo antiguo. La propia factura debe indicar base, tipo e importe aplicados. Para comparar ofertas, separa servicios voluntarios y usa el coste anual completo, no solo un reclamo por kWh.",
        ],
      },
      {
        title: "Lee el QR oficial de la CNMC",
        paragraphs: [
          "Las facturas de consumidores de baja tensión dentro del ámbito establecido incorporan un QR o enlace que puede cargar datos en las herramientas de la CNMC. «Entiende tu factura» explica comercializadora, contrato, renovación, posibles penalizaciones, potencia demandada y consumo. El comparador permite contrastar ofertas con el perfil incluido.",
          "Verifica que el enlace conduce al dominio oficial antes de continuar. El QR facilita la comparación, pero no contrata por ti ni convierte automáticamente una oferta en la mejor. Revisa periodicidad de actualización, servicios, permanencia y consentimiento antes de firmar cualquier cambio.",
        ],
      },
      {
        title: "Si tienes autoconsumo, añade tres comprobaciones",
        paragraphs: [
          "Distingue energía generada, autoconsumida instantáneamente, tomada de la red y excedentaria. La factura comercial no muestra necesariamente toda la producción del inversor; refleja las medidas relevantes para facturar. Compara datos del inversor con distribuidora atendiendo a intervalos, pérdidas y definiciones.",
          "En compensación simplificada debe aparecer la valoración de excedentes cuando proceda. Ese descuento está limitado por las reglas del mecanismo y no suele eliminar potencia, alquiler, servicios ni todos los impuestos. Una batería virtual pertenece al contrato privado de la comercializadora y no debe confundirse con la compensación regulada.",
        ],
      },
      {
        title: "Termina con una lista de decisiones",
        paragraphs: [
          "Después de leer el recibo debes poder responder: cuántos días cubre, cuántos kWh usaste, qué potencia tienes, qué contrato pagas, qué extras existen y si la lectura es real. Si falta una respuesta, usa el QR oficial o pregunta a la empresa responsable citando el concepto exacto.",
          "No cambies potencia, tarifa y servicios a la vez si quieres medir el efecto de cada decisión. Guarda factura y condiciones anteriores, calcula escenarios con datos propios y revisa el primer recibo tras cualquier modificación. Una lectura ordenada convierte una factura compleja en un conjunto de variables comprobables.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Cómo sé si tengo PVPC?",
        answer:
          "Debe constar en los datos del contrato y la comercializadora será una comercializadora de referencia. El QR oficial de la factura también ayuda a identificar la modalidad.",
      },
      {
        question: "¿Por qué aparecen comercializadora y distribuidora?",
        answer:
          "La comercializadora gestiona contrato y factura; la distribuidora opera la red de tu zona y gestiona medida y determinadas incidencias técnicas.",
      },
      {
        question: "¿El horario valle garantiza que mi kWh sea más barato?",
        answer:
          "No en todos los contratos. Los periodos afectan a componentes regulados, pero el precio de energía depende de si tienes PVPC, precio fijo, por periodos o indexado.",
      },
      {
        question: "¿Puedo compartir mi factura para pedir ayuda?",
        answer:
          "Comparte solo lo imprescindible y oculta nombre, dirección, CUPS, cuenta bancaria, códigos y referencias de contrato. Prioriza canales oficiales y responsables identificados.",
      },
    ],
    sources: [
      {
        title: "CNMC — Entiende tu factura",
        url: "https://www.cnmc.es/prensa/entiende-tu-factura-20231002",
      },
      {
        title: "CNMC — Guía informativa para consumidores de electricidad",
        url: "https://www.cnmc.es/file/306014/download",
      },
      {
        title: "BOE — Contenido y modelo de factura eléctrica",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-7120",
      },
      {
        title: "Red Eléctrica — Precio voluntario para el pequeño consumidor",
        url: "https://www.ree.es/es/operacion/sistema-electrico/pvpc",
      },
    ],
    related: [
      {
        href: "/guias/compensacion-excedentes-solares",
        title: "Cómo aparece la compensación de excedentes solares",
      },
      {
        href: "/guias/horarios-luz-punta-llano-valle",
        title: "Consultar los horarios punta, llano y valle",
      },
      {
        href: "/guias/por-que-ha-subido-factura-luz",
        title: "Por qué puede subir una factura",
      },
      {
        href: "/guias/potencia-contratada",
        title: "Revisar la potencia contratada",
      },
      {
        href: "/guias/como-calcular-consumo-electrico",
        title: "Calcular kWh y coste",
      },
    ],
  },
  {
    slug: "compensacion-excedentes-solares",
    indexable: true,
    eyebrow: "Autoconsumo sin promesas",
    title: "Cómo funciona la compensación de excedentes solares",
    seoTitle: "Compensación de excedentes solares: cómo funciona",
    description:
      "Entiende qué energía se compensa, cuál es el límite económico, cómo cambia entre PVPC y mercado libre y por qué no garantiza una factura cero.",
    publishedAt: "2026-07-29",
    updatedAt: "2026-07-29",
    intro:
      "Cuando una instalación fotovoltaica produce más electricidad de la que la vivienda usa en ese instante, la energía sobrante puede verterse a la red. En determinadas modalidades, la comercializadora valora esos excedentes y descuenta su importe en la factura. No es un balance físico anual ni una promesa de cobrar por toda la producción.",
    directAnswer:
      "La compensación simplificada realiza un saldo económico dentro de cada periodo de facturación: se valora la energía comprada a la red y se resta el valor de los excedentes registrados. El descuento no puede superar el valor económico de la energía consumida de la red en ese periodo. Potencia, alquiler, servicios e impuestos pueden seguir apareciendo.",
    quickFacts: [
      {
        label: "Balance",
        value: "Económico y por periodo de facturación",
      },
      {
        label: "Límite",
        value: "No supera el valor de la energía tomada de la red",
      },
      {
        label: "PVPC",
        value: "Valoración definida por la metodología regulada",
      },
      {
        label: "Mercado libre",
        value: "Precio y condiciones pactados",
      },
    ],
    sections: [
      {
        title: "Autoconsumo, excedente y consumo de red",
        paragraphs: [
          "La producción solar puede seguir tres caminos: consumirse en la vivienda en el mismo momento, almacenarse si existe batería o convertirse en excedente. Cuando la generación no cubre la demanda, la vivienda importa electricidad de la red. Contador e inversor pueden mostrar magnitudes diferentes porque cumplen funciones y usan intervalos distintos.",
          "El kWh autoconsumido evita comprar un kWh de red en esa hora y suele tener un valor económico distinto al kWh excedentario. Por eso dimensionar una instalación solo para generar el máximo anual puede aumentar excedentes sin maximizar el ahorro. El perfil diurno importa tanto como el consumo total.",
        ],
        callout:
          "Producir más no equivale automáticamente a ahorrar más: importa cuándo consumes la energía.",
      },
      {
        title: "Qué es la compensación simplificada",
        paragraphs: [
          "El Real Decreto 244/2019 define un mecanismo para determinadas instalaciones y modalidades de autoconsumo. La comercializadora realiza un saldo económico entre la energía consumida de la red y la energía excedentaria. El periodo de facturación no puede ser superior a un mes para aplicar este límite.",
          "No se guardan kWh para restarlos físicamente en otro mes. Se asigna un valor monetario a cada magnitud según el contrato o la metodología regulada. Tampoco es una venta ordinaria de energía: quien vende excedentes fuera de la compensación asume otra modalidad y obligaciones diferentes.",
        ],
      },
      {
        title: "El límite que impide la «factura negativa»",
        paragraphs: [
          "En el mecanismo simplificado, el valor económico de los excedentes no puede superar el valor económico de la energía consumida de la red durante el mismo periodo. Si has comprado poca energía y has vertido mucha, parte del valor potencial no reducirá más ese término. La norma no obliga a trasladar el sobrante al mes siguiente.",
          "Aunque el término de energía llegue a su límite, permanecen otros conceptos: potencia contratada, alquiler de equipos, servicios y la aplicación tributaria correspondiente. Por eso «factura cero» es una expresión comercial que necesita condiciones adicionales y nunca debe presentarse como consecuencia automática de instalar más paneles.",
        ],
      },
      {
        title: "Diferencia entre PVPC y mercado libre",
        paragraphs: [
          "Con una comercializadora de referencia y PVPC, la energía consumida y la excedentaria se valoran conforme a las metodologías reguladas aplicables. En mercado libre, los precios y condiciones se pactan con la comercializadora. El precio destacado de excedentes no basta para valorar una oferta.",
          "Compara también el precio de la energía que compras, potencia, cuotas, servicios, duración, actualización y destino del saldo. Una compensación alta puede quedar neutralizada por energía de red más cara o una cuota. Usa varias facturas o una estimación anual con tu perfil, no un solo mes solar.",
        ],
        bullets: [
          "Precio de la energía importada.",
          "Precio o fórmula de valoración de excedentes.",
          "Cuotas y servicios asociados.",
          "Duración, revisión y permanencia.",
        ],
      },
      {
        title: "Batería física y batería virtual no son lo mismo",
        paragraphs: [
          "Una batería física almacena electricidad en la vivienda para usarla después, con límites de capacidad, potencia, eficiencia y ciclos. Puede aumentar el autoconsumo, pero requiere inversión y un estudio del perfil. No todos los hogares recuperan ese coste de la misma forma.",
          "La batería virtual es un producto comercial: suele registrar un saldo económico bajo condiciones privadas y aplicarlo a futuras facturas o suministros según la oferta. No almacena electricidad y no forma parte del mecanismo regulado de compensación simplificada. Revisa caducidad, cuotas, límites, impuestos y qué ocurre al cambiar de compañía.",
        ],
      },
      {
        title: "Cómo comprobar la compensación en tu factura",
        paragraphs: [
          "Verifica que los datos del contrato indican autoconsumo y la modalidad correcta. Localiza energía consumida de la red, excedentes y partida de compensación. Contrasta los kWh con el portal de la distribuidora y usa el inversor para entender producción, recordando que no son el mismo punto de medida.",
          "Calcula de forma sencilla: excedentes reconocidos multiplicados por el valor aplicable deben aproximarse a la partida antes de límites y ajustes. Si la compensación queda por debajo de lo esperado, revisa primero el límite del término de energía, las fechas, el precio contratado y si parte del saldo pertenece a una batería virtual.",
        ],
        bullets: [
          "Modalidad de autoconsumo activada.",
          "Periodo exacto de medidas.",
          "kWh importados y excedentarios.",
          "Valor aplicado y límite económico.",
        ],
      },
      {
        title: "Qué hacer si la activación se retrasa",
        paragraphs: [
          "Conserva certificado, contrato de compensación, fecha en que se entregó la documentación y comunicaciones de instalador, distribuidora y comercializadora. Pregunta qué trámite falta y quién debe completarlo. Evita aceptar respuestas genéricas sin referencia o fecha.",
          "La normativa consolidada contempla un término de descuento por retraso de activación en ciertos autoconsumos con excedentes cuando se superan los plazos y la causa no es imputable al consumidor ni a la administración competente. Su aplicación depende de los requisitos del caso; reclama con documentación y solicita que identifiquen la causa registrada.",
        ],
      },
      {
        title: "Cómo aumentar el valor del autoconsumo",
        paragraphs: [
          "Antes de añadir paneles o una batería, intenta desplazar consumos flexibles a horas solares: agua caliente, lavado, lavavajillas, climatización o carga, siempre respetando seguridad y fabricante. Mide el efecto durante varias semanas y evita concentrar aparatos si supera la potencia disponible.",
          "Para estudiar una ampliación, combina producción estimada por ubicación con curva horaria, sombras, orientación, pérdidas, degradación y condiciones económicas prudentes. Presenta varios escenarios y nunca garantices un plazo de amortización. Una instalación bien dimensionada busca equilibrio entre consumo directo, inversión y excedentes.",
        ],
      },
    ],
    faq: [
      {
        question: "¿La comercializadora paga todos mis excedentes?",
        answer:
          "En compensación simplificada aplica un descuento con límite: no puede superar el valor económico de la energía consumida de la red en el mismo periodo. La venta ordinaria es una modalidad distinta.",
      },
      {
        question: "¿Puedo dejar la factura a cero con placas?",
        answer:
          "No debe darse por hecho. Aunque el término de energía se compense, pueden permanecer potencia, alquiler, servicios e impuestos. Los productos privados pueden añadir otras condiciones.",
      },
      {
        question: "¿Los excedentes no usados pasan al mes siguiente?",
        answer:
          "El mecanismo regulado no obliga a acumularlos. Algunas baterías virtuales ofrecen saldos futuros, pero son productos comerciales y deben revisarse por separado.",
      },
      {
        question: "¿Es mejor instalar una batería?",
        answer:
          "Depende del consumo nocturno, excedentes, precios, inversión, eficiencia y vida útil. Se necesita un estudio con datos horarios; no existe una respuesta universal.",
      },
    ],
    sources: [
      {
        title: "BOE — Real Decreto 244/2019 consolidado",
        url: "https://www.boe.es/eli/es/rd/2019/04/05/244/con",
      },
      {
        title: "IDAE — Cinco pasos para convertirse en autoconsumidor",
        url: "https://www.idae.es/publicaciones/guia-practica-para-convertirse-en-autoconsumidor-en-5-pasos",
      },
      {
        title: "MITECO — Preguntas frecuentes sobre autoconsumo",
        url: "https://www.miteco.gob.es/es/energia/energia-electrica/electricidad/autoconsumo-electrico/preguntas-frecuentes-autoconsumo.html",
      },
      {
        title: "BOE — Contenido de la factura y compensación",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-7120",
      },
    ],
    related: [
      {
        href: "/guias/como-entender-factura-luz",
        title: "Cómo leer la compensación en la factura",
      },
      {
        href: "/guias/por-que-ha-subido-factura-luz",
        title: "Diagnosticar cambios en la factura",
      },
      {
        href: "/guias/como-calcular-consumo-electrico",
        title: "Cómo calcular kWh y coste",
      },
    ],
  },
  {
    slug: "induccion-vs-vitroceramica-consumo",
    indexable: true,
    eyebrow: "Comparativa de cocina",
    title: "Inducción vs vitrocerámica: consumo y coste",
    seoTitle: "Inducción vs vitrocerámica: consumo y coste",
    description:
      "Compara inducción y vitrocerámica sin porcentajes mágicos: tiempo de cocción, recipiente, potencia, calor residual y método para calcular tus kWh.",
    publishedAt: "2026-08-02",
    updatedAt: "2026-08-17",
    intro:
      "La pregunta útil no es qué placa tiene más vatios, sino cuánta electricidad necesita cada una para completar la misma receta. Una zona de inducción puede declarar una potencia máxima alta y terminar antes; una vitrocerámica radiante calienta primero el cristal y conserva más calor residual. El resultado cambia con la olla, el diámetro, el nivel elegido y el tiempo efectivo.",
    directAnswer:
      "Para comparar consumo, cocina la misma cantidad con recipientes adecuados y registra los kWh de cada sesión, o multiplica la potencia media medida por el tiempo. La Comisión Europea recomienda considerar la inducción al elegir placa, pero no existe una etiqueta energética europea específica para comparar placas. No uses solo la potencia máxima ni un porcentaje genérico como resultado de tu casa.",
    quickFacts: [
      { label: "Dato comparable", value: "kWh para la misma tarea" },
      { label: "No basta", value: "Potencia máxima en W" },
      { label: "Inducción", value: "Necesita recipiente compatible" },
      { label: "Etiqueta UE", value: "Las placas no tienen una específica" },
    ],
    comparison: {
      title: "Qué cambia entre inducción y vitrocerámica radiante",
      description:
        "La tabla no asigna un ganador universal: identifica qué dato debes comprobar para comparar dos equipos y una misma tarea de cocina.",
      firstLabel: "Inducción",
      secondLabel: "Vitrocerámica radiante",
      rows: [
        {
          criterion: "Cómo aporta calor",
          first: "El campo electromagnético calienta un recipiente compatible; el cristal recibe calor principalmente de la olla.",
          second: "Una resistencia calienta la superficie de vidrio y esta transfiere calor al recipiente.",
        },
        {
          criterion: "Dato para estimar",
          first: "kWh medidos durante una receta completa, incluyendo el arranque y el mantenimiento.",
          second: "El mismo dato y la misma receta; conviene incluir el calor que sigue entregando tras apagar.",
        },
        {
          criterion: "Recipiente",
          first: "Debe ser compatible y tener una base adecuada al diámetro de la zona.",
          second: "La base plana y el diámetro correcto siguen siendo importantes, aunque no exige compatibilidad magnética.",
        },
        {
          criterion: "Control al apagar",
          first: "La entrega de energía cesa rápidamente, aunque la olla y el cristal siguen calientes.",
          second: "El cristal conserva más calor; puede aprovecharse al final, pero también prolonga la respuesta.",
        },
        {
          criterion: "Comparación de compra",
          first: "Revisa potencia total, reparto entre zonas, ventilación, instalación y batería de cocina.",
          second: "Revisa potencia total, zonas, instalación, regulación y estado de la superficie.",
        },
      ],
    },
    sections: [
      {
        title: "Compara una tarea, no dos cifras de potencia",
        paragraphs: [
          "Los vatios indican la velocidad máxima a la que una zona puede demandar electricidad en determinadas condiciones. No indican por sí solos la energía final. Una zona de 2.000 W durante quince minutos consume teóricamente 0,5 kWh; otra de 1.500 W durante veinte minutos también consume 0,5 kWh. Si ambas regulan la potencia, necesitas la potencia media o, mejor aún, los kWh registrados.",
          "Define una tarea repetible: calentar la misma cantidad de agua con tapa, preparar una receta de peso parecido o mantener un hervor durante un tiempo concreto. Usa recipientes equivalentes y parte de temperaturas similares. Así el resultado responde a «qué consume para hacer esto» y no a «qué número aparece en el manual».",
        ],
        callout:
          "Fórmula de cada sesión: kWh = potencia media en kW × horas. Quince minutos son 0,25 horas; treinta minutos, 0,5 horas.",
      },
      {
        title: "Por qué la inducción puede terminar antes sin consumir su máximo todo el tiempo",
        paragraphs: [
          "La inducción actúa sobre un recipiente compatible y puede elevar su temperatura con rapidez. La función de refuerzo suele aumentar temporalmente la potencia de una zona, pero no significa que ese valor se mantenga durante toda la receta. Al alcanzar la consigna o bajar el nivel, la electrónica modula o alterna la entrega.",
          "En una placa radiante, la resistencia calienta el vidrio y el vidrio la olla. Ese recorrido añade inercia: tarda más en responder y conserva calor después de reducir o apagar. Aprovechar ese calor al final puede evitar parte del uso, pero mantener una zona encendida por rutina puede anularlo. La técnica de cocina influye junto a la tecnología.",
        ],
      },
      {
        title: "Cómo medir inducción o vitrocerámica de forma segura",
        paragraphs: [
          "Las placas suelen estar conectadas de forma fija y pueden superar los límites de un medidor de enchufe. No las adaptes ni abras el cuadro para medirlas. Consulta si el propio equipo ofrece estadísticas, usa los datos horarios del contador para una prueba controlada sin otras cargas importantes o encarga una medición adecuada a una persona cualificada.",
          "Si usas la curva del contador, anota el consumo antes y después de una sesión y evita atribuir a la placa el frigorífico, el termo u otros equipos que hayan funcionado al mismo tiempo. Repite varias veces. El promedio de sesiones parecidas es más útil que un único ensayo doméstico.",
        ],
        bullets: [
          "Registra cantidad, recipiente, zona, nivel y duración.",
          "Compara kWh, no solo minutos ni potencia instantánea.",
          "Repite con el uso normal, no únicamente con la función de refuerzo.",
          "No intervengas en cableado o protecciones para obtener una lectura.",
        ],
      },
      {
        title: "La olla, la tapa y el diámetro pueden cambiar la comparación",
        paragraphs: [
          "Una base deformada o demasiado pequeña reduce el contacto útil en una vitrocerámica y puede dificultar el reconocimiento o el aprovechamiento en inducción. Comprueba la compatibilidad magnética y los diámetros indicados por los fabricantes. Sustituir toda la batería de cocina también forma parte del coste de cambiar de tecnología.",
          "Usar tapa cuando la receta lo permite reduce las pérdidas y acorta el calentamiento. Preparar la cantidad necesaria, bajar el nivel tras hervir y coordinar los pasos evita tiempo a alta potencia. Estas mejoras son verificables en tu propia cocina y pueden importar más que una diferencia pequeña entre dos sesiones.",
        ],
      },
      {
        title: "Cuándo compensa cambiar de placa",
        paragraphs: [
          "No calcules la amortización multiplicando un porcentaje de Internet por toda la factura. Parte de los kWh que realmente corresponden a cocinar, compara sesiones o modelos y añade compra, instalación, posible adaptación eléctrica y recipientes. Una placa que ya funciona y se usa poco puede tardar mucho en compensar un cambio motivado solo por energía.",
          "Si necesitas renovar, valora además control, seguridad de uso, accesibilidad, ruido de ventilación, dimensiones y servicio técnico. La Comisión Europea señala la inducción como opción a considerar, pero la decisión del hogar requiere comprobar instalación y hábitos. Un cálculo transparente puede favorecer una tecnología sin convertirla en recomendación universal.",
        ],
      },
    ],
    faq: [
      {
        question: "¿La inducción siempre consume menos que la vitrocerámica?",
        answer:
          "No puede asegurarse para cualquier receta y equipo. Suele transferir calor de forma más directa, pero el resultado depende de recipiente, potencia regulada, cantidad, tiempo y uso. Compara kWh para la misma tarea.",
      },
      {
        question: "¿Una placa de más vatios gasta más?",
        answer:
          "Solo si mantiene más potencia durante el mismo tiempo. Una potencia alta puede acortar el calentamiento. La energía se calcula con potencia media multiplicada por duración.",
      },
      {
        question: "¿Puedo medir la placa con un vatímetro de enchufe?",
        answer:
          "Normalmente no si tiene conexión fija o supera sus límites. No adaptes la instalación. Usa funciones del equipo, datos del contador o una medición profesional adecuada.",
      },
      {
        question: "¿Hay etiqueta energética europea para las placas?",
        answer:
          "La Comisión Europea indica que no existe una etiqueta energética específica para placas, aunque sí requisitos de ecodiseño. Consulta documentación del modelo y compara usos equivalentes.",
      },
    ],
    sources: [
      {
        title: "Comisión Europea — Placas de cocina y ecodiseño",
        url: "https://energy-efficient-products.ec.europa.eu/product-list/hobs_en",
      },
      {
        title: "Comisión Europea — Por qué no hay etiqueta específica para placas",
        url: "https://energy-efficient-products.ec.europa.eu/faqs-0/there-specific-label-electric-hobscooktops_en",
      },
      {
        title: "IDAE — Guía de la energía",
        url: "https://www.idae.es/guia-practica-de-la-energia-consumo-eficiente-y-responsable",
      },
    ],
    related: [
      { href: "/consumo/vitroceramica", title: "Calcular el consumo de tu placa" },
      { href: "/guias/como-calcular-consumo-electrico", title: "Pasar vatios y minutos a kWh" },
      { href: "/guias/horno-vs-freidora-aire-consumo", title: "Comparar horno y freidora de aire" },
    ],
  },
  {
    slug: "horno-vs-freidora-aire-consumo",
    indexable: true,
    eyebrow: "Comparativa por ración",
    title: "Horno vs freidora de aire: consumo y coste",
    seoTitle: "Horno vs freidora de aire: consumo y coste",
    description:
      "Aprende a comparar horno y freidora de aire por ración, tiempo, precalentamiento y kWh medidos, sin dar por universal un ahorro publicitario.",
    publishedAt: "2026-08-02",
    updatedAt: "2026-08-17",
    intro:
      "Una freidora de aire es un pequeño horno de convección, pero una cavidad menor no garantiza el mismo resultado para cualquier cantidad. Para pocas raciones puede calentarse antes; para cocinar varias bandejas, repetir tandas puede reducir o eliminar esa ventaja. La comparación justa usa la misma comida preparada y suma todos los ciclos necesarios.",
    directAnswer:
      "Compara los kWh necesarios para obtener la misma cantidad y punto de cocción. Incluye precalentamiento, tandas y mantenimiento de temperatura. En hornos sujetos a etiquetado europeo puedes partir de los kWh por ciclo; las freidoras de aire portátiles no forman parte de esa misma etiqueta, por lo que necesitas la ficha del modelo o una medición compatible.",
    quickFacts: [
      { label: "Unidad justa", value: "kWh por comida o por ración" },
      { label: "Incluye", value: "Precalentamiento y tandas" },
      { label: "Horno", value: "La etiqueta muestra kWh por ciclo" },
      { label: "Freidora", value: "No usa esa misma etiqueta de horno" },
    ],
    comparison: {
      title: "Qué revisar antes de elegir el aparato",
      description:
        "La capacidad y el número de tandas cambian la respuesta. Esta tabla ayuda a definir una prueba equivalente en lugar de comparar vatios máximos.",
      firstLabel: "Horno",
      secondLabel: "Freidora de aire",
      rows: [
        {
          criterion: "Cantidad",
          first: "Puede preparar una bandeja grande o varios niveles si el fabricante lo permite.",
          second: "La cesta es menor; sobrecargarla puede empeorar circulación y resultado.",
        },
        {
          criterion: "Dato disponible",
          first: "La etiqueta europea indica kWh por ciclo convencional y con ventilador en los modelos incluidos.",
          second: "Consulta potencia y documentación; para el uso real puede ser útil medir el ciclo completo.",
        },
        {
          criterion: "Precalentamiento",
          first: "La cavidad grande puede requerir más tiempo, según receta y modelo.",
          second: "La cavidad pequeña suele alcanzar antes la condición de uso, aunque algunas recetas también lo requieren.",
        },
        {
          criterion: "Varias raciones",
          first: "Una sola sesión puede cubrir toda la cantidad.",
          second: "Suma los kWh y minutos de todas las tandas necesarias.",
        },
        {
          criterion: "Decisión",
          first: "Interesa cuando ya se usa, se necesita capacidad o se combinan preparaciones.",
          second: "Interesa estudiar para porciones pequeñas y usos frecuentes que quepan sin amontonar.",
        },
      ],
    },
    sections: [
      {
        title: "La comparación correcta es por comida terminada",
        paragraphs: [
          "Comparar un horno de 2.000 W con una freidora de 1.500 W no resuelve la pregunta. Si el horno regula y funciona cuarenta minutos, y la freidora necesita dos tandas de veinticinco, la potencia nominal por sí sola oculta el resultado. Registra la energía de todo el proceso y divide entre las raciones realmente servidas.",
          "Define cantidad, temperatura inicial, preparación, punto final y número de tandas. No compares una ración en freidora con una bandeja familiar en horno. Tampoco confundas rapidez con menor energía: suelen estar relacionadas, pero la única cifra comparable son los kWh acumulados en condiciones equivalentes.",
        ],
        callout:
          "Coste por comida = kWh de precalentamiento y cocción × precio analizado. Coste por ración = coste total ÷ raciones servidas.",
      },
      {
        title: "Cómo usar la etiqueta del horno",
        paragraphs: [
          "La etiqueta energética europea de un horno doméstico muestra el consumo de energía por ciclo para modo convencional y, cuando existe, con ventilador. Es un dato normalizado que sirve para comparar hornos de volumen similar, pero no describe automáticamente cada receta ni permite enfrentar sin ajustes un horno completo con un aparato portátil fuera de ese esquema.",
          "Busca el valor en kWh/ciclo del modo que usarías. Multiplícalo por los ciclos mensuales para estimar el horno y contrástalo con tu rutina. Si una sesión incluye dos platos a la vez, asignar todo el ciclo a una sola ración exageraría el coste. Explica siempre qué has contado.",
        ],
      },
      {
        title: "Cómo estimar una freidora de aire sin inventar un porcentaje",
        paragraphs: [
          "Consulta la potencia eléctrica de entrada, pero recuerda que el termostato puede alternar calentamiento y pausa. Para una aproximación conservadora puedes multiplicar la potencia por toda la duración; para conocer tu uso, un medidor de enchufe compatible con potencia, picos y condiciones del fabricante registra los kWh del ciclo.",
          "Mide desde el inicio hasta el final e incluye todas las tandas. Repite una receta habitual varias veces. Si el aparato queda muy cerca de su límite de carga o el enchufe se calienta, detén la prueba y sigue las instrucciones de seguridad; una medición doméstica no justifica superar límites.",
        ],
        bullets: [
          "Anota gramos o raciones y número de tandas.",
          "Incluye cualquier precalentamiento recomendado.",
          "Registra los kWh totales, no solo los W instantáneos.",
          "No extrapoles una receta pequeña a todo el consumo anual de cocina.",
        ],
      },
      {
        title: "Ejemplo de método, sin afirmar cuál gana en tu casa",
        paragraphs: [
          `Supón que una sesión de horno registra 1,10 kWh y produce cuatro raciones: son 0,275 kWh por ración. Si una freidora registra 0,42 kWh por tanda de dos raciones y necesitas dos tandas, suma 0,84 kWh y divide entre cuatro: 0,21 kWh por ración. A ${formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE)}, los costes de esa comparación serían ${formatCurrency(1.1 * EXAMPLE_ELECTRICITY_PRICE)} y ${formatCurrency(0.84 * EXAMPLE_ELECTRICITY_PRICE)} por comida completa.`,
          "Estas cifras son una demostración matemática, no mediciones de VatioClaro ni valores típicos garantizados. Al cambiar receta, cantidad, aparato o precio cambia el resultado. La utilidad del ejemplo es mostrar que omitir la segunda tanda habría comparado 0,42 con 1,10 kWh y habría respondido a dos cantidades distintas.",
        ],
      },
      {
        title: "Cuándo comprar una freidora no reduce el gasto total",
        paragraphs: [
          "Ahorrar parte de la energía de cocina no implica amortizar rápidamente un aparato nuevo. Multiplica la diferencia medida por tus sesiones reales al año y por el precio del kWh; después compara con compra, espacio, limpieza, durabilidad y el uso que ya cubre tu horno. Evita sumar un ahorro si la freidora añade recetas en vez de sustituir sesiones.",
          "Si ya tienes ambos equipos, asigna cada uno a las cantidades que resuelve mejor. Si solo tienes horno, prueba primero a cocinar varias preparaciones juntas, evitar precalentamientos no exigidos y apagar cuando la receta lo permita. La mejor decisión combina energía, resultado, capacidad y evitar compras innecesarias.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Una freidora de aire consume siempre menos que un horno?",
        answer:
          "No. Para porciones pequeñas puede necesitar menos tiempo y calentar menos volumen, pero varias tandas, una cesta sobrecargada o recetas largas cambian el resultado. Compara kWh por la misma cantidad.",
      },
      {
        question: "¿Debo incluir el precalentamiento?",
        answer:
          "Sí, cuando forma parte del procedimiento real. Omitirlo hace que el cálculo no represente la comida completa. Sigue además la receta y el manual de cada aparato.",
      },
      {
        question: "¿Sirve comparar solo los vatios?",
        answer:
          "No. Los kWh dependen de la potencia media y el tiempo. Un aparato de más potencia puede terminar antes y ambos pueden regular con el termostato.",
      },
      {
        question: "¿La etiqueta del horno permite compararlo directamente con una freidora?",
        answer:
          "No de forma directa. Es un dato normalizado para hornos incluidos en su regulación; los pequeños aparatos portátiles quedan fuera. Úsalo como punto de partida y compara la tarea completa.",
      },
    ],
    sources: [
      {
        title: "Comisión Europea — Hornos domésticos y etiqueta energética",
        url: "https://energy-efficient-products.ec.europa.eu/product-list/domestic-ovens_en",
      },
      {
        title: "EUR-Lex — Reglamento delegado (UE) 65/2014 sobre etiquetado de hornos",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32014R0065",
      },
      {
        title: "EUR-Lex — Reglamento (UE) 66/2014 sobre ecodiseño",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32014R0066",
      },
    ],
    related: [
      { href: "/consumo/horno", title: "Calcular el consumo del horno" },
      { href: "/consumo/freidora-de-aire", title: "Calcular el consumo de la freidora de aire" },
      { href: "/guias/induccion-vs-vitroceramica-consumo", title: "Comparar inducción y vitrocerámica" },
    ],
  },
  {
    slug: "aire-acondicionado-split-vs-portatil",
    indexable: true,
    eyebrow: "Comparativa de refrigeración",
    title: "Aire acondicionado split vs portátil: consumo",
    seoTitle: "Aire split vs portátil: consumo y coste",
    description:
      "Compara aire acondicionado split y portátil por eficiencia declarada, conductos, ruido, kWh y capacidad útil, con un método aplicable a tu habitación.",
    publishedAt: "2026-08-02",
    updatedAt: "2026-08-17",
    intro:
      "Un split y un portátil pueden anunciar una capacidad de refrigeración parecida y comportarse de forma muy distinta en una habitación. El equipo portátil expulsa aire caliente mediante uno o dos conductos y necesita gestionar ese intercambio con el exterior; el split separa unidad interior y exterior. El consumo depende también del clima, aislamiento, infiltraciones, tamaño y consigna.",
    directAnswer:
      "No compares solo BTU, frigorías ni vatios de entrada. Comprueba la capacidad útil y la eficiencia declarada en condiciones equivalentes, el consumo horario o anual de la etiqueta, el ruido y el tipo de conducto. Para el coste real, registra kWh durante varios días comparables y anota temperatura exterior, consigna y horas de ocupación.",
    quickFacts: [
      { label: "Split", value: "Unidad exterior e interior separadas" },
      { label: "Portátil", value: "Expulsa calor por uno o dos conductos" },
      { label: "Compara", value: "Capacidad, eficiencia y kWh" },
      { label: "Contexto", value: "Clima, aislamiento y consigna" },
    ],
    comparison: {
      title: "Diferencias que afectan a consumo, confort e instalación",
      description:
        "Las clases y métricas no siempre son directamente equivalentes entre configuraciones. Lee la etiqueta completa y el manual del modelo.",
      firstLabel: "Split fijo",
      secondLabel: "Portátil",
      rows: [
        {
          criterion: "Intercambio de calor",
          first: "La unidad exterior disipa el calor y la interior distribuye aire en la estancia.",
          second: "La unidad situada dentro expulsa aire caliente por conducto y puede generar entradas de aire exterior según su diseño.",
        },
        {
          criterion: "Instalación",
          first: "Requiere ubicación, paso de tuberías, desagüe y una instalación conforme por personal habilitado cuando corresponda.",
          second: "Evita una unidad exterior fija, pero necesita salida al exterior bien resuelta, espacio y gestión de condensados.",
        },
        {
          criterion: "Dato de etiqueta",
          first: "Revisa eficiencia estacional, consumo anual orientativo, capacidad y ruido interior/exterior.",
          second: "Revisa la categoría aplicable, configuración de conductos, eficiencia, consumo horario y ruido.",
        },
        {
          criterion: "Ruido",
          first: "El compresor está en el exterior; la unidad interior mantiene ventilador y circulación de refrigerante.",
          second: "Compresor y ventiladores están en la habitación, por lo que el ruido declarado es especialmente relevante.",
        },
        {
          criterion: "Uso razonable",
          first: "Adecuado para uso recurrente cuando la instalación, la vivienda y el presupuesto lo permiten.",
          second: "Puede resolver necesidades temporales o viviendas donde no es viable instalar, aceptando sus condicionantes.",
        },
      ],
    },
    sections: [
      {
        title: "Capacidad térmica y potencia eléctrica son datos distintos",
        paragraphs: [
          "La capacidad de refrigeración describe el calor que el equipo puede extraer; la potencia eléctrica describe lo que demanda para funcionar. Dividir una por otra forma parte de las métricas de eficiencia, pero no debes mezclar kW térmicos con kW eléctricos al calcular la factura. Busca expresamente «power input», potencia absorbida o consumo eléctrico.",
          "Un equipo inverter regula el compresor al acercarse a la consigna, de modo que la potencia máxima no permanece necesariamente constante. Un portátil también cicla o regula según diseño. Por eso multiplicar la cifra máxima por todas las horas puede servir como escenario conservador, no como predicción exacta.",
        ],
      },
      {
        title: "Qué explica la diferencia entre split y portátil",
        paragraphs: [
          "En un split, la parte que expulsa calor se encuentra fuera. En un portátil monoconducto, el aparato toma aire de la habitación para refrigerarse y lo expulsa; ese flujo puede favorecer que entre aire exterior por rendijas. Los modelos de doble conducto separan mejor entrada y salida, pero deben identificarse correctamente.",
          "Sellar de forma segura el hueco previsto para el conducto reduce entradas no deseadas. No prolongues, aplastes ni calientes el tubo fuera de las condiciones del fabricante. La ubicación, el desagüe y la limpieza de filtros influyen tanto en el funcionamiento como en la cifra nominal.",
        ],
      },
      {
        title: "Cómo leer la etiqueta europea de aire acondicionado",
        paragraphs: [
          "La información europea incluye capacidad, clase de eficiencia, indicadores estacionales u horarios según el tipo, consumo orientativo y niveles de potencia acústica. La propia Comisión distingue equipos de conducto único, doble conducto y otras configuraciones; no compares una letra aislada sin confirmar que las condiciones y métricas son las mismas.",
          "El consumo anual de la etiqueta se basa en supuestos normalizados, útiles para comparar productos de una categoría. No es una factura prevista para Úbeda, Madrid o una buhardilla concreta. Usa ese dato para cribar modelos y una estimación con tus horas y condiciones para presupuestar el uso.",
        ],
        bullets: [
          "Capacidad de refrigeración adecuada a la carga de la estancia.",
          "Eficiencia y consumo declarados para la configuración concreta.",
          "Potencia acústica, especialmente si el compresor queda dentro.",
          "Refrigerante, instalación, mantenimiento y evacuación de condensados.",
        ],
      },
      {
        title: "Método para comparar el coste en tu habitación",
        paragraphs: [
          "Elige varios días con temperaturas exteriores parecidas. Mantén igual consigna, horario, persianas, puertas y ocupación. Registra los kWh del circuito o del aparato con un método compatible y seguro. Anota también si el equipo alcanzó la temperatura: consumir menos sin proporcionar el mismo confort no es una comparación equivalente.",
          "Divide los kWh entre las horas ocupadas y conserva el total diario. Repite al menos varios ciclos de calor. Si comparas datos de dos viviendas o semanas muy diferentes, el aislamiento y el clima pueden dominar el resultado. Presenta siempre las condiciones junto a la cifra.",
        ],
        callout:
          "Coste del periodo = kWh registrados × precio analizado. Para comparar confort, añade temperatura inicial, consigna y si llegó a mantenerla.",
      },
      {
        title: "Qué opción conviene cuando no puedes instalar un split",
        paragraphs: [
          "La alternativa no siempre es «split o portátil». Antes de comprar, reduce ganancias solares con sombra exterior o persianas, ventila cuando el aire exterior sea favorable y comprueba si un ventilador cubre parte de la necesidad. Estas medidas no sustituyen refrigeración en episodios extremos, pero pueden reducir horas de compresor.",
          "Si el alquiler, la comunidad, la fachada o el presupuesto impiden una instalación fija, un portátil puede ser una solución práctica pese a sus límites. Elige capacidad razonable, salida al exterior correctamente sellada y ruido asumible. Evita promesas de «sin tubo»: un equipo que solo evapora agua no es equivalente a un aire acondicionado que extrae calor de la estancia.",
        ],
      },
      {
        title: "Calcula el coste total antes de decidir",
        paragraphs: [
          "Para un split suma equipo, instalación, posibles trabajos eléctricos, mantenimiento y consumo esperado. Para un portátil suma aparato, accesorio de ventana, espacio, ruido y consumo. Reparte los costes iniciales durante un periodo prudente sin asumir que el equipo durará indefinidamente ni que el precio eléctrico será constante.",
          "Una elección eficiente puede mejorar el coste de uso, pero un dimensionamiento incorrecto, filtros obstruidos o una consigna extrema degradan el resultado. Cuando la instalación afecte a refrigerante, electricidad o fachada, recurre a profesionales y permisos aplicables.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Un split consume menos que un aire portátil?",
        answer:
          "A menudo ofrece mejores condiciones de eficiencia, pero la respuesta concreta depende del modelo, tamaño, instalación, conductos, clima y uso. Compara etiqueta y kWh para un confort equivalente.",
      },
      {
        question: "¿Puedo calcular el coste con los BTU?",
        answer:
          "No directamente. Los BTU/h describen capacidad térmica. Para la factura necesitas potencia eléctrica o kWh consumidos y el precio por kWh.",
      },
      {
        question: "¿Un portátil sin tubo enfría igual?",
        answer:
          "Un aire acondicionado debe evacuar el calor extraído. Los climatizadores evaporativos sin conducto funcionan con otro principio y no ofrecen el mismo resultado, especialmente con humedad alta.",
      },
      {
        question: "¿Qué temperatura debo usar en la prueba?",
        answer:
          "La misma consigna y condiciones comparables en ambos casos. Sigue recomendaciones sanitarias, necesidades personales y manual; VatioClaro no prescribe una temperatura universal.",
      },
    ],
    sources: [
      {
        title: "Comisión Europea — Acondicionadores de aire y ventiladores",
        url: "https://energy-efficient-products.ec.europa.eu/product-list/air-conditioners-and-comfort-fans_en",
      },
      {
        title: "EUR-Lex — Reglamento delegado (UE) 626/2011 de etiquetado",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32011R0626",
      },
      {
        title: "IDAE — Guía de la energía",
        url: "https://www.idae.es/guia-practica-de-la-energia-consumo-eficiente-y-responsable",
      },
    ],
    related: [
      { href: "/consumo/aire-acondicionado", title: "Calcular el consumo de un aire acondicionado" },
      { href: "/consumo/aire-acondicionado-portatil", title: "Calcular el consumo de un aire portátil" },
      { href: "/recomendaciones/termohigrometros-casa", title: "Medir temperatura y humedad" },
    ],
  },
  {
    slug: "radiador-electrico-vs-bomba-calor",
    indexable: true,
    eyebrow: "Comparativa de calefacción",
    title: "Radiador eléctrico vs bomba de calor: consumo",
    seoTitle: "Radiador vs bomba de calor: consumo y coste",
    description:
      "Compara calefacción por resistencia y bomba de calor con energía térmica, COP, clima y un ejemplo calculado sin promesas universales.",
    publishedAt: "2026-08-02",
    updatedAt: "2026-08-17",
    intro:
      "Un radiador o calefactor de resistencia convierte electricidad en calor dentro de la estancia. Una bomba de calor usa electricidad para trasladar calor desde el exterior y puede entregar varias unidades térmicas por cada unidad eléctrica en condiciones adecuadas. Esa ventaja depende de temperatura, equipo, instalación, desescarche, mantenimiento y demanda real.",
    directAnswer:
      "Para aportar la misma cantidad de calor, una bomba de calor correctamente dimensionada puede necesitar menos electricidad que una resistencia. No conviertas un COP de catálogo en ahorro anual: usa rendimiento estacional para tu clima y sistema. Si solo necesitas calentar una zona durante poco tiempo, compara también inversión, rapidez, ruido y pérdidas del espacio.",
    quickFacts: [
      { label: "Resistencia", value: "Calor local a partir de electricidad" },
      { label: "Bomba de calor", value: "Traslada calor desde otra fuente" },
      { label: "COP", value: "Calor entregado ÷ electricidad" },
      { label: "Para el año", value: "Importa el rendimiento estacional" },
    ],
    comparison: {
      title: "Qué debes comparar además del precio de compra",
      description:
        "La tabla separa principio de funcionamiento, variables y limitaciones. Un aparato portátil de resistencia no equivale a un sistema completo para toda la vivienda.",
      firstLabel: "Radiador o resistencia eléctrica",
      secondLabel: "Bomba de calor",
      rows: [
        {
          criterion: "Principio",
          first: "Transforma la electricidad en calor en el punto de uso.",
          second: "Usa un ciclo frigorífico para trasladar calor del exterior, aire o terreno al interior.",
        },
        {
          criterion: "Dato clave",
          first: "Potencia eléctrica, horas y control por termostato.",
          second: "Capacidad, COP en condiciones declaradas y rendimiento estacional para el clima de diseño.",
        },
        {
          criterion: "Instalación",
          first: "Puede ser portátil o fija; hay que respetar toma, circuito, estabilidad y distancias.",
          second: "Necesita dimensionamiento, unidades o circuitos, refrigerante y una instalación adecuada.",
        },
        {
          criterion: "Respuesta",
          first: "Aporta calor directo; la inercia cambia según emisor y control.",
          second: "Puede calentar y, en muchos sistemas, refrigerar; requiere gestionar aire, ruido y desescarche.",
        },
        {
          criterion: "Decisión económica",
          first: "Menor inversión inicial en soluciones simples, con mayor consumo para el mismo calor útil en el ejemplo.",
          second: "Mayor inversión y complejidad, que deben compararse con ahorro de uso, vida prevista y mantenimiento.",
        },
      ],
    },
    sections: [
      {
        title: "La diferencia física que cambia el cálculo",
        paragraphs: [
          "Una resistencia eléctrica produce calor a partir de la electricidad que consume. Para un cálculo educativo, aportar 4 kWh térmicos exige aproximadamente 4 kWh eléctricos en el punto de uso, sin contar pérdidas de distribución o control. No importa que el emisor se llame radiador, convector o calefactor: si usa resistencia, bajar su potencia alarga el tiempo necesario para aportar la misma energía, salvo que cambie la demanda.",
          "La bomba de calor no crea todo el calor mediante resistencia: lo transporta. IDAE define el COP como energía térmica suministrada dividida entre energía eléctrica consumida en unas condiciones. Un COP de 3 significa que, en ese punto de funcionamiento, 1 kWh eléctrico permite suministrar 3 kWh térmicos. No significa un rendimiento fijo todo el invierno.",
        ],
        callout:
          "Ejemplo calculado: para 4 kWh térmicos, resistencia ≈ 4 kWh eléctricos; bomba de calor con COP ilustrativo 3 ≈ 1,33 kWh. Es una operación, no una medición ni una garantía estacional.",
      },
      {
        title: "Por qué el COP de catálogo no es tu ahorro anual",
        paragraphs: [
          "El COP se declara para temperaturas y cargas concretas. Cuando baja la temperatura exterior, cambia la temperatura de impulsión o aparece desescarche, el rendimiento puede variar. Para una temporada interesa el SCOP u otro indicador estacional aplicable al producto y a la zona climática, junto con el consumo auxiliar.",
          "El dimensionamiento también importa. Un equipo insuficiente puede trabajar al límite y necesitar apoyo; uno mal seleccionado puede ciclar o no cubrir correctamente la distribución. Compara documentación técnica y encarga un estudio cuando la decisión afecta a toda la vivienda, radiadores de agua, suelo radiante o producción de agua caliente.",
        ],
      },
      {
        title: "Ejemplo de coste con supuestos visibles",
        paragraphs: [
          `Con el escenario anterior y un precio de análisis de ${formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE)}, la resistencia usaría 4 kWh y costaría ${formatCurrency(4 * EXAMPLE_ELECTRICITY_PRICE)} de electricidad para esa aportación térmica. La bomba de calor con COP ilustrativo 3 usaría 4 ÷ 3 = ${formatKwh(4 / 3, 2)} y costaría aproximadamente ${formatCurrency((4 / 3) * EXAMPLE_ELECTRICITY_PRICE)}. La diferencia del ejercicio es ${formatCurrency((4 - 4 / 3) * EXAMPLE_ELECTRICITY_PRICE)}, antes de inversión, mantenimiento y variación real del rendimiento.`,
          "Para convertirlo en un escenario mensual, primero estima la demanda térmica del espacio con criterio técnico o usa consumos medidos comparables. No multipliques el ejemplo por todas las horas del invierno como si el equipo funcionara siempre a plena carga. Termostato, ganancias solares, ocupación, aislamiento y clima cambian la demanda.",
        ],
      },
      {
        title: "Cuándo una resistencia puede seguir siendo una decisión razonable",
        paragraphs: [
          "Una solución de resistencia puede resolver un uso breve, una estancia ocasional o una necesidad de respaldo con poca inversión. Eso no la hace energéticamente equivalente a una bomba de calor para aportar el mismo calor durante muchas horas. Calcula horas reales y evita calentar zonas vacías.",
          "Comprueba potencia, circuito, toma de pared, estabilidad, distancia a textiles y requisitos del fabricante. No uses alargadores o regletas salvo autorización expresa y compatibilidad total. Un temporizador no convierte una carga alta en segura ni reemplaza el termostato y las protecciones del aparato.",
        ],
      },
      {
        title: "Qué revisar antes de instalar una bomba de calor",
        paragraphs: [
          "Determina carga térmica, clima, aislamiento, temperatura que necesita el sistema de emisión, ubicación de unidades, ruido, drenaje y potencia eléctrica disponible. En aerotermia con agua, la temperatura de impulsión y los emisores existentes condicionan el rendimiento; no basta sustituir la caldera sin estudiar el conjunto.",
          "Solicita previsiones bajo condiciones identificadas, no un COP máximo aislado. Pide alcance de instalación, puesta en marcha, mantenimiento, garantía y consumo de apoyos. Si el equipo también refrigerará, incorpora ese servicio al análisis sin contarlo dos veces como ahorro.",
        ],
        bullets: [
          "Carga térmica y temperaturas de diseño.",
          "Rendimiento estacional y condición de ensayo.",
          "Compatibilidad con emisores y agua caliente.",
          "Ruido, ubicación, permisos, mantenimiento y servicio técnico.",
        ],
      },
      {
        title: "Prioriza reducir demanda antes de dimensionar",
        paragraphs: [
          "Sellar infiltraciones, mejorar aislamiento donde sea viable, controlar persianas y programar por ocupación reduce el calor que cualquier sistema debe aportar. Mide temperatura y humedad en zonas representativas y no sobrecalientes para compensar una distribución deficiente sin investigar la causa.",
          "Una bomba de calor puede ser una mejora importante, pero la mejor solución combina envolvente, control, instalación y hábitos. Presenta escenarios con varios precios, inviernos y rendimientos; descarta cualquier propuesta que garantice un ahorro fijo sin conocer la vivienda.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Una bomba de calor gasta tres veces menos?",
        answer:
          "No puede generalizarse. Un COP 3 permite esa relación en una condición concreta, pero el rendimiento cambia durante la temporada. Usa indicadores estacionales y datos de tu instalación.",
      },
      {
        question: "¿Un radiador de 1.000 W consume menos que uno de 2.000 W?",
        answer:
          "Consume menos por hora a máxima potencia, pero puede tardar más en aportar el mismo calor. El consumo final depende de demanda, tiempo, termostato, pérdidas y uso.",
      },
      {
        question: "¿La aerotermia es una bomba de calor?",
        answer:
          "Sí, utiliza el aire exterior como fuente o sumidero. Puede alimentar aire o agua según el sistema. El rendimiento depende de temperaturas y diseño.",
      },
      {
        question: "¿Puedo sustituir radiadores sin hacer un estudio?",
        answer:
          "No es prudente para una instalación completa. La carga térmica, temperatura de impulsión, emisores, potencia eléctrica y clima requieren revisión por profesionales competentes.",
      },
    ],
    sources: [
      {
        title: "IDAE — Guía de la bomba de calor (2023)",
        url: "https://www.idae.es/sites/default/files/documentos/publicaciones_idae/Guias_IDAE_La_Bomba_de_calor_2023_V11.pdf",
      },
      {
        title: "IDAE — Síntesis sobre bombas de calor y COP",
        url: "https://www.idae.es/uploads/documentos/documentos_Bombas-de-calor_FINAL_04ee7f42.pdf",
      },
      {
        title: "Comisión Europea — Bombas de calor",
        url: "https://energy.ec.europa.eu/topics/energy-efficiency/heat-pumps_en",
      },
      {
        title: "Comisión Europea — Calefactores locales y etiqueta energética",
        url: "https://energy-efficient-products.ec.europa.eu/product-list/local-space-heaters_en",
      },
    ],
    related: [
      { href: "/consumo/calefactor-electrico", title: "Calcular el consumo de un calefactor" },
      { href: "/consumo/aire-acondicionado", title: "Calcular una bomba de calor aire-aire" },
      { href: "/consumo/aerotermia", title: "Calcular el consumo anual de la aerotermia" },
      { href: "/guias/potencia-contratada", title: "Revisar potencia y simultaneidad" },
    ],
  },
  {
    slug: "consumo-luz-casa-al-mes",
    indexable: true,
    eyebrow: "Guía de consumo del hogar",
    title: "¿Cuántos kWh consume una casa al mes?",
    seoTitle: "Cuántos kWh consume una casa al mes y cómo saberlo",
    description:
      "Averigua cuántos kWh gasta tu casa al mes con la factura o los datos de tu distribuidora y descubre qué aparatos mueven la cifra en un hogar de ejemplo.",
    publishedAt: "2026-10-11",
    updatedAt: "2026-10-11",
    intro:
      "No existe una cifra válida para todas las casas: el consumo mensual depende sobre todo de si la calefacción, el agua caliente, la cocina o el coche funcionan con electricidad. Lo más fiable es leer tu propio dato en la factura o en los datos horarios de tu distribuidora. Para entender qué lo mueve, esta guía suma los ejemplos editables de las fichas de VatioClaro en un hogar de ejemplo.",
    directAnswer: `Tu consumo mensual aparece en la factura como kWh consumidos en el periodo de facturación; divídelo entre los días facturados y multiplícalo por 30 para compararlo con otros meses. En el hogar de ejemplo de esta guía, los aparatos básicos suman unos ${kwhText(householdBaseKwh)} al mes; un termo eléctrico añade unos ${kwhText(householdWaterKwh)} y un radiador de 2.000 W usado tres horas al día, otros ${kwhText(householdHeatingKwh)}.`,
    quickFacts: [
      { label: "Dato real", value: "kWh de la factura o de la distribuidora" },
      { label: "Hogar de ejemplo", value: `${kwhText(householdBaseKwh)}/mes sin agua caliente ni calefacción` },
      { label: "Lo que más mueve", value: "Calefacción, agua caliente y coche" },
      { label: "Precio del ejemplo", value: formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE) },
    ],
    sections: [
      {
        title: "Dónde ver cuántos kWh consume tu casa",
        paragraphs: [
          "La factura indica los kWh consumidos durante el periodo facturado y, si tienes discriminación horaria, los separa por periodos. Fíjate en si la lectura es real o estimada: una estimación puede compensarse en la factura siguiente y distorsionar la comparación entre meses.",
          "Tu distribuidora registra el consumo horario de los contadores digitales. Puedes consultarlo en su área de clientes o en Datadis, la plataforma conjunta de las distribuidoras, con tu identificación. Con los datos horarios verás qué días y horas concentran el consumo, algo que la factura no muestra.",
        ],
        bullets: [
          "kWh del periodo y número de días facturados.",
          "Reparto por periodos horarios, si tu contrato los tiene.",
          "Si la lectura es real o estimada.",
          "El mismo mes del año anterior, para comparar estaciones equivalentes.",
        ],
      },
      {
        title: "Cómo convertir la factura en un consumo mensual comparable",
        paragraphs: [
          "Las facturas no siempre cubren el mismo número de días. Divide los kWh entre los días facturados para obtener el consumo diario y multiplícalo por 30. Así puedes comparar una factura de 28 días con otra de 33 sin confundir más días con más consumo.",
          "Compara siempre estaciones parecidas. Un hogar con calefacción eléctrica puede multiplicar su consumo en enero respecto a mayo sin que haya ningún problema; lo útil es comparar enero con enero o semanas con temperaturas parecidas.",
        ],
        callout:
          "Consumo mensual comparable = kWh facturados ÷ días facturados × 30.",
      },
      {
        title: "Un hogar de ejemplo: qué aporta cada aparato",
        paragraphs: [
          `Sumando los escenarios educativos de cada ficha, un hogar con frigorífico, lavadora, lavavajillas, placa de inducción, horno, microondas, televisor, router y diez bombillas LED consume unos ${kwhText(householdBaseKwh)} al mes, alrededor de ${costText(householdBaseKwh)} de energía a ${formatElectricityPrice(EXAMPLE_ELECTRICITY_PRICE)}. No es una media de los hogares españoles: es una suma transparente que puedes rehacer con tus propios datos en cada ficha.`,
          "La cocina y el frío son los usos básicos con más peso en este ejemplo; el router y las bombillas LED, aunque estén muchas horas encendidos, aportan poco porque su potencia es baja.",
        ],
        bullets: householdBaseItems.map(
          (entry) => `${entry.label}: ${kwhText(entry.kwh)} al mes.`,
        ),
      },
      {
        title: "Qué usos disparan el consumo de una casa",
        paragraphs: [
          `El salto grande llega cuando un uso térmico pasa a ser eléctrico. En los ejemplos de las fichas, un termo eléctrico de 1.500 W calentando dos horas al día suma unos ${kwhText(householdWaterKwh)} al mes, y un radiador de aceite de 2.000 W usado tres horas diarias, unos ${kwhText(householdHeatingKwh)}. Cargar en casa un coche eléctrico con seis recargas de 30 kWh añade ${kwhText(householdCarKwh)}.`,
          `Con agua caliente y un radiador eléctricos, el hogar de ejemplo pasaría de ${kwhText(householdBaseKwh)} a unos ${kwhText(householdBaseKwh + householdWaterKwh + householdHeatingKwh)} al mes. Por eso dos viviendas del mismo tamaño pueden tener consumos muy distintos: no depende tanto del número de electrodomésticos como de cómo se producen el calor y el agua caliente.`,
        ],
        bullets: [
          "Calefacción eléctrica por resistencia: radiadores, emisores, calefactores.",
          "Agua caliente con termo eléctrico.",
          "Recarga de un coche eléctrico en casa.",
          "Aire acondicionado en verano, según clima y aislamiento.",
        ],
      },
      {
        title: "Cómo saber si tu casa consume mucho",
        paragraphs: [
          "Compárate primero contigo: el mismo mes de años anteriores, tras descontar cambios de ocupación, aparatos o teletrabajo. Si el consumo sube sin explicación, revisa el consumo nocturno en los datos horarios: lo que gasta la casa mientras duerme es la suma de frío, router, esperas y aparatos que se quedan encendidos.",
          "Un medidor de enchufe te dice cuánto gasta cada aparato de hasta 16 A. Para circuitos fijos como el termo o la placa, los datos horarios antes y después de usarlos permiten estimar su aportación sin tocar la instalación.",
        ],
      },
      {
        title: "Qué no incluye esta cifra",
        paragraphs: [
          "Los kWh solo explican el término de energía. La factura añade la potencia contratada, impuestos, el alquiler del contador y otros conceptos que se pagan aunque consumas poco. Por eso el coste de la factura no es proporcional a los kWh.",
          "Si tienes placas solares, la red solo registra la energía que importas. El consumo real de la casa es la importada más la autoconsumida, y la compensación de excedentes aparece aparte.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Cuántos kWh consume al mes una casa con calefacción eléctrica?",
        answer: `Depende de la potencia, las horas y el aislamiento. En el ejemplo de esta guía, un único radiador de 2.000 W usado tres horas al día añade ${kwhText(householdHeatingKwh)} al mes a los ${kwhText(householdBaseKwh)} de los aparatos básicos. Varios emisores o más horas multiplican esa cifra; tus datos horarios de invierno te darán el valor real.`,
      },
      {
        question: "¿Cómo calculo el consumo diario de mi casa?",
        answer:
          "Divide los kWh de la factura entre los días facturados. Si quieres más detalle, descarga los datos horarios de tu distribuidora o de Datadis y suma las 24 horas de un día concreto.",
      },
      {
        question: "¿Por qué mi factura sube aunque consuma los mismos kWh?",
        answer:
          "Porque el precio de la energía, los impuestos, los días facturados o la potencia contratada pueden cambiar aunque el consumo sea igual. La guía sobre por qué ha subido la factura de la luz explica cómo separar consumo y precio.",
      },
      {
        question: "¿Cuánto consume una casa por la noche?",
        answer:
          "Lo que consume la casa sin actividad es la suma de frigorífico, congelador, router, aparatos en espera y cualquier equipo que se quede encendido. Mira en tus datos horarios las horas de madrugada: si el valor es alto y estable, busca el aparato responsable con un medidor de enchufe.",
      },
    ],
    sources: [
      {
        title: "CNMC — Entiende tu factura",
        url: "https://www.cnmc.es/prensa/entiende-tu-factura-20231002",
      },
      {
        title: "Datadis — Plataforma de datos de consumo de las distribuidoras",
        url: "https://datadis.es",
      },
      {
        title: "IDAE — SPAHOUSEC III (2026), consumo residencial en España",
        url: "https://informesweb.idae.es/spahousec-iii/index.php",
      },
    ],
    related: [
      { href: "/guias/como-entender-factura-luz", title: "Entender cada línea de la factura" },
      { href: "/guias/por-que-ha-subido-factura-luz", title: "Saber por qué ha subido la factura" },
      { href: "/guias/consumo-fantasma", title: "Medir el consumo nocturno y en espera" },
    ],
  },
  {
    slug: "horarios-luz-punta-llano-valle",
    indexable: true,
    eyebrow: "Tarifa 2.0TD",
    title: "Horarios de la luz: punta, llano y valle",
    seoTitle: "Horarios de la luz: tramos punta, llano y valle (2.0TD)",
    description:
      "Consulta las horas punta, llano y valle de la tarifa 2.0TD, qué pasa los fines de semana y festivos y cuándo te conviene mover la lavadora o la recarga.",
    publishedAt: "2026-10-25",
    updatedAt: "2026-10-25",
    intro:
      "Desde el 1 de junio de 2021, todos los suministros domésticos de hasta 15 kW tienen el peaje 2.0TD, que divide el día en tres periodos de energía: punta, llano y valle. Los horarios los fija la Circular 3/2020 de la CNMC y son iguales en la península, Baleares y Canarias. Lo que cambia de un contrato a otro es cuánto se paga en cada periodo.",
    directAnswer:
      "De lunes a viernes laborables, la hora punta va de 10:00 a 14:00 y de 18:00 a 22:00; el llano, de 8:00 a 10:00, de 14:00 a 18:00 y de 22:00 a 24:00; y el valle, de 0:00 a 8:00. Los sábados, domingos y festivos nacionales de fecha fija son valle las 24 horas. En Ceuta y Melilla, punta y llano empiezan una hora más tarde.",
    quickFacts: [
      { label: "Punta", value: "10-14 h y 18-22 h, laborables" },
      { label: "Llano", value: "8-10 h, 14-18 h y 22-24 h, laborables" },
      { label: "Valle", value: "0-8 h y fines de semana completos" },
      { label: "Potencia", value: "Dos periodos: punta (8-24 h) y valle" },
    ],
    comparison: {
      title: "Periodos de energía de la tarifa 2.0TD",
      description:
        "Horario peninsular, de Baleares y de Canarias, cada territorio en su hora local. Los festivos que cuentan como valle son los nacionales de fecha fija que no pueden sustituir las comunidades autónomas.",
      firstLabel: "Lunes a viernes laborables",
      secondLabel: "Sábados, domingos y festivos nacionales",
      rows: [
        {
          criterion: "Punta (P1)",
          first: "De 10:00 a 14:00 y de 18:00 a 22:00",
          second: "No hay horas punta",
        },
        {
          criterion: "Llano (P2)",
          first: "De 8:00 a 10:00, de 14:00 a 18:00 y de 22:00 a 24:00",
          second: "No hay horas llano",
        },
        {
          criterion: "Valle (P3)",
          first: "De 0:00 a 8:00",
          second: "Las 24 horas del día",
        },
      ],
    },
    sections: [
      {
        title: "Por qué la luz tiene tres tramos horarios",
        paragraphs: [
          "Los peajes y cargos que pagan todos los consumidores por usar la red cuestan más cuando la red está más cargada. La CNMC fijó tres periodos para que esa parte regulada de la factura refleje el momento en que se consume: punta en las horas de más demanda, llano en las intermedias y valle por la noche y los fines de semana.",
          "Si tienes PVPC, el precio de la energía varía además cada hora según el mercado, así que dos horas del mismo periodo pueden costar distinto. En el mercado libre, la comercializadora puede ofrecer un precio único todo el día o precios distintos por periodo; en los dos casos los peajes regulados siguen los mismos horarios.",
        ],
        callout:
          "Los horarios son los mismos para todos los contratos domésticos. Lo que decide si te conviene cambiar de hora es el precio que te cobra tu contrato en cada periodo.",
      },
      {
        title: "Fines de semana y festivos: todo el día es valle",
        paragraphs: [
          "Los sábados y domingos completos son periodo valle. También lo son los festivos nacionales de fecha fija que no pueden trasladar las comunidades autónomas, como el 1 de enero, el 1 de mayo, el 12 de octubre o el 25 de diciembre.",
          "Los festivos autonómicos o locales y los de fecha variable, como el Viernes Santo, no cuentan: si caen entre semana se facturan con el horario de un día laborable. Si dudas de un día concreto, el calendario aplicable lo publica tu distribuidora y suele aparecer también en la aplicación de tu comercializadora.",
        ],
      },
      {
        title: "Ceuta y Melilla tienen su propio horario",
        paragraphs: [
          "En Ceuta y Melilla los periodos punta y llano empiezan y terminan una hora más tarde que en la península: la punta va de 11:00 a 15:00 y de 19:00 a 23:00, y el llano, de 8:00 a 11:00, de 15:00 a 19:00 y de 23:00 a 24:00. El valle sigue siendo de 0:00 a 8:00 y los fines de semana completos.",
          "Baleares y Canarias aplican el horario peninsular, cada una en su hora local. En Canarias, las 10:00 son las 10:00 de las islas, no las de Madrid.",
        ],
      },
      {
        title: "La potencia contratada solo tiene dos periodos",
        paragraphs: [
          "Para la potencia, la 2.0TD distingue dos periodos: punta, de 8:00 a 24:00 en días laborables, y valle, de 0:00 a 8:00 y los fines de semana y festivos completos. Puedes contratar una potencia distinta para cada uno, por ejemplo más potencia de noche si recargas un coche eléctrico.",
          "Ten en cuenta que el llano de energía forma parte del periodo punta de potencia. Si en tu vivienda coinciden horno, placa y lavadora a las 21:00, necesitas esa potencia en el periodo punta aunque intentes mover el resto del consumo a otras horas.",
        ],
        bullets: [
          "Potencia punta (P1): de 8:00 a 24:00, de lunes a viernes laborables.",
          "Potencia valle (P2): de 0:00 a 8:00 y sábados, domingos y festivos nacionales.",
        ],
      },
      {
        title: "Qué aparatos merece la pena mover de horario",
        paragraphs: [
          "Solo compensa mover lo que consume mucho y admite espera: la recarga del coche eléctrico, el termo eléctrico, la lavadora, el lavavajillas, la secadora o la carga de un acumulador. El frigorífico, el router o la iluminación funcionan cuando los necesitas y apenas cambian de periodo.",
          "El ahorro se calcula con una resta: kWh que mueves × diferencia de precio entre los dos periodos de tu contrato. Un ciclo de lavadora de 0,5 kWh movido de punta a valle ahorra 0,5 × esa diferencia; si tu contrato tiene precio único para todo el día, el ahorro en energía es cero.",
        ],
        callout:
          "Ahorro por cambiar de hora = kWh desplazados × (precio en punta − precio en valle de tu contrato).",
      },
      {
        title: "Cómo comprobar en qué periodo consumes",
        paragraphs: [
          "La factura separa los kWh consumidos en punta, llano y valle. Si más de la mitad de tu consumo cae en punta y tu contrato cobra más en esas horas, revisa qué aparatos de los anteriores podrías programar.",
          "Para más detalle, descarga la curva horaria de tu distribuidora o de Datadis: verás cuánto consumes cada hora de cada día. Combínala con las fichas de VatioClaro para identificar qué aparato explica cada pico antes de cambiar de hábitos o de contrato.",
        ],
        bullets: [
          "kWh de cada periodo en la última factura.",
          "Precio de cada periodo en tus condiciones del contrato.",
          "Aparatos programables que funcionan en punta.",
        ],
      },
      {
        title: "Errores habituales con los horarios",
        paragraphs: [
          "El horario de verano no cambia los tramos: siempre se aplican en hora oficial local, de modo que la punta empieza a las 10:00 tanto en enero como en julio. Tampoco hay periodos distintos en verano e invierno para los contratos domésticos.",
          "Que una hora sea valle no garantiza que sea barata en todos los contratos. Con PVPC, algunas horas de mediodía con mucha producción solar pueden tener un precio de energía bajo aunque estén en punta o llano. Compara siempre los precios de tu modalidad.",
        ],
      },
    ],
    faq: [
      {
        question: "¿A qué hora es más barata la luz?",
        answer:
          "Los peajes regulados son más bajos en el periodo valle: de 0:00 a 8:00 de lunes a viernes y todo el día los fines de semana y festivos nacionales. Con PVPC, el precio total también depende del mercado de cada hora; con un precio fijo único, todas las horas cuestan lo mismo en energía.",
      },
      {
        question: "¿Los sábados son hora valle todo el día?",
        answer:
          "Sí. Los sábados, los domingos y los festivos nacionales de fecha fija son periodo valle durante las 24 horas, tanto para la energía como para la potencia.",
      },
      {
        question: "¿Cambian los horarios en verano?",
        answer:
          "No. Los periodos se aplican en hora oficial local durante todo el año. El cambio de hora no desplaza la punta ni el valle.",
      },
      {
        question: "¿Los festivos autonómicos cuentan como valle?",
        answer:
          "No. Solo cuentan los festivos nacionales de fecha fija que no pueden sustituirse. Un festivo autonómico o local que cae entre semana se factura con el horario de un día laborable.",
      },
      {
        question: "¿Cuánto ahorro si pongo la lavadora por la noche?",
        answer:
          "Multiplica los kWh del ciclo por la diferencia entre el precio de punta y el de valle de tu contrato. Con un ciclo de 0,5 kWh y una diferencia de 0,10 €/kWh, son 0,05 € por lavado, unos 0,60 € al mes con tres lavados semanales. Si tu contrato tiene un precio único, no ahorras en energía.",
      },
    ],
    sources: [
      {
        title: "BOE — Circular 3/2020 de la CNMC, metodología de los peajes de transporte y distribución",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-1066",
      },
      {
        title: "CNMC — La nueva factura de la luz: horarios de los periodos",
        url: "https://blog.cnmc.es/2020/01/24/nueva-factura-luz-horarios/",
      },
      {
        title: "CNMC — Nota de prensa sobre la Circular de peajes de electricidad",
        url: "https://cnmc.es/prensa/circular-3-2020-peajes-electricidad-transporte-distribucion-20200124",
      },
      {
        title: "Red Eléctrica — Precio voluntario para el pequeño consumidor",
        url: "https://www.ree.es/es/operacion/sistema-electrico/pvpc",
      },
    ],
    related: [
      { href: "/guias/potencia-contratada", title: "Elegir la potencia de punta y de valle" },
      { href: "/guias/como-entender-factura-luz", title: "Leer los periodos en la factura" },
      { href: "/consumo/coche-electrico", title: "Calcular la recarga del coche eléctrico" },
    ],
  },
];

export const indexableEditorialGuides = editorialGuides.filter(
  (guide) => guide.indexable,
);

export function getEditorialGuide(slug: string) {
  return editorialGuides.find((guide) => guide.slug === slug);
}

export function isIndexableEditorialGuideHref(href: string) {
  const match = /^\/guias\/([^/?#]+)/.exec(href);
  if (!match) return true;

  const guide = getEditorialGuide(match[1]);
  return guide ? guide.indexable : true;
}
