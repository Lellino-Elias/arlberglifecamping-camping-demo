import type { CampsiteConfig } from "../types";

/**
 * ArlBerglife Camping & Ferienresort — Pettneu am Arlberg, Tirol.
 * Inhalte 100 % aus der eigenen Quelle (raw/digest) abgeleitet. Du-Anrede durchgehend.
 * Design: Original-Palette (kein theme), heroVariant "center".
 */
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

  claim: "Dein Basislager am Arlberg",
  claimEmphasis: "am Arlberg",
  emailDetail: "euer Frühstücksbuffet mit frischen Eiern vom Pettneuer Bauer",
  intro:
    "Mitten in den Tiroler Alpen, in sonniger Lage am Ortsrand von Pettneu und nur wenige Minuten von St. Anton — hier campst du Sommer wie Winter direkt an Wanderwegen und Skipisten.",

  statement: {
    text: "Vom Stellplatz direkt hinein in die Bergwelt rund um St. Anton — Sommer wie Winter.",
    emphasis: "Sommer wie Winter",
  },

  pillars: [
    {
      title: "Camping zu jeder Jahreszeit",
      text: "Stellplätze für Wohnmobil, Wohnwagen und Zelt — geöffnet im Sommer wie im tief verschneiten Winter.",
      image: { src: `${IMG}/gallery-27332bfea2.webp`, alt: "Camper am ArlBerglife im Winter, mit Bergkulisse und Bach" },
    },
    {
      title: "Familiär geführtes Resort",
      text: "Seit über 25 Jahren in der Hand von Familie Gröbner — vom kleinen Campingplatz zum 4-Sterne-Resort.",
      image: { src: `${IMG}/gallery-012c24ffd3.webp`, alt: "Steinstele „Ferienresort“ mit Steinbock-Logo und Bergpanorama" },
    },
    {
      title: "Apartments, Studios & Lodges",
      text: "Lieber ein festes Dach? Moderne Lodges, Studios und Apartments aus heimischem Holz ergänzen den Platz.",
      image: { src: `${IMG}/gallery-9c374154b2.webp`, alt: "Lodge-Schlafzimmer im modernen Tiroler Holzstil am ArlBerglife" },
    },
  ],

  usps: [
    "Hunde kostenfrei willkommen",
    "Skibus alle 15 Minuten",
    "Moderne Sanitäranlagen",
    "Frühstücksbuffet & Brötchen",
    "Kostenloses WLAN am Platz",
  ],

  trust: {
    heading: "Klein, familiär und ganz vorne mit dabei",
    headingEmphasis: "ganz vorne",
    intro:
      "Als kleiner, familiengeführter Campingplatz mischt das ArlBerglife ganz vorne mit: ausgezeichnet als einer der besten Plätze zum Skifahren, mit kurzen Wegen, ehrlichem Service und treuen Stammgästen.",
  },

  awards: [
    {
      label: "Campsite Award 2024 — 3. Platz „Bester Platz zum Skifahren“",
      image: { src: `${IMG}/award-4eb096c55e.png`, alt: "Auszeichnung Campsite Award 2024, 3. Platz Bester Platz zum Skifahren" },
    },
  ],

  saison: { von: "Juni", bis: "September" },

  hero: {
    aerial: { src: `${IMG}/gallery-8f0c609153.webp`, alt: "ArlBerglife Camping im Sommer mit Wohnmobilen und Arlberger Bergen" },
  },

  camping: {
    heading: "Camping am ArlBerglife",
    intro:
      "Gepflegte Stellplätze von 30 bis 70 m², moderne Sanitäranlagen und alles für einen entspannten Tag — mitten in der Arlbergregion.",
    features: [
      {
        title: "Frühstücksbuffet",
        text: "Regionale Köstlichkeiten, Tiroler Marmeladen und frische Eier vom Pettneuer Bauer — jeden Morgen.",
        image: { src: `${IMG}/gallery-56dc83ae34.webp`, alt: "Frühstücksbuffet am ArlBerglife mit regionalen Produkten" },
      },
      {
        title: "Aufenthaltsraum & Stube",
        text: "Gemütliche Stube mit Kochgelegenheit, TV und Frühstücksraum — rund um die Uhr für dich geöffnet.",
        image: { src: `${IMG}/gallery-f4cae1112c.webp`, alt: "Gemütliche Holzstube mit historischen Skifotos am ArlBerglife" },
      },
      {
        title: "Ferienanlage am Ortsrand",
        text: "Stellplätze, Apartments und Lodges in sonniger Lage am Rand von Pettneu, nur Minuten von St. Anton.",
        image: { src: `${IMG}/gallery-eb8d915828.webp`, alt: "Steinhäuser und Lodges der Ferienanlage ArlBerglife im Sommer" },
      },
    ],
  },

  mobilheime: {
    heading: "Wohnen mit Tiroler Charme",
    intro:
      "Tiroler Charme trifft Moderne: Wer lieber ein festes Dach über dem Kopf hat, findet bei uns drei liebevoll eingerichtete Unterkunftskategorien.",
    items: [
      {
        name: "60square Lodge",
        kind: "Lodge für 4–5 Personen",
        text: "Modernes heimisches Holz, private Sauna, Heuboden mit PlayStation und eigener Garten mit Weber-Grill.",
        image: { src: `${IMG}/gallery-4d915f141a.webp`, alt: "60square Lodge mit Heuboden und Designerküche am ArlBerglife" },
        features: ["Private Sauna", "Heuboden mit PlayStation", "Privater Garten & Grill"],
      },
      {
        name: "Studio",
        kind: "Apartment für 2–3 Personen",
        text: "44 m² offen und heimelig, mit Balkon, Infrarotkabine und Designerküche — ideal für den Urlaub zu zweit.",
        image: { src: `${IMG}/gallery-0ca051fcff.webp`, alt: "Studio-Apartment mit Sofa, Esstisch und Designerküche" },
        features: ["44 m² Wohnfläche", "Infrarotkabine", "Designerküche"],
      },
      {
        name: "Apartment",
        kind: "für bis zu 10 Personen",
        text: "Rund 100 m² mit drei Schlafzimmern, drei Bädern und großzügigem Wohn- und Essbereich für Familien.",
        image: { src: `${IMG}/gallery-8d2f1eb7fc.webp`, alt: "Apartment mit Designerküche und großem Essbereich am ArlBerglife" },
        features: ["3 Schlafzimmer, 3 Bäder", "Designerküche", "Balkon mit Grill"],
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an den Arlberg",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die S 16 (Arlberg Schnellstraße), Ausfahrt Flirsch oder St. Anton/St. Jakob — die Ausfahrt Pettneu ist für Wohnmobile gesperrt. Dann der Panoramastraße B 316 bis Pettneu folgen.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof St. Anton am Arlberg an der Arlbergbahn, rund 10 Fahrminuten entfernt — Wander- und Skibusse bringen dich weiter.",
      },
      {
        title: "Gut zu wissen",
        text: "Check-in ab 13:00 Uhr, Nachtruhe von 22:00 bis 7:00 Uhr — eine Anreise nach 22:00 Uhr ist nicht möglich.",
      },
    ],
  },

  galerie: {
    heading: "Die Arlbergregion erleben",
    headingEmphasis: "Arlbergregion",
    intro:
      "Über 300 km Wanderwege im Sommer, weltbekannte Skigebiete im Winter — ein paar Eindrücke aus der Region rund um den Platz.",
    tag: "St. Anton · Pettneu · Stanzertal",
    moreCount: 24,
    images: [
      { src: `${IMG}/gallery-baeaa733a5.webp`, alt: "Luftaufnahme des ArlBerglife Ferienresorts im verschneiten Stanzertal" },
      { src: `${IMG}/gallery-ef015981ae.webp`, alt: "Wanderin mit Alpenrosen und Bergpanorama in der Arlbergregion" },
      { src: `${IMG}/gallery-702a4d5528.webp`, alt: "Familie auf einer Almwiese mit Blick auf die Lechtaler Alpen" },
      { src: `${IMG}/gallery-db5a3a8546.webp`, alt: "Winterwanderung im verschneiten Skigebiet rund um St. Anton" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Stellplatz in Pettneu",
    headingEmphasis: "deinen Stellplatz",
    intro:
      "Wähle Zeitraum und Personen — wir melden uns persönlich mit deiner Verfügbarkeit. Zahlung vor Ort bar oder per Überweisung.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise Vor- & Nachsaison · Stellplatz inkl. 2 Personen & Strom · zzgl. Tourismusabgabe € 5 pro Person/Nacht · Hunde frei",
    highlight: {
      title: "Hunde frei",
      text: "Dein Vierbeiner ist herzlich willkommen — und übernachtet kostenfrei mit.",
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
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Ausstattung", href: "#camping" },
        { label: "Unterkünfte", href: "#mobilheime" },
      ],
    },
    { label: "Region", href: "#galerie" },
    {
      label: "Preise & Lage",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default arlberglifecamping;
