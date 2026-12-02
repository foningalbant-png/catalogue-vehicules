// SINOTRUK / HOWO : sources Sinotruk International (site officiel export),
// Sinotruk Philippines (filiale officielle) et sinotruk.international (catalogue export)
const OFF = "https://en.sinotrukinternational.com/";
const E = OFF + "en-sinotrukinternational/imageDir/";
const I = "https://www.sinotrukinternational.com/sinotrukinternational/imageDir/";
const INTL = "https://sinotruk.international/image-library/";
const PH = "https://sinotrukphilippines.com/wp-content/uploads/2026/01/";
const DOC = "https://www.sinotrukinternational.com/sinotrukinternational/attachDir/";
const VID = DOC + "2025/04/";

// Codes courts : "e:" / "i:" = images du site officiel, "/p/" = dossier img_pc_site
const off = (codes, category) =>
  codes.trim().split(/\s+/).map((c) => ({
    url: (c.startsWith("e:") ? E : I) + c.slice(2).replace("/p/", "/img_pc_site/"),
    category,
  }));
const list = (base, files, category) => files.trim().split(/\s+/).map((f) => ({ url: base + f, category }));
const mp4 = (title, id) => ({ type: "mp4", title, url: VID + id + ".mp4" });
const pdf = (title, path) => ({ title, url: DOC + path + ".pdf" });

// Photos officielles par gamme (site Sinotruk International)
const TX = off(`e:2025/03/p/2025041709304497820.jpg i:2025/03/p/2025031214022485217.png i:2025/03/p/2025031214020268481.png i:2025/03/p/2025031214005930274.png i:2025/03/p/2025031213533954704.png i:2025/03/p/2025031214075217885.png i:2025/03/p/2025031713535633623.png i:2025/03/p/2025031214141818776.png i:2025/03/p/2025031214130619311.png i:2025/03/p/2025031214123371352.png i:2025/03/p/2025031214153051846.png i:2025/03/p/2025031211330912566.png`, "Gamme HOWO-TX (officiel)");
const MAX = off(`e:2025/03/p/2025041710582550316.jpg i:2025/03/p/2025031714563176690.jpg i:2025/03/p/2025031714572776669.jpg i:2025/03/p/2025031716140328226.jpg i:2025/03/p/2025031716133738404.jpg i:2025/03/p/2025031716130576846.jpg i:2025/03/p/2025031716161647579.jpg i:2025/03/p/2025031716154963640.jpg i:2025/03/p/2025031716151838619.jpg i:2025/03/p/2025031716144861466.png i:2025/03/p/2025031809564514394.jpg`, "Gamme HOWO-MAX (officiel)");
const NX = off(`e:2025/03/p/2025041711013481204.jpg i:2025/03/p/2025031811110415598.jpg i:2025/03/p/2025031811122012122.jpg i:2025/03/p/2025031811140830825.jpg i:2025/03/p/2025031811134758997.jpg i:2025/03/p/2025031811131749260.jpg i:2025/04/p/2025040716061855254.png i:2025/03/p/2025031811174770469.jpg i:2025/03/p/2025031811171689817.jpg i:2025/03/p/2025031811164799312.jpg i:2025/03/p/2025031811152660682.png i:2025/03/p/2025031811184166427.jpg`, "Gamme HOWO-NX (officiel)");
const T7H = off(`e:2025/03/p/2025041711162072141.jpg i:2025/03/p/2025031814555537132.jpg i:2025/03/p/2025031814551611164.jpg i:2025/03/p/2025031815110642021.jpg i:2025/03/p/2025031815103261201.jpg e:2025/03/p/2025041715023751993.jpg e:2025/03/p/2025041715023714236.jpg e:2025/03/p/2025041715023763281.jpg i:2025/03/p/2025031909391895732.png i:2025/03/p/2025031815222934588.jpg i:2025/03/p/2025031815151847070.jpg i:2025/03/p/2025031815172010000.jpg i:2025/03/p/2025031815163921734.jpg i:2025/03/p/2025031814274629862.png i:2025/03/p/2025031816184356972.jpg`, "Gamme HOWO-T7H (officiel)");

// Vidéos officielles (centre de téléchargement Sinotruk International)
const V = {
  bolden: mp4("Film officiel Sinotruk BOLDEN", "2025040210475142339"),
  light: mp4("Film officiel HOWO camions légers", "2025040210234666894"),
  txTractor: mp4("HOWO-TX tracteur (officiel)", "2025040210395574253"),
  txTractorBrand: mp4("HOWO-TX tracteur, film de marque (officiel)", "2025040210384794148"),
  txTipper: mp4("HOWO-TX benne (officiel)", "2025040210373924510"),
  nxTipper: mp4("HOWO-NX benne (officiel)", "2025040210293996689"),
  t7hTipper: mp4("HOWO-T7H benne (officiel)", "2025040210304510839"),
  t7sRange: mp4("Gamme HOWO-T7S (officiel)", "2025040210325294864"),
  t7sTipper: mp4("HOWO-T7S benne (officiel)", "2025040210350240239"),
  t7sTipper2: mp4("HOWO-T7S benne, présentation (officiel)", "2025040210334958626"),
  t7sDesign: mp4("HOWO-T7S, design extérieur (officiel)", "2025040210320078795"),
  t7sWing: mp4("HOWO-T7S fourgon à ailes (officiel)", "2025040210355527803"),
  max: mp4("Film officiel HOWO-MAX", "2025040210281188492"),
  maxTractor: mp4("HOWO-MAX tracteur (officiel)", "2025040210271545139"),
  maxRange: mp4("Gamme HOWO-MAX (officiel)", "2025040210262132452"),
  maxCargo: mp4("HOWO-MAX porteur plateau (officiel)", "2025040210250371246"),
  tipperRange: mp4("Gamme de bennes HOWO (officiel)", "2025040210510770039"),
  howoShort: mp4("Gamme HOWO, version courte (officiel)", "2025040210501782962"),
  howoLong: mp4("Gamme HOWO, version longue (officiel)", "2025040210485855942"),
};

const BRAND = "SINOTRUK / HOWO";

export const SINOTRUK = [
  // 1. Pick-up BOLDEN
  {
    id: "bolden-s6", brand: BRAND, group: "Pick-up BOLDEN", name: "SINOTRUK BOLDEN S6", priority: true,
    images: list(INTL, `5-Pickup-Commercial-Version.jpg 5-Pickup-Commercial-Version-.jpg 5-Pickup-Commercial-Version-1.jpg 5-Pickup-Commercial-Version-2.jpg 5-Pickup-Commercial-Version-3.jpg 5-Pickup-Commercial-Version-4.jpg 5-Pickup-Commercial-Version-5.jpg 5-Pickup-Commercial-Version-6.jpg 5-Pickup-Commercial-Version-7.jpg`, "Photos BOLDEN S6"),
    videos: [V.bolden],
    docs: [pdf("Brochure officielle BOLDEN S6 (PDF)", "2026/09/2026091814394957606")],
  },
  {
    id: "bolden-s7", brand: BRAND, group: "Pick-up BOLDEN", name: "SINOTRUK BOLDEN S7",
    images: list(INTL, `4-Pickup-Passenger-.jpg 4-Pickup-Passenger-1.jpg 4-Pickup-Passenger-1-1.jpg 4-Pickup-Passenger-2.jpg 4-Pickup-Passenger-3.jpg 4-Pickup-Passenger-4.jpg`, "Photos BOLDEN S7"),
    videos: [V.bolden],
    docs: [pdf("Brochure officielle BOLDEN S7 (PDF)", "2026/09/2026091814382662549")],
  },
  {
    id: "bolden-s9", brand: BRAND, group: "Pick-up BOLDEN", name: "SINOTRUK BOLDEN S9", priority: true,
    images: [
      ...list(PH, `SINOTRUK-BOLDEN-S9-PICK-UP-HD.webp bolden-2.webp 4X4-Bolden-3.webp 4x4-bplden.webp`, "Photos BOLDEN S9"),
      ...list(INTL, `3-Pickup-Off-road.jpg 3-Pickup-Off-road-1.jpg 3-Pickup-Off-road-2.jpg 3-Pickup-Off-road-3.jpg 3-Pickup-Off-road-4.jpg 3-Pickup-Off-road-5.jpg 3-Pickup-Off-road-6.jpg 3-Pickup-Off-road-8.jpg`, "Photos BOLDEN S9"),
    ],
    videos: [V.bolden],
    docs: [pdf("Brochure officielle BOLDEN S9 (PDF)", "2026/09/2026091814371242378")],
  },

  // 2. Camions légers
  {
    id: "howo-t3s", brand: BRAND, group: "Camions légers HOWO", name: "HOWO T3S", priority: true,
    images: list(PH, `HOWO-T3S-Light-Trucks.webp T3S-1-1.webp`, "Photos HOWO T3S"),
    videos: [V.light],
    docs: [pdf("Brochure officielle HOWO-T3S (PDF)", "2026/04/2026040213130056868")],
  },
  {
    id: "howo-t3m", brand: BRAND, group: "Camions légers HOWO", name: "HOWO T3M",
    images: list(PH, `HOWO-T3M-Light-Truck-2.webp T3M-1-1.webp`, "Photos HOWO T3M"),
    videos: [V.light],
    docs: [pdf("Brochure officielle HOWO-T3M (PDF)", "2026/04/2026040213122285302")],
  },

  // 3. Camions moyens
  {
    id: "howo-tx-4x2", brand: BRAND, group: "Camions moyens HOWO", name: "HOWO TX 4×2",
    images: [
      ...list(INTL, `Howo-TX-4X2-Cargo-Truck-0.jpg Howo-TX-4X2-Cargo-Truck.jpg Howo-TX-4X2-Cargo-Truck-1.jpg Howo-TX-4X2-Cargo-Truck-2.jpg Howo-TX-4X2-Cargo-Truck-3.jpg Howo-TX-4X2-Cargo-Truck-4.jpg Howo-TX-4X2-Cargo-Truck-5.jpg Howo-TX.jpg`, "Photos TX 4×2"),
      ...TX,
    ],
    videos: [V.txTractor, V.txTipper],
  },
  {
    id: "howo-tx-6x2", brand: BRAND, group: "Camions moyens HOWO", name: "HOWO TX 6×2",
    note: "Les premières photos montrent le HOWO TX 6×2 (version frigorifique) ; les suivantes présentent la gamme HOWO-TX (même cabine et même design).",
    images: [
      ..."HQkBKAmzwdgs haqesGJokApZ VtkBSHwyQArj".split(" ").map((id) => ({ url: `https://image.made-in-china.com/2f0j00${id}/HOWO-Tx-6X2-Refrigerated-Truck-for-Food-Beverage-Transport.jpg`, category: "TX 6×2" })),
      ...TX,
    ],
    videos: [V.txTractor, V.txTipper],
  },
  {
    id: "howo-tx-6x4", brand: BRAND, group: "Camions moyens HOWO", name: "HOWO TX 6×4", priority: true,
    images: [
      ...list(PH, `HT-TX-6X4.webp HT-TX-6X4-2-2.webp HT-TX-6X4-3.webp HT-TX-6X4-4-1.webp HOWO-TX-6X4-Heavy-Trucks-3.webp`, "Photos TX 6×4"),
      ...list(INTL, `HOWO-TX-6X4.jpg HOWO-TX-6X4-2.jpg HOWO-TX371-6X4-1.jpg HOWO-TX371-6X4-3.jpg HOWO-TX371-6X4-4.jpg HOWO-TX371-6X4-6.jpg HOWO-TX371-6X4-7.jpg howo-TX7.jpg howo-TX7-.jpg`, "TX 6×4 benne"),
      ...list(INTL, `Howo-6X4-Tractor-Truck-TX.jpg Howo-6X4-Tractor-Truck-TX-1.jpg Howo-6X4-Tractor-Truck-TX-2.jpg Howo-6X4-Tractor-Truck-TX-3.jpg Howo-TX-6X4-Tractor-Truck-.jpg Howo-TX-6X4-Tractor-Truck-4.jpg Howo-TX-6X4-Tractor-Truck-5.jpg Howo-TX-6X4-Tractor-Truck-6.jpg HowoTX-6X4-Tractor-Truck-7.jpg Howo-TX-6X4-Tractor-Truck-8.jpg HowoTX-6X4-Tractor-Truck-9.jpg HowoTX-6X4-Tractor-Truck-10.jpg`, "TX 6×4 tracteur"),
      ...TX,
    ],
    videos: [V.txTractor, V.txTractorBrand, V.txTipper],
    docs: [pdf("Fiche officielle HOWO-TX 6×4 benne (PDF)", "2025/09/2025090113074712370")],
  },

  // 4. Camions lourds
  {
    id: "howo-tx-8x4", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO TX 8×4", priority: true,
    images: [
      ...list(PH, `HOWO-TX-8X4-Heavy-Truck-1.webp right.webp leftside.webp leftback.webp 8x4big.webp DSC_0568-2.webp HOWO-TX-8X4-Heavy-Truck-2.webp HOWO-TX-8X4-Heavy-Truck-3.webp HOWO-TX-8X4-Heavy-Truck4.webp`, "Photos TX 8×4"),
      ...list(INTL, `Howo-TX7-8X4-Dump-Truck-2.jpg Howo-TX7-8X4-Dump-Truck-3.jpg Howo-TX7-8X4-Dump-Truck-4.jpg Howo-TX7-8X4-Dump-Truck-5.jpg Howo-TX7-8X4-Dump-Truck-7.jpg Howo-TX7-8X4-Dump-Truck-8.jpg Howo-TX7-8X4-Dump-Truck-10.jpg howo-TX7-1.jpg howo-TX7-2.jpg`, "TX 8×4 benne"),
      ...list(INTL, `Howo-TX-8X4-Cargo-Truck-0.jpg Howo-TX-8X4-Cargo-Truck.jpg`, "TX 8×4 plateau"),
      ...TX,
    ],
    videos: [V.txTipper, V.tipperRange],
    docs: [pdf("Fiche officielle HOWO-TX 8×4 benne (PDF)", "2025/09/2025091011065247803")],
  },
  {
    id: "howo-nx-6x4", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO NX 6×4", priority: true,
    images: [
      ...list(PH, `HT-NX-6X4-2-1.webp HT-NX-6X4-3.webp HOWO-NX-6X4-Heavy-Trucks-6%C3%974.webp`, "Photos NX 6×4"),
      ...list(INTL, `HOWO-N-6X4-dump-truck.jpg HOWO-N-6X4-dump-truck-1.jpg HOWO-N-6X4-dump-truck-1-1.jpg HOWO-N-6X4-dump-truck-2.jpg HOWO-N-6X4-dump-truck-3.jpg HOWO-N-6X4-dump-truck-4.jpg HOWO-N-6X4-dump-truck-5.jpg HOWO-N-6X4-dump-truck-6.jpg HOWO-N-6X4-dump-truck-7.jpg`, "NX 6×4 benne"),
      ...list(INTL, `Howo-N-6X4-Tractor-Truck.jpg Howo-N-6X4-Tractor-Truck-1.jpg Howo-N-6X4-Tractor-Truck-2.jpg Howo-N-6X4-Tractor-Truck-3.jpg Howo-N-6X4-Tractor-Truck-4.jpg Howo-N-6X4-Tractor-Truck-6.jpg Howo-N-6X4-Tractor-Truck-7.jpg Howo-N-6X4-Tractor-Truck-8.jpg Howo-N-6X4-Tractor-Truck-9.jpg Howo-N-6X4-Tractor-Truck-10.jpg Howo-N-6X4-Tractor-Truck-11.jpg`, "NX 6×4 tracteur"),
      ...list(INTL, `Howo-N-6X4-Cargo-Truck.jpg Howo-N-6X4-Cargo-Truck-1.jpg`, "NX 6×4 plateau"),
      ...NX,
    ],
    videos: [V.nxTipper],
    docs: [pdf("Fiche officielle HOWO-NX 6×4 plateau (PDF)", "2025/09/2025090113104422358")],
  },
  {
    id: "howo-nx-8x4", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO NX 8×4",
    images: [
      ...list(PH, `HOWO-NX-8X4-Heavy-Trucks.webp DSC2791-1.webp HOWO-NX-8X4-Heavy-Trucks-1.png HOWO-NX-8X4-Heavy-Trucks-2.png HOWO-NX-8X4-Heavy-Trucks-3.png HOWO-NX-8X4-Heavy-Trucks-4.png HOWO-NX-8X4-Heavy-Trucks-5.png`, "Photos NX 8×4"),
      ...list(INTL, `Howo-N-8X4-Dump-Truck.jpg Howo-N-8X4-Dump-Truck-1.jpg Howo-N-8X4-Dump-Truck-2.jpg Howo-N-8X4-Dump-Truck-3.jpg Howo-N-8X4-Dump-Truck-4.jpg Howo-N-8X4-Dump-Truck-6.jpg`, "NX 8×4 benne"),
      ...list(INTL, `Howo-N-8X4-Cargo-Truck.jpg Howo-N-8X4-Cargo-Truck-1.jpg`, "NX 8×4 plateau"),
      ...NX,
    ],
    videos: [V.nxTipper],
  },
  {
    id: "howo-t7h-4x2", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO T7H 4×2",
    note: "Une seule photo de la version 4×2 existe ; les autres photos montrent la gamme HOWO-T7H (même cabine, même motorisation).",
    images: [
      { url: "https://www.chinatrucks.org/uploadfile/2017/0608/20170608050225399.jpg", category: "Tracteur T7H 4×2" },
      ...T7H,
    ],
    videos: [V.t7hTipper, V.howoLong],
  },
  {
    id: "howo-t7h-6x4", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO T7H 6×4", priority: true,
    images: [
      ...T7H,
      ...list(INTL, `5-Mixer-Truck-t7h-1.jpg 5-Mixer-Truck-t7h-2.jpg`, "T7H 6×4 malaxeur"),
    ],
    videos: [V.t7hTipper, V.howoLong],
  },
  {
    id: "howo-t7s-6x4", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO T7S 6×4",
    images: list(PH, `HOWO-T7S-6X4-Heavy-Trucks-6%C3%974-HD.webp DSC_5809-scaled.webp DSC_5917-scaled.webp DSC_5978-scaled.webp DSC_5987-scaled.webp DSC_6097-scaled.webp`, "Photos T7S 6×4"),
    videos: [V.t7sRange, V.t7sTipper, V.t7sTipper2, V.t7sDesign, V.t7sWing],
  },
  {
    id: "howo-max-6x4", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO MAX 6×4", priority: true,
    images: [
      ...list(PH, `HOWO-MAX-6X4-Heavy-Trucks.webp`, "Photos MAX 6×4"),
      ...MAX,
    ],
    videos: [V.max, V.maxTractor, V.maxRange],
  },
  {
    id: "howo-max-8x4", brand: BRAND, group: "Camions lourds HOWO", name: "HOWO MAX 8×4",
    images: [
      ...[2, 4, 7, 6, 9, 8, 10, 5, 1, 3].map((n) => ({ url: `https://catalogue-vehicules.pages.dev/img/frames/max-8x4-${n}.jpg`, category: "MAX 8×4 porteur (film officiel)" })),
      ...MAX,
    ],
    videos: [V.maxCargo, V.max, V.maxRange],
  },
];

// 5. Types de carrosseries et applications
const BODY = "Carrosseries et applications";
export const CARROSSERIES = [
  {
    id: "carrosserie-tracteur", brand: BODY, name: "Tracteur routier",
    images: [
      ...list(INTL, `Howo-6X4-Tractor-Truck-TX.jpg Howo-TX-6X4-Tractor-Truck-5.jpg Howo-TX-6X4-Tractor-Truck-8.jpg`, "HOWO TX tracteur"),
      ...list(INTL, `Howo-N-6X4-Tractor-Truck.jpg Howo-N-6X4-Tractor-Truck-2.jpg Howo-N-4X2-Tractor-Truck.jpg Howo-N-4X2-Tractor-Truck-1.jpg`, "HOWO NX tracteur"),
      ...list(INTL, `Howo-4X2-Tractor-Truck-.jpg Howo-4X2-Tractor-Truck-1.jpg Howo-4X2-Tractor-Truck-2.jpg`, "HOWO tracteur 4×2"),
    ],
    videos: [V.txTractor, V.maxTractor],
  },
  {
    id: "carrosserie-benne", brand: BODY, name: "Camion benne",
    images: [
      ...list(INTL, `HOWO-TX-6X4.jpg HOWO-TX371-6X4-1.jpg Howo-TX7-8X4-Dump-Truck-2.jpg`, "HOWO TX benne"),
      ...list(INTL, `HOWO-N-6X4-dump-truck.jpg HOWO-N-6X4-dump-truck-2.jpg Howo-N-8X4-Dump-Truck.jpg Howo-N-8X4-Dump-Truck-1.jpg`, "HOWO NX benne"),
    ],
    videos: [V.tipperRange, V.txTipper, V.nxTipper, V.t7sTipper],
  },
  {
    id: "carrosserie-plateau", brand: BODY, name: "Camion plateau",
    images: [
      ...list(INTL, `4-Howo-Light-Stake-Truck-.jpg 4-Howo-Light-Stake-Truck-1.jpg 4-Howo-Light-Stake-Truck-2.jpg`, "Plateau ridelles léger"),
      ...list(INTL, `Howo-TX-8X4-Cargo-Truck-0.jpg Howo-TX-8X4-Cargo-Truck.jpg Howo-N-6X4-Cargo-Truck.jpg Howo-N-8X4-Cargo-Truck.jpg`, "Plateau lourd"),
    ],
    videos: [V.maxCargo],
  },
  {
    id: "carrosserie-porte-conteneurs", brand: BODY, name: "Camion porte-conteneurs",
    images: list(INTL, `2-Flatbed-Semi-Trailer.jpg 2-Flatbed-Semi-Trailer-1.jpg 2-Flatbed-Semi-Trailer-2.jpg 2-Flatbed-Semi-Trailer-3.jpg 2-Flatbed-Semi-Trailer-4.jpg 2-Flatbed-Semi-Trailer-5.jpg 2-Flatbed-Semi-Trailer-6.jpg 2-Flatbed-Semi-Trailer-7.jpg 2-Flatbed-Semi-Trailer-8.jpg`, "Semi-remorque plateau porte-conteneurs"),
    videos: [],
  },
  {
    id: "carrosserie-citerne", brand: BODY, name: "Camion-citerne",
    images: [
      ...list(INTL, `1-Water-Tanker.jpg 1-Water-Tanker-1.jpg 1-Water-Tanker-2.jpg 1-Water-Tanker-3.jpg 1-Water-Tanker-4.jpg 1-Water-Tanker-5.jpg`, "Citerne à eau"),
      ...list(INTL, `8-howo-oil-tanker-1.jpg`, "Citerne à carburant"),
      ...list(INTL, `6-Fuel-Tanker-Trailer.jpg 6-Fuel-Tanker-Trailer-1.jpg 6-Fuel-Tanker-Trailer-2.jpg 6-Fuel-Tanker-Trailer-3.jpg 6-Fuel-Tanker-Trailer-4.jpg`, "Semi-remorque citerne"),
    ],
    videos: [],
  },
  {
    id: "carrosserie-malaxeur", brand: BODY, name: "Camion malaxeur à béton",
    images: [
      ...list(INTL, `5-Mixer-Truck-t7h-1.jpg 5-Mixer-Truck-t7h-2.jpg`, "Malaxeur HOWO T7H"),
      ...list(INTL, `7-Mixer-Truck-tx.jpg 7-Mixer-Truck-tx-1.jpg 7-Mixer-Truck-tx-2.jpg 7-Mixer-Truck-tx-3.jpg 7-Mixer-Truck-tx-4.jpg`, "Malaxeur HOWO TX 8×4"),
      ...list(INTL, `6-Mixer-Truck-N-1.jpg 6-Mixer-Truck-N-2.jpg 6-Mixer-Truck-N-3.jpg`, "Malaxeur HOWO NX"),
    ],
    videos: [],
  },
  {
    id: "carrosserie-grue", brand: BODY, name: "Camion-grue",
    images: list(INTL, `9-Truck-Crane.jpg 9-Truck-Crane-.jpg 9-Truck-Crane-1.jpg 9-Truck-Crane-2.jpg 9-Truck-Crane-3.jpg 9-Truck-Crane-5.jpg`, "Camion-grue HOWO"),
    videos: [],
  },
  {
    id: "carrosserie-frigorifique", brand: BODY, name: "Camion frigorifique",
    images: list(INTL, `1-Howo-Cargo-Truck-Refrigerator.jpg 1-Howo-Cargo-Truck-Refrigerator-1.jpg 1-Howo-Cargo-Truck-Refrigerator-2.jpg 1-Howo-Cargo-Truck-Refrigerator-66.jpg`, "Camion frigorifique HOWO"),
    videos: [],
  },
  {
    id: "carrosserie-fourgon", brand: BODY, name: "Camion fourgon",
    images: [
      ...list(INTL, `1-Howo-Cargo-Truck-3.jpg 1-Howo-Cargo-Truck-4.jpg 1-Howo-Cargo-Truck-5.jpg 1-Howo-Cargo-Truck-7.jpg`, "Fourgon"),
      ...list(INTL, `2-Wing-Van-Truck.jpg 2-Wing-Van-Truck-1.jpg 2-Wing-Van-Truck-2.jpg 2-Wing-Van-Truck-3.jpg 2-Wing-Van-Truck-4.jpg 2-Wing-Van-Truck-5.jpg`, "Fourgon à ailes"),
    ],
    videos: [V.t7sWing],
  },
  {
    id: "carrosserie-porte-engins", brand: BODY, name: "Camion porte-engins / porte-char",
    images: list(INTL, `3-Low-Bed-Semi-Trailer.jpg 3-Low-Bed-Semi-Trailer-.jpg 3-Low-Bed-Semi-Trailer-1.jpg 3-Low-Bed-Semi-Trailer-2.jpg 3-Low-Bed-Semi-Trailer-3.jpg 3-Low-Bed-Semi-Trailer-4.jpg 3-Low-Bed-Semi-Trailer-5.jpg 3-Low-Bed-Semi-Trailer-6.jpg 3-Low-Bed-Semi-Trailer-7.jpg`, "Semi-remorque porte-engins (surbaissée)"),
    videos: [],
  },
  {
    id: "carrosserie-depannage", brand: BODY, name: "Camion de dépannage",
    images: [
      { url: "https://www.cnhtcgroup.com/wp-content/uploads/2024/11/HOWO-6X4-Tow-Truck.webp", category: "Dépanneuse HOWO 6×4" },
    ],
    videos: [],
  },
  {
    id: "carrosserie-bois", brand: BODY, name: "Camion de transport de bois (grumier)",
    images: [
      { url: "https://sinotruk-jinan.com/assets/img/veh-howo-6x4-logging-truck-bolsters.webp", category: "Grumier HOWO 6×4" },
    ],
    videos: [],
  },
];
