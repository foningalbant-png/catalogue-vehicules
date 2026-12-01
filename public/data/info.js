// Description courte et caractéristiques principales de chaque véhicule
// (les valeurs peuvent varier selon le pays et la version)
export const INFO = {
  "haval-jolion": {
    desc: "SUV compact familial de Haval, apprécié pour son design moderne, son équipement technologique et son excellent rapport qualité-prix. Disponible en essence et en hybride (HEV).",
    specs: [
      ["Type", "SUV compact, 5 places"],
      ["Motorisations", "1.5 turbo essence, ou 1.5 hybride HEV (moteur essence + moteur électrique)"],
      ["Transmission", "Automatique à double embrayage (essence), boîte hybride dédiée (HEV)"],
      ["Transmission aux roues", "Traction avant"],
      ["Points forts", "Grand écran tactile, aides à la conduite, faible consommation en version hybride"],
    ],
  },
  "haval-h6": {
    desc: "SUV familial de taille moyenne, modèle phare et meilleure vente de Haval. Nouvelle génération au design affiné, très bien équipée en technologie et en confort.",
    specs: [
      ["Type", "SUV familial, 5 places"],
      ["Motorisations", "Essence turbo, hybride HEV ou hybride rechargeable PHEV selon les marchés"],
      ["Transmission", "Automatique"],
      ["Transmission aux roues", "Traction avant ou intégrale selon version"],
      ["Points forts", "Phares LED, hayon électrique, sièges ventilés, écran central, recharge sans fil, aide au stationnement"],
    ],
  },
  "haval-h9": {
    desc: "Grand SUV 7 places sur châssis échelle, pensé pour la famille et le tout-terrain. Allie confort haut de gamme, espace intérieur et vraies capacités 4x4.",
    specs: [
      ["Type", "Grand SUV tout-terrain, 7 places"],
      ["Moteur", "2.0 turbo (essence ou diesel selon les marchés)"],
      ["Transmission", "Automatique 8 rapports"],
      ["Transmission aux roues", "4x4 avec modes tout-terrain"],
      ["Points forts", "Châssis échelle, sièges ventilés et chauffants, régulateur adaptatif, caméra 360°"],
    ],
  },
  "gwm-tank-300": {
    desc: "SUV tout-terrain iconique de la marque Tank (GWM), au style rétro et robuste. Conçu pour les pistes difficiles tout en offrant un intérieur moderne et luxueux.",
    specs: [
      ["Type", "SUV tout-terrain, 5 places, châssis échelle"],
      ["Motorisations", "2.0 turbo essence, 2.4 turbo diesel (135 kW, 480 Nm) ou hybride selon les marchés"],
      ["Transmission", "Automatique 8 rapports"],
      ["Transmission aux roues", "4x4"],
      ["Points forts", "3 blocages de différentiel, Tank Turn (demi-tour sur place), mode Creeping, 9 modes de conduite, son Infinity"],
    ],
  },
  "gwm-tank-500": {
    desc: "Grand SUV tout-terrain de luxe 7 places de la marque Tank (GWM). Moteur puissant, finitions haut de gamme et grande capacité de franchissement.",
    specs: [
      ["Type", "Grand SUV tout-terrain de luxe, 7 places"],
      ["Motorisations", "3.0 V6 biturbo essence, 3.0 turbo diesel (170 kW, 620 Nm) ou hybride selon les marchés"],
      ["Transmission", "Automatique 9 rapports"],
      ["Transmission aux roues", "4x4 intelligent nouvelle génération"],
      ["Points forts", "Sièges en cuir Nappa avec massage, toit panoramique, 12 haut-parleurs Infinity, marchepieds électriques"],
    ],
  },
  "gwm-poer": {
    desc: "Pick-up double cabine de GWM (aussi connu sous les noms Cannon ou P-Series selon les pays). Robuste pour le travail, confortable comme un SUV à l'intérieur.",
    specs: [
      ["Type", "Pick-up double cabine, 5 places"],
      ["Moteur", "2.0 turbo essence ou diesel selon les marchés"],
      ["Transmission", "Automatique 8 rapports"],
      ["Transmission aux roues", "2 roues ou 4 roues motrices intelligentes (2WD / 4WD)"],
      ["Points forts", "Châssis échelle haute résistance, caméra 360°, écran 9 pouces, sièges cuir chauffants, démarrage sans clé"],
    ],
  },
  "byd-song-plus-dmi": {
    desc: "SUV familial hybride rechargeable de BYD au design inspiré de l'océan. Très économe grâce à la technologie DM-i et à la batterie Blade.",
    specs: [
      ["Type", "SUV familial hybride rechargeable, 5 places"],
      ["Motorisation", "Système hybride DM-i (moteur 1.5 + moteur électrique), batterie Blade"],
      ["Autonomie combinée", "Jusqu'à 970 km (NEDC, version traction)"],
      ["Consommation", "5,1 L/100 km (NEDC, version traction)"],
      ["Points forts", "Jantes 19 pouces, caméra 360°, recharge sans fil, prise V2L (alimentation d'appareils)"],
    ],
  },
  "byd-sealion-6-dmi": {
    desc: "SUV familial hybride rechargeable de BYD, noté 5 étoiles Euro NCAP. Combine conduite électrique au quotidien et très grande autonomie pour les longs trajets.",
    specs: [
      ["Type", "SUV familial hybride rechargeable, 5 places"],
      ["Motorisation", "Système hybride DM-i, batterie Blade"],
      ["Consommation", "À partir de 5,5 L/100 km"],
      ["Autonomie combinée", "Jusqu'à 1 080 km (WLTP)"],
      ["Points forts", "Accès sans clé NFC, recharge sans fil, mises à jour à distance, 5 étoiles Euro NCAP"],
    ],
  },
  "byd-shark-6": {
    desc: "Premier pick-up hybride rechargeable de BYD, sur plateforme DMO. Très puissant et économe, il associe capacités tout-terrain et technologie avancée.",
    specs: [
      ["Type", "Pick-up double cabine hybride rechargeable, 5 places"],
      ["Motorisation", "1.5 turbo + moteurs électriques, 321 kW et 650 Nm cumulés"],
      ["Transmission aux roues", "4 roues motrices"],
      ["Performances", "0 à 100 km/h en 5,7 s"],
      ["Remorquage", "2 500 kg (freiné)"],
      ["Points forts", "Suspensions à double triangulation avant et arrière, affichage tête haute, modes Boue, Sable et Neige"],
    ],
  },
  "byd-atto-3": {
    desc: "SUV compact 100 % électrique de BYD, au design intérieur original et très bien équipé. L'un des modèles électriques les plus vendus de la marque.",
    specs: [
      ["Type", "SUV compact 100 % électrique, 5 places"],
      ["Batterie", "Batterie Blade (LFP)"],
      ["Puissance", "Environ 150 kW selon version"],
      ["Transmission aux roues", "Traction avant"],
      ["Points forts", "Écran rotatif, toit panoramique, 5 étoiles Euro NCAP, recharge rapide"],
    ],
  },
  "byd-dolphin": {
    desc: "Citadine compacte 100 % électrique de BYD, agile et polyvalente. Idéale pour la ville, avec un intérieur spacieux pour sa taille.",
    specs: [
      ["Type", "Compacte 5 portes 100 % électrique, 5 places"],
      ["Batterie", "Batterie Blade (LFP), plusieurs capacités selon version"],
      ["Transmission aux roues", "Traction avant"],
      ["Points forts", "Écran rotatif, pompe à chaleur, recharge rapide, 5 étoiles Euro NCAP"],
    ],
  },
  "byd-seal": {
    desc: "Berline sportive 100 % électrique de BYD, dynamique et technologique. Batterie intégrée à la carrosserie (CTB) pour plus de rigidité et de sécurité.",
    specs: [
      ["Type", "Berline 100 % électrique, 5 places"],
      ["Batterie", "Batterie Blade intégrée à la carrosserie (CTB)"],
      ["Transmission aux roues", "Propulsion ou intégrale selon version"],
      ["Technologie", "Contrôle intelligent du couple iTAC"],
      ["Points forts", "Écran rotatif, toit en verre, 5 étoiles Euro NCAP"],
    ],
  },
  "jmc-vigus-plus": {
    desc: "Pick-up double cabine de JMC, nouvelle génération plus robuste et mieux équipée. Pensé pour le travail comme pour un usage quotidien.",
    specs: [
      ["Type", "Pick-up double cabine, 5 places"],
      ["Moteur", "2.5 diesel"],
      ["Transmission aux roues", "4x2 ou 4x4 selon version"],
      ["Points forts", "Design moderne, confort intérieur amélioré, robustesse éprouvée"],
    ],
  },
  "jmc-vigus-pro": {
    desc: "Pick-up 4x4 diesel haut de gamme de la gamme Vigus, avec mécanique d'origine Ford et boîte ZF.",
    specs: [
      ["Type", "Pick-up double cabine 4x4, 5 places"],
      ["Moteur", "2.0 TDCi diesel, 141 ch, 340 Nm"],
      ["Transmission", "Automatique ZF 8 rapports"],
      ["Transmission aux roues", "4x4 BorgWarner"],
      ["Points forts", "Écran tactile 8 pouces, palettes au volant, régulateur de vitesse, rétroviseurs électriques chauffants"],
    ],
  },
  "jmc-grand-avenue": {
    desc: "Pick-up phare de JMC, le plus grand de sa catégorie, aussi appelé Dadao. Existe en versions Grand Avenue, Grand Avenue Pro et Grand Avenue Plus.",
    specs: [
      ["Type", "Grand pick-up double cabine, 5 places"],
      ["Moteur", "Mécanique d'origine Ford, essence ou diesel selon les marchés"],
      ["Transmission", "Automatique 8 rapports"],
      ["Transmission aux roues", "4x4 BorgWarner avec blocage de différentiel arrière"],
      ["Franchissement", "245 mm de garde au sol, 800 mm de passage à gué"],
    ],
  },
  "jmc-baodian": {
    desc: "Pick-up d'entrée de gamme de JMC. La génération actuelle (Baodian III, depuis 2025) est vendue à l'export sous le nom « All New Vigus », avec une face avant inspirée du Grand Avenue.",
    specs: [
      ["Type", "Pick-up, simple ou double cabine"],
      ["Moteur", "2.5 diesel"],
      ["Transmission aux roues", "4x2 ou 4x4 selon version"],
      ["Points forts", "Robuste et économique, adapté au travail"],
    ],
  },
  "jmc-touring": {
    desc: "Fourgon et minibus de JMC (All New Touring), pour le transport de marchandises ou de passagers. Existe aussi en version électrique.",
    specs: [
      ["Type", "Fourgon tôlé ou minibus (jusqu'à 17 + 1 places selon version)"],
      ["Moteur", "Diesel, ou électrique (Touring EV)"],
      ["Longueurs", "Plusieurs longueurs disponibles"],
      ["Points forts", "Grand volume de chargement, confort de conduite, consommation maîtrisée"],
    ],
  },
  "jmc-carrying": {
    desc: "Camion léger de JMC, modèle actuel « All New Carrying Plus ». Pensé pour la logistique et la livraison, avec une cabine spacieuse et une bonne capacité de charge.",
    specs: [
      ["Type", "Camion léger (jusqu'à environ 4 tonnes)"],
      ["Carrosseries", "Plateau ridelles, benne ou fourgon"],
      ["Empattements", "2 800 mm ou 3 360 mm"],
      ["Cabines", "Largeur 1 880 mm ou 2 050 mm"],
      ["Points forts", "Économie de carburant, sécurité renforcée, fiabilité"],
    ],
  },
};
