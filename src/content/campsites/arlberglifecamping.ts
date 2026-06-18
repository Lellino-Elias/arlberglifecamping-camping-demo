import type { CampsiteConfig } from "../types";

const IMG = "/campsites/arlberglifecamping";

const arlberglifecamping: CampsiteConfig = {
  name: "ArlBerglife Camping & Ferienresort",
  shortName: "ArlBerglife",
  slug: "arlberglifecamping",
  ort: "Pettneu am Arlberg",
  region: "Tirol",
  brandKind: "Camping & Ferienresort",
  regionLong: "Ferienregion St. Anton am Arlberg · Tirol · Österreich",

  heroVariant: "center",

  claim: "Am Arlberg zuhause — Sommer wie Winter",
  claimEmphasis: "Sommer wie Winter",
  emailDetail: "die Lage direkt am größten Skigebiet Österreichs",
  intro:
    "Am sonnigen Ortsrand von Pettneu, wenige Minuten von St. Anton am Arlberg, findest du unser kleines, familiengeführtes Ferienresort — Stellplatz, Apartment oder Lodge, Sommer wie Winter.",

  statement: {
    text: "Hier schnallst du die Skier direkt neben dem Platz an — und im Sommer starten 300 km Wanderwege vor dem Vorzelt.",
    emphasis: "direkt neben dem Platz",
  },

  pillars: [
    {
      title: "Sommer wie Winter aktiv",
      text: "Direkt am Arlberg: im Winter Skifahren und Langlaufen, im Sommer Wandern und Biken gleich vor der Tür.",
      image: { src: `${IMG}/gallery-27332bfea2.webp`, alt: "Wintercamping am ArlBerglife mit Camper und Blick auf die Arlberger Berge" },
    },
    {
      title: "Stellplatz oder Lodge",
      text: "Ob Wohnmobil, Wohnwagen, Zelt, Apartment oder Lodge — bei uns findest du deinen Platz am Berg.",
      image: { src: `${IMG}/gallery-eb8d915828.webp`, alt: "Steinlodges des ArlBerglife Ferienresorts im Sommer" },
    },
    {
      title: "Klein und ausgezeichnet",
      text: "Ein familiengeführtes Resort, von Campern zum drittbesten Platz zum Skifahren 2024 gewählt.",
      image: { src: `${IMG}/gallery-012c24ffd3.webp`, alt: "Steinstele mit Steinbock-Logo des ArlBerglife Ferienresorts" },
    },
  ],

  usps: [
    "Hunde willkommen & gratis",
    "Skibus alle 15 Minuten",
    "Kostenlose Sommerkarte",
    "Moderne Sanitäranlagen",
    "Kostenloses WLAN",
    "Brötchenservice",
  ],

  trust: {
    heading: "Darauf ist am ArlBerglife Verlass",
    headingEmphasis: "Verlass",
    intro:
      "Moderne Sanitäranlagen, ein Aufenthaltsraum mit Küche rund um die Uhr, kostenloses WLAN und ein Frühstücksbuffet mit Bio-Eiern vom Pettneuer Bauern — und Hunde sind kostenfrei dabei.",
  },

  awards: [
    {
      label: "Campsite Award 2024 — 3. Platz „Bester Platz zum Skifahren“",
      image: { src: `${IMG}/award-4eb096c55e.png`, alt: "Campsite Award 2024 — 3. Platz, Bester Platz zum Skifahren" },
    },
  ],

  hero: {
    aerial: { src: `${IMG}/gallery-baeaa733a5.webp`, alt: "Luftaufnahme des ArlBerglife Ferienresorts im Winter — verschneite Felder, Wohnmobile und das Dorf Pettneu" },
  },

  camping: {
    heading: "Dein Zuhause am Arlberg",
    intro:
      "Moderne Sanitäranlagen, ein Aufenthaltsraum mit Küche rund um die Uhr und gemütliche Apartments und Lodges — bei uns hast du alles für einen entspannten Aufenthalt.",
    features: [
      {
        title: "Frühstücksbuffet",
        text: "Regionales Frühstücksbuffet mit Bio-Eiern vom Pettneuer Bauern — oder Brötchen frisch vom heimischen Bäcker.",
        image: { src: `${IMG}/gallery-56dc83ae34.webp`, alt: "Frühstücksbuffet im ArlBerglife Ferienresort" },
      },
      {
        title: "Aufenthaltsraum 24/7",
        text: "Gemütlicher Frühstücks- und Aufenthaltsraum mit Küche, TV und Kaffeemaschine, rund um die Uhr geöffnet.",
        image: { src: `${IMG}/gallery-f4cae1112c.webp`, alt: "Holzvertäfelter Aufenthalts- und Frühstücksraum im ArlBerglife" },
      },
      {
        title: "Helle Apartments",
        text: "Moderne Apartments und Studios mit viel Holz, Bergblick und eigener Küchenzeile zum Wohlfühlen.",
        image: { src: `${IMG}/gallery-0ca051fcff.webp`, alt: "Modernes Apartment mit Sitzecke im ArlBerglife" },
      },
      {
        title: "Lodges mit Galerie",
        text: "Charmante Lodges über zwei Ebenen mit Wohnküche — dein Rückzugsort nach einem langen Skitag.",
        image: { src: `${IMG}/gallery-4d915f141a.webp`, alt: "Lodge mit Galerie und Wohnküche im ArlBerglife" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an den Arlberg",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die S16 bis Abfahrt Flirsch oder St. Anton/St. Jakob, dann der Panoramastraße nach Pettneu folgen. Wohnmobile meiden die Ausfahrt Pettneu (Höhenbeschränkung).",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof St. Anton am Arlberg an der Arlbergbahn, von dort rund 10 Minuten mit Bus oder Taxi nach Pettneu.",
      },
      {
        title: "Anreise & Check-in",
        text: "Check-in ab 13:00 Uhr. Zwischen 22:00 und 7:00 Uhr herrscht Nachtruhe — eine Anreise ist in dieser Zeit nicht möglich.",
      },
    ],
  },

  galerie: {
    heading: "Vom Pulverschnee bis zur Almwiese",
    headingEmphasis: "Pulverschnee",
    intro: "Ein paar Eindrücke von unserem Platz und der Arlbergregion — drinnen wie draußen, Sommer wie Winter.",
    tag: "Sommer & Winter",
    moreCount: 20,
    images: [
      { src: `${IMG}/gallery-8f0c609153.webp`, alt: "Stellplätze am ArlBerglife im Sommer mit Wohnmobilen, grünen Birken und Blick auf die Arlberger Gipfel" },
      { src: `${IMG}/gallery-9c374154b2.webp`, alt: "Lodge-Schlafzimmer aus altem Holz im ArlBerglife" },
      { src: `${IMG}/gallery-8d2f1eb7fc.webp`, alt: "Apartment mit Wohnküche und Balkon zum Wald" },
      { src: `${IMG}/gallery-ef015981ae.webp`, alt: "Wanderweg mit Alpenrosen hoch über dem Stanzertal" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Arlberg",
    headingEmphasis: "am Arlberg",
    intro: "Sag uns Zeitraum und Personenzahl — wir melden uns persönlich mit deiner Verfügbarkeit zurück.",
    pricesArePlaceholder: false,
    priceNote: "ab-Preise Frühjahr & Herbst · Stellplatz inkl. 2 Personen & Strom · zzgl. Tourismusabgabe € 5 pro Person/Nacht",
    highlight: {
      title: "Hunde kostenfrei",
      text: "Dein Vierbeiner campt gratis mit — auf unserem Gelände gibt es einen kleinen Bach zum Abkühlen.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 43, perExtraGuest: 10 },
      { id: "zeltplatz", label: "Kleiner Zeltplatz", perNight: 29, perExtraGuest: 10 },
    ],
  },

  kontakt: {
    tel: "+43 664 1630393",
    telHref: "tel:+436641630393",
    mail: "camping@arlberglife.com",
    facebook: "http://www.facebook.com/arlberglife",
    adresse: "Pettneu 58c · 6574 Pettneu am Arlberg · Tirol",
    coords: { lat: 47.148, lng: 10.3462 },
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Ausstattung", href: "#camping" },
      { label: "Apartments & Lodges", href: "#camping" },
    ]},
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Galerie", href: "#galerie" },
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default arlberglifecamping;
