// Catalogue des tracteurs routiers Sinotruk HOWO d'occasion en bon état.
// Photos sans logo : tracteurs HOWO d'occasion et photos officielles Sinotruk, à titre d'illustration.

const MIC = (slug, ids, category) =>
  ids.split(" ").map((id) => ({ url: `https://image.made-in-china.com/2f0j00${id}/${slug}.jpg`, category }));
const CNH = (files, category) =>
  files.map((f) => ({ url: `https://www.cnhtcgroup.com/wp-content/uploads/2024/09/${f}`, category }));

// Photos de tracteurs HOWO 6×4 d'occasion, sans logo
const LOT_A = MIC("Sinotruk-HOWO-A7-4X2-6X4-Used-Tractor-Truck-Head", "EaPBbJYzJMqu GTLvkRYaTMog GQLCkDfFaBor fEDCkoGRqeqp GaDCqjUlavkr yEpeBdmJNobA", "Tracteur HOWO 6×4 d'occasion");
const LOT_B = MIC("Used-HOWO-371HP-420-HP-440-HP-T7h-A7-Renew-Heavy-Duty-Tractor-Head", "PLWcZwHklsqI WInoGTCcZSbL WDnkfpvKfjoH iHOkGheWEKqI hHNcROCnyjqI", "Tracteur HOWO 6×4 d'occasion");
const LOT_C = MIC("Sinotruk-New-Brand-and-Used-Tractor-Truck-Head-HOWO-A7-Hohan-with-Low-Price", "unPhiORIYUgq DyHhlaYtRfuq HNLiWuRZafzq DyHilWRhJUzq OyAqcvwZtIko", "Tracteur HOWO 6×4 d'occasion");
const LOT_D = CNH(["Howo-6X4-Tractor-Truck-1920.jpg", "Howo-6X4-Tractor-Truck-3.jpg", "Howo-6X4-Tractor-Truck-10.jpg", "Howo-6X4-Tractor-Truck-1920-2.jpg", "Howo-6X4-Tractor-Truck-4.jpg"], "Tracteur HOWO 6×4");
const T7A = "https://en.sinotrukinternational.com/en-sinotrukinternational/imageDir/2025/03/img_pc_site/";
const T7B = "https://www.sinotrukinternational.com/sinotrukinternational/imageDir/2025/03/img_pc_site/";
const T7H_PHOTOS = [
  T7A + "2025041711162072141.jpg", T7B + "2025031814555537132.jpg", T7B + "2025031814551611164.jpg",
  T7B + "2025031815110642021.jpg", T7B + "2025031815103261201.jpg", T7A + "2025041715023751993.jpg",
  T7A + "2025041715023714236.jpg", T7A + "2025041715023763281.jpg", T7B + "2025031815222934588.jpg",
  T7B + "2025031815151847070.jpg",
].map((url) => ({ url, category: "HOWO T7H (photos officielles Sinotruk)" }));
const QUATRE_DEUX = CNH(["HOWO-4x2-Tractor-Truck-1920.jpg", "Howo-4X2-Tractor-Truck-1.jpg", "Howo-4X2-Tractor-Truck-5.jpg", "Howo-4X2-Tractor-Truck-6.jpg", "HOWO-4x2-Tractor-Truck-1920-2.jpg"], "Tracteur HOWO 4×2");
const rot = (lot, n) => [...lot.slice(n % lot.length), ...lot.slice(0, n % lot.length)];

const SERIE_V = "Série ZZ4257 V (420 à 461 ch)";
const SERIE_N = "Série ZZ4257 N (339 à 379 ch)";
const SERIE_M = "Série ZZ4257 M (269 à 310 ch)";
const AUTRES = "Autres tracteurs HOWO courants";

export const BRANDS = [SERIE_V, SERIE_N, SERIE_M, AUTRES];

const NOTE =
  "Véhicules d'occasion en bon état. Photos non contractuelles, présentées à titre d'illustration : l'année, le kilométrage, la couleur et l'état de chaque camion sont confirmés à la cotation.";

const PNEUS_25T = "10 pneus : 11.00R20, 12.00R20 ou 315/80R22.5";
const HAUTEUR_A = "3,23 à 3,85 m selon le toit de cabine";
const HAUTEUR_B = "3,13 à 3,89 m selon le toit de cabine";

// Fiche type du tracteur ZZ4257 (6×4, PTAC 25 t)
function zz4257({ code, brand, moteurs, norme, vide, remorque, sellette, longueur, hauteur = HAUTEUR_A, vitesse, images, desc, extra = [] }) {
  return {
    id: code.toLowerCase(),
    brand,
    name: `HOWO ${code}`,
    group: `6×4 · ${moteurs.short} · PTAC 25 t`,
    aliases: [code, code.replace("ZZ", ""), "6x4", "tracteur", "tete"],
    images,
    videos: [],
    note: NOTE,
    desc,
    specs: [
      ["Code constructeur", code],
      ["Configuration", "6×4 (2 essieux moteurs arrière), PTAC 25 t"],
      ["Moteur", moteurs.long],
      ["Norme antipollution", norme],
      ["Poids à vide", vide],
      ["Masse de la semi-remorque", remorque],
      ["Charge sur sellette", sellette],
      ["Empattement", "3 225 + 1 350 mm ou 3 200 + 1 400 mm"],
      ["Longueur", longueur],
      ["Hauteur", hauteur],
      ["Pneumatiques", PNEUS_25T],
      ["Vitesse maximale", vitesse],
      ...extra,
    ],
  };
}

const D12 = { short: "420 à 461 ch", long: "Diesel Sinotruk D12 11,6 L : 420 ch (D12.42) ou 461 ch (D12.46)" };
const D10N = { short: "339 à 379 ch", long: "Diesel Sinotruk D10 9,7 L ou D12 11,6 L : 339 à 379 ch" };
const D10N2 = { short: "339 à 375 ch", long: "Diesel Sinotruk D10 9,7 L : 339 ch (D10.34) ou 375 ch (D10.38)" };
const D10M = { short: "269 à 300 ch", long: "Diesel Sinotruk D10 9,7 L : 269 ch (D10.27) ou 300 ch (D10.30)" };

const V = [
  zz4257({
    code: "ZZ4257V3247N1H", brand: SERIE_V,
    moteurs: { short: "Euro III", long: "Diesel Sinotruk de la série V (puissance selon configuration)" },
    norme: "Euro III", vide: "9,2 t", remorque: "39,6 t", sellette: "15,7 t", longueur: "6,99 m", vitesse: "91 km/h",
    images: [...rot(LOT_C, 0), ...LOT_D.slice(0, 2)],
    desc: "Tracteur routier HOWO 6×4 de la série V, homologué en Euro III. Cabine longue avec couchette, conçu pour la traction de semi-remorques lourdes sur longue distance.",
  }),
  zz4257({
    code: "ZZ4257V3247P1H", brand: SERIE_V, moteurs: D12, norme: "Euro IV", vide: "9,2 t", remorque: "39,6 t", sellette: "15,7 t", longueur: "6,99 m", vitesse: "91 km/h",
    images: [...rot(LOT_C, 1), ...LOT_D.slice(0, 2)],
    desc: "Tracteur HOWO 6×4 à moteur D12 de forte puissance (420 à 461 ch). Bonne réserve de couple pour les convois lourds et les routes en relief.",
  }),
  zz4257({
    code: "ZZ4257V3247D1H", brand: SERIE_V, moteurs: D12, norme: "Euro IV", vide: "9,2 t", remorque: "39,6 t", sellette: "15,7 t", longueur: "6,80 m", hauteur: HAUTEUR_B, vitesse: "102 km/h",
    images: [...rot(LOT_C, 2), ...LOT_D.slice(0, 2)],
    desc: "Tracteur HOWO 6×4 à moteur D12 (420 à 461 ch), version plus compacte (6,80 m) avec une vitesse maximale de 102 km/h.",
  }),
  zz4257({
    code: "ZZ4257V3247P1M", brand: SERIE_V, moteurs: D12, norme: "Euro IV", vide: "9,8 t", remorque: "39 t", sellette: "15,1 t", longueur: "6,99 m", vitesse: "101 km/h",
    images: [...rot(LOT_C, 3), ...LOT_D.slice(0, 2)],
    desc: "Tracteur HOWO 6×4 à moteur D12 (420 à 461 ch), version renforcée (9,8 t à vide) pour un usage intensif.",
  }),
  zz4257({
    code: "ZZ4257V3247P1B", brand: SERIE_V, moteurs: D12, norme: "Euro IV", vide: "8,8 t", remorque: "40 t", sellette: "16,1 t", longueur: "6,99 m", vitesse: "101 km/h (80 km/h avec limiteur)",
    images: [...rot(LOT_C, 4), ...LOT_D.slice(0, 2)],
    desc: "Tracteur HOWO 6×4 à moteur D12 (420 à 461 ch), version allégée (8,8 t à vide) qui accepte une semi-remorque jusqu'à 40 t.",
  }),
  zz4257({
    code: "ZZ4257V3247P1Z", brand: SERIE_V, moteurs: D12, norme: "Euro IV", vide: "8,8 t", remorque: "40 t", sellette: "16,1 t", longueur: "6,99 m", vitesse: "101 km/h",
    images: [...rot(LOT_C, 5), ...LOT_D.slice(0, 2)],
    desc: "Tracteur HOWO 6×4 à moteur D12 (420 à 461 ch) homologué pour le transport de conteneurs : idéal pour les rotations portuaires et le transport de conteneurs 20 et 40 pieds.",
    extra: [["Usage", "Transport de conteneurs"]],
  }),
];

const N = [
  zz4257({
    code: "ZZ4257N3247P1H", brand: SERIE_N, moteurs: { short: "376 ch", long: "Diesel Sinotruk D10.38 9,7 L : 376 ch" }, norme: "Euro IV", vide: "9,2 t", remorque: "39,6 t", sellette: "15,7 t", longueur: "6,87 m", vitesse: "91 km/h",
    images: [...rot(LOT_A, 0)],
    desc: "Tracteur HOWO 6×4 de 376 ch, le bon compromis entre puissance et consommation pour le transport régional et inter-villes.",
  }),
  zz4257({
    code: "ZZ4257N3247D1H", brand: SERIE_N, moteurs: D10N, norme: "Euro IV", vide: "9,2 à 9,95 t", remorque: "38,8 à 39,6 t", sellette: "14,9 à 15,7 t", longueur: "6,80 m", hauteur: HAUTEUR_B, vitesse: "102 km/h",
    images: [...rot(LOT_A, 1)],
    desc: "Tracteur HOWO 6×4 de 339 à 379 ch, version compacte (6,80 m) avec une vitesse maximale de 102 km/h.",
  }),
  zz4257({
    code: "ZZ4257N3247D1", brand: SERIE_N, moteurs: D10N, norme: "Euro IV", vide: "8,8 t", remorque: "40 t", sellette: "16,1 t", longueur: "6,80 m", hauteur: "2,96 à 3,72 m selon le toit de cabine", vitesse: "101 km/h (80 km/h avec limiteur)",
    images: [...rot(LOT_A, 2)],
    desc: "L'un des tracteurs HOWO 6×4 les plus répandus : 339 à 379 ch, 8,8 t à vide et jusqu'à 40 t de semi-remorque.",
  }),
  zz4257({
    code: "ZZ4257N3247P1M", brand: SERIE_N, moteurs: D10N2, norme: "Euro IV", vide: "9,8 t", remorque: "39 t", sellette: "15,1 t", longueur: "6,99 m", vitesse: "101 km/h",
    images: [...rot(LOT_A, 3)],
    desc: "Tracteur HOWO 6×4 de 339 ou 375 ch, version renforcée (9,8 t à vide) pour les usages exigeants.",
  }),
  zz4257({
    code: "ZZ4257N3247P1B", brand: SERIE_N, moteurs: D10N2, norme: "Euro IV", vide: "8,8 t", remorque: "40 t", sellette: "16,1 t", longueur: "6,99 m", vitesse: "101 km/h (80 km/h avec limiteur)",
    images: [...rot(LOT_A, 4)],
    desc: "Tracteur HOWO 6×4 de 339 ou 375 ch, version allégée (8,8 t à vide) qui accepte une semi-remorque jusqu'à 40 t.",
  }),
  zz4257({
    code: "ZZ4257N3247N1B", brand: SERIE_N, moteurs: { short: "Euro III", long: "Diesel Sinotruk de la série N (puissance selon configuration)" }, norme: "Euro III", vide: "8,8 t", remorque: "40 t", sellette: "16,1 t", longueur: "6,99 m", vitesse: "101 km/h (80 km/h avec limiteur)",
    images: [...rot(LOT_A, 5)],
    desc: "Tracteur HOWO 6×4 de la série N homologué en Euro III, très présent sur le marché de l'occasion. Mécanique simple et éprouvée.",
  }),
];

const M = [
  zz4257({
    code: "ZZ4257M3247D1H", brand: SERIE_M, moteurs: { short: "280 à 310 ch", long: "Diesel Sinotruk D10 9,7 L : 280 ch (D10.28) ou 310 ch (D10.31)" }, norme: "Euro IV", vide: "9,2 t", remorque: "31,4 à 35,8 t", sellette: "15,7 t", longueur: "6,80 m", hauteur: HAUTEUR_B, vitesse: "102 km/h",
    images: [...rot(LOT_B, 0)],
    desc: "Tracteur HOWO 6×4 économique de 280 à 310 ch, adapté aux charges moyennes et aux trajets réguliers.",
  }),
  zz4257({
    code: "ZZ4257M3247P1M", brand: SERIE_M, moteurs: D10M, norme: "Euro IV", vide: "9,8 t", remorque: "28,8 à 32,2 t", sellette: "15,1 t", longueur: "6,99 m", vitesse: "101 km/h",
    images: [...rot(LOT_B, 1)],
    desc: "Tracteur HOWO 6×4 de 269 ou 300 ch, version renforcée pour les charges moyennes.",
  }),
  zz4257({
    code: "ZZ4257M3247P1Z", brand: SERIE_M, moteurs: D10M, norme: "Euro IV", vide: "8,8 t", remorque: "29,8 à 33,2 t", sellette: "16,1 t", longueur: "6,99 m", vitesse: "101 km/h",
    images: [...rot(LOT_B, 2)],
    desc: "Tracteur HOWO 6×4 de 269 ou 300 ch homologué pour le transport de conteneurs, économique en carburant pour les navettes portuaires et urbaines.",
    extra: [["Usage", "Transport de conteneurs"]],
  }),
];

const CN = "https://www.cnhtcgroup.com/wp-content/uploads/2024/09/Howo-6X4-Tractor-Truck-";
const SB = { url: "https://www.sinotruks.biz/uploads/allimg/190318/2-1Z31Q914470-L.jpg", category: "Tracteur HOWO 6×4" };
const CLASSIQUE = [
  ...["1920", "3", "10", "1920-2"].map((n) => ({ url: `${CN}${n}.jpg`, category: "Tracteur HOWO 6×4" })),
  SB,
  { url: `${CN}4.jpg`, category: "Tracteur HOWO 6×4" },
];

const AUTRES_LIST = [
  {
    id: "zz4257s3241",
    brand: AUTRES,
    name: "HOWO 371 ZZ4257S3241 / S3241W",
    group: "6×4 · 371 ch · Euro II · ancienne génération",
    aliases: ["ZZ4257S3241", "ZZ4257S3241W", "ZZ4257S3247", "371", "howo 371", "6x4"],
    images: CLASSIQUE,
    videos: [],
    note: NOTE,
    desc: "Le célèbre HOWO 371, tracteur 6×4 le plus répandu en Afrique. Moteur WD615.47 de 371 ch, mécanique simple, pièces faciles à trouver et entretien maîtrisé par tous les garages. Le code ZZ4257S3247 correspond à une variante de cabine de ce même tracteur.",
    specs: [
      ["Codes constructeur", "ZZ4257S3241, ZZ4257S3241W, ZZ4257S3247 (variante de cabine)"],
      ["Configuration", "6×4, PTAC 25 t"],
      ["Moteur", "Sinotruk WD615.47 9,7 L, 371 ch (273 kW)"],
      ["Norme antipollution", "Euro II"],
      ["Cabine", "HW76, une couchette, climatisation"],
      ["Boîte de vitesses", "HW19710, 10 vitesses avant et 2 arrière"],
      ["Essieu avant", "HF9, freins à tambour"],
      ["Pont arrière", "HC16, double pont moteur"],
      ["Direction", "ZF8118"],
      ["Empattement", "3 200 + 1 400 mm"],
      ["Pneumatiques", "12.00R20 (10 pneus)"],
      ["Réservoir", "400 L, aluminium"],
    ],
  },
  {
    id: "zz4257n3241w",
    brand: AUTRES,
    name: "HOWO ZZ4257N3241W",
    group: "6×4 · 336 ch · Euro II",
    aliases: ["ZZ4257N3241W", "N3241W", "336", "6x4"],
    images: [SB, ...CLASSIQUE.filter((i) => i !== SB)],
    videos: [],
    note: NOTE + " Ce tracteur a la même carrosserie que le HOWO 371 : les photos montrent cette famille de tracteurs.",
    desc: "Tracteur HOWO 6×4 Euro II de la même famille que le HOWO 371, avec un moteur WD615.69 de 336 ch. Une version économique et robuste pour les charges moyennes.",
    specs: [
      ["Code constructeur", "ZZ4257N3241W"],
      ["Configuration", "6×4, PTAC 25 t"],
      ["Moteur", "Sinotruk WD615.69 9,7 L, 336 ch (247 kW)"],
      ["Norme antipollution", "Euro II"],
      ["Cabine", "HW76 longue, une couchette, climatisation"],
      ["Boîte de vitesses", "Sinotruk HW, 10 vitesses avant et 2 arrière"],
      ["Essieu avant", "HF7 ou HF9"],
      ["Pont arrière", "Réduction simple, rapports 3,93 à 5,73"],
      ["Empattement", "3 200 + 1 400 mm"],
      ["Pneumatiques", "11.00-20 (option 12.00-20 ou 12.00R20)"],
      ["Réservoir", "400 L, aluminium"],
    ],
  },
  {
    id: "zz4257v324hd1h",
    brand: AUTRES,
    name: "HOWO T7H ZZ4257V324HD1H",
    group: "6×4 · 404 à 544 ch · cabine haute",
    aliases: ["ZZ4257V324HD1H", "T7H", "cabine haute", "6x4"],
    images: T7H_PHOTOS,
    videos: [],
    note: NOTE,
    desc: "Tracteur haut de gamme HOWO T7H à cabine haute, avec moteur MC11 ou MC13 de technologie MAN. Confort de conduite, faible consommation et forte puissance pour le transport longue distance.",
    specs: [
      ["Code constructeur", "ZZ4257V324HD1H"],
      ["Configuration", "6×4, PTAC 25 t"],
      ["Moteur", "Sinotruk MC11 10,5 L (404 ou 445 ch) ou MC13 12,4 L (484 ou 544 ch)"],
      ["Norme antipollution", "Euro IV"],
      ["Cabine", "Cabine haute T7H avec couchette"],
      ["Poids à vide", "9,2 à 10 t"],
      ["Masse de la semi-remorque", "38,7 à 39,6 t"],
      ["Empattement", "3 225 + 1 350 mm ou 3 200 + 1 400 mm"],
      ["Longueur", "6,99 m"],
      ["Hauteur", HAUTEUR_A],
      ["Pneumatiques", "10 pneus : 12.00R20, 295/80R22.5, 315/80R22.5 ou 12R22.5"],
      ["Vitesse maximale", "101 km/h (80 km/h avec limiteur)"],
    ],
  },
  {
    id: "zz4187",
    brand: AUTRES,
    name: "HOWO ZZ4187 (4×2)",
    group: "4×2 · 339 à 379 ch · tracteur plus léger",
    aliases: ["ZZ4187", "ZZ4187N3517P1H", "ZZ4187N3517P1B", "4x2"],
    images: QUATRE_DEUX,
    videos: [],
    note: NOTE,
    desc: "Tracteur HOWO 4×2, plus léger et plus économique que le 6×4. Idéal pour les semi-remorques de charge moyenne, la distribution et les trajets sur bonne route.",
    specs: [
      ["Codes constructeur", "ZZ4187N3517P1H, ZZ4187N3517P1B"],
      ["Configuration", "4×2 (1 essieu moteur), PTAC 18 t"],
      ["Moteur", "Diesel Sinotruk D10 9,7 L ou D12 11,6 L : 339 à 379 ch"],
      ["Norme antipollution", "Euro IV"],
      ["Poids à vide", "6,8 à 7,1 t"],
      ["Masse de la semi-remorque", "34,7 à 35 t"],
      ["Charge sur sellette", "10,8 à 11,1 t"],
      ["Empattement", "3 500 ou 3 600 mm"],
      ["Longueur", "6,16 à 6,26 m"],
      ["Hauteur", HAUTEUR_A],
      ["Pneumatiques", "6 pneus : 11.00R20 ou 12.00R20"],
      ["Vitesse maximale", "91 à 101 km/h"],
    ],
  },
];

export const VEHICLES = [...V, ...N, ...M, ...AUTRES_LIST].map((v) => ({
  youtube: [],
  links3d: [],
  docs: [],
  ...v,
}));
