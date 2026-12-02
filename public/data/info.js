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

  // SINOTRUK / HOWO
  "bolden-s6": {
    desc: "Pick-up Sinotruk BOLDEN, version utilitaire (commerciale) de la gamme. Robuste et simple, pensé pour le travail, avec suspension arrière à lames.",
    specs: [
      ["Type", "Pick-up double cabine, version commerciale"],
      ["Moteur", "Weichai WP2H 2.0 turbo diesel, 140 kW (environ 177 ch), 410 à 420 Nm"],
      ["Transmission", "Manuelle ou automatique 8 rapports selon version"],
      ["Transmission aux roues", "4x4 enclenchable avec réducteur selon version"],
      ["Longueur", "5 365 mm (empattement court) ou 5 645 mm (empattement long)"],
    ],
  },
  "bolden-s7": {
    desc: "Pick-up Sinotruk BOLDEN, version passagers (urbaine) : plus confortable et mieux équipée, pour un usage mixte travail et famille.",
    specs: [
      ["Type", "Pick-up double cabine, version passagers"],
      ["Moteur", "Weichai WP2H 2.0 turbo diesel, 140 kW (environ 177 ch)"],
      ["Transmission", "Automatique 8 rapports"],
      ["Charge utile", "Jusqu'à 1 050 kg"],
      ["Points forts", "Caméra 360°, système « capot transparent », double écran 12,3 pouces, isolation phonique renforcée"],
    ],
  },
  "bolden-s9": {
    desc: "Pick-up Sinotruk BOLDEN, version tout-terrain : la plus aventurière de la gamme, avec équipements de franchissement d'origine.",
    specs: [
      ["Type", "Pick-up double cabine tout-terrain"],
      ["Moteur", "Weichai WP2H 2.0 turbo diesel, 140 kW (environ 177 ch)"],
      ["Transmission aux roues", "4x4 BorgWarner, 3 blocages de différentiel, 6 modes tout-terrain"],
      ["Équipements", "Treuil 12 500 livres, amortisseurs à azote K-MAN, snorkel"],
      ["Longueur", "5 400 mm"],
    ],
  },
  "howo-t3s": {
    desc: "Camion léger HOWO pour la livraison urbaine et la distribution régionale. Économique, maniable et fiable au quotidien.",
    specs: [
      ["Type", "Camion léger 4x2"],
      ["Moteur", "Diesel, jusqu'à 150 ch selon version"],
      ["Freinage", "Hydraulique à tambours (selon version)"],
      ["Carrosseries", "Plateau, benne, fourgon selon besoin"],
      ["Points forts", "Faible coût d'exploitation, cabine confortable, maniabilité en ville"],
    ],
  },
  "howo-t3m": {
    desc: "Camion léger HOWO un peu plus costaud que le T3S, pour la livraison urbaine et la distribution régionale, avec freinage pneumatique.",
    specs: [
      ["Type", "Camion léger 4x2"],
      ["Moteur", "Diesel économe en carburant"],
      ["Freinage", "Pneumatique double circuit"],
      ["Usages", "Agriculture, commerce, logistique, distribution"],
    ],
  },
  "howo-tx-4x2": {
    desc: "HOWO TX en version 4x2 : porteur ou tracteur polyvalent pour la distribution régionale et le transport de charges moyennes.",
    specs: [
      ["Gamme", "HOWO-TX (technologie dérivée de MAN)"],
      ["Configuration", "4x2"],
      ["Carrosseries", "Plateau, fourgon, tracteur"],
      ["Moteur", "Diesel Sinotruk MC, puissance selon version"],
    ],
  },
  "howo-tx-6x2": {
    desc: "HOWO TX en version 6x2 : trois essieux dont un moteur, pour plus de charge utile avec une consommation maîtrisée.",
    specs: [
      ["Gamme", "HOWO-TX"],
      ["Configuration", "6x2"],
      ["Usages", "Transport de marchandises sur route"],
    ],
  },
  "howo-tx-6x4": {
    desc: "HOWO TX 6x4 : best-seller polyvalent de Sinotruk, en benne, tracteur ou porteur. Robuste pour les chantiers comme pour la route.",
    specs: [
      ["Gamme", "HOWO-TX"],
      ["Configuration", "6x4 (10 roues)"],
      ["Carrosseries", "Benne, tracteur routier, plateau, malaxeur"],
      ["Moteur", "Diesel Sinotruk, par exemple MC11 430 ch en tracteur"],
    ],
  },
  "howo-tx-8x4": {
    desc: "HOWO TX 8x4 : porteur lourd à quatre essieux (12 roues) pour les bennes de chantier et les gros plateaux.",
    specs: [
      ["Gamme", "HOWO-TX / TX7"],
      ["Configuration", "8x4 (12 roues)"],
      ["Carrosseries", "Benne, plateau, malaxeur"],
      ["Usages", "Chantiers, carrières, gros volumes"],
    ],
  },
  "howo-nx-6x4": {
    desc: "HOWO NX 6x4 : gamme lourde très économique de Sinotruk, appréciée en Afrique pour sa robustesse et son rapport qualité-prix.",
    specs: [
      ["Gamme", "HOWO-NX"],
      ["Configuration", "6x4 (10 roues)"],
      ["Carrosseries", "Benne, tracteur routier, plateau, malaxeur"],
      ["Points forts", "Coût d'achat maîtrisé, mécanique simple et éprouvée"],
    ],
  },
  "howo-nx-8x4": {
    desc: "HOWO NX 8x4 : porteur lourd à quatre essieux de la gamme NX, pour les bennes et les plateaux de grande capacité.",
    specs: [
      ["Gamme", "HOWO-NX"],
      ["Configuration", "8x4 (12 roues)"],
      ["Carrosseries", "Benne, plateau"],
    ],
  },
  "howo-t7h-4x2": {
    desc: "HOWO T7H 4x2 : tracteur routier haut de gamme pour le transport longue distance, avec cabine spacieuse et technologie MAN.",
    specs: [
      ["Gamme", "HOWO-T7H (moteur et essieux technologie MAN)"],
      ["Configuration", "4x2"],
      ["Usage", "Tracteur routier longue distance"],
    ],
  },
  "howo-t7h-6x4": {
    desc: "HOWO T7H 6x4 : tracteur ou porteur lourd haut de gamme, pour la longue distance et les applications exigeantes.",
    specs: [
      ["Gamme", "HOWO-T7H (moteur et essieux technologie MAN)"],
      ["Configuration", "6x4 (10 roues)"],
      ["Carrosseries", "Tracteur routier, benne, malaxeur"],
      ["Poids total roulant", "Environ 40 tonnes en tracteur"],
    ],
  },
  "howo-t7s-6x4": {
    desc: "HOWO T7S 6x4 : nouvelle génération HOWO, stable et fiable, disponible en benne, fourgon et tracteur.",
    specs: [
      ["Gamme", "HOWO-T7S"],
      ["Configuration", "6x4 (10 roues)"],
      ["Carrosseries", "Benne, fourgon à ailes, tracteur"],
    ],
  },
  "howo-max-6x4": {
    desc: "HOWO MAX 6x4 : tracteur et porteur haut de gamme très économique, pensé pour le transport longue distance.",
    specs: [
      ["Gamme", "HOWO-MAX"],
      ["Configuration", "6x4 (10 roues)"],
      ["Moteur", "Diesel ou gaz naturel selon version, jusqu'à environ 560 ch"],
      ["Usage", "Tracteur routier longue distance"],
    ],
  },
  "howo-max-8x4": {
    desc: "HOWO MAX 8x4 : porteur lourd de la gamme MAX, pour les plateaux et fourgons de grande capacité.",
    specs: [
      ["Gamme", "HOWO-MAX"],
      ["Configuration", "8x4 (12 roues)"],
      ["Carrosseries", "Plateau, fourgon"],
    ],
  },
  "carrosserie-tracteur": { desc: "Tête de tracteur pour semi-remorques : transport routier longue distance, conteneurs, citernes ou porte-engins.", specs: [["Modèles HOWO", "TX, NX, T7H, MAX (4x2 et 6x4)"]] },
  "carrosserie-benne": { desc: "Camion benne (tipper) pour les chantiers, carrières et mines : chargement et déversement de sable, gravier, terre.", specs: [["Modèles HOWO", "TX, NX, T7H, T7S (6x4 et 8x4)"]] },
  "carrosserie-plateau": { desc: "Camion plateau à ridelles pour le transport de marchandises générales, matériaux et sacs.", specs: [["Modèles HOWO", "T3S, T3M, TX, NX, MAX"]] },
  "carrosserie-porte-conteneurs": { desc: "Ensemble tracteur et semi-remorque plateau équipée de verrous pour le transport de conteneurs 20 et 40 pieds.", specs: [["Tracteurs HOWO", "TX, NX, T7H, MAX"]] },
  "carrosserie-citerne": { desc: "Camions et semi-remorques citernes pour le transport d'eau, de carburant ou d'autres liquides.", specs: [["Usages", "Eau, carburant, bitume, produits liquides"]] },
  "carrosserie-malaxeur": { desc: "Camion malaxeur (toupie) pour le transport du béton prêt à l'emploi.", specs: [["Modèles HOWO", "T7H, TX, NX (6x4 et 8x4)"]] },
  "carrosserie-grue": { desc: "Camion équipé d'une grue auxiliaire pour charger et décharger lui-même les matériaux lourds.", specs: [["Usages", "BTP, matériaux, levage sur site"]] },
  "carrosserie-frigorifique": { desc: "Camion à caisse isotherme et groupe froid pour les produits frais et surgelés.", specs: [["Usages", "Chaîne du froid, alimentation, pharmacie"]] },
  "carrosserie-fourgon": { desc: "Camion à caisse fermée (fourgon ou fourgon à ailes) pour protéger les marchandises pendant le transport.", specs: [["Modèles HOWO", "T3S, T3M, TX, T7S"]] },
  "carrosserie-porte-engins": { desc: "Tracteur avec semi-remorque surbaissée pour transporter engins de chantier et machines lourdes.", specs: [["Usages", "Pelles, bulldozers, machines industrielles"]] },
  "carrosserie-depannage": { desc: "Camion HOWO 6×4 équipé d'un bras de levage, de treuils hydrauliques et d'un dispositif de remorquage, pour secourir et évacuer voitures, camions et bus en panne ou accidentés.", specs: [["Châssis", "HOWO 6×4"], ["Moteur", "Diesel Sinotruk, environ 400 ch"], ["Équipement", "Flèche de levage, treuils hydrauliques, bras de remorquage"], ["Usages", "Dépannage routier, évacuation de poids lourds, assistance sur autoroute"]] },
  "carrosserie-bois": { desc: "Camion grumier HOWO 6×4 avec ranchers (montants) pour le transport de grumes et de bois long, conçu pour les pistes forestières et les longues distances.", specs: [["Châssis", "HOWO 6×4"], ["Moteur", "Diesel Sinotruk 371 ch (gamme 351 à 450 ch)"], ["Carrosserie", "Plateau à ranchers, attelage pour remorque"], ["Usages", "Exploitation forestière, scieries, transport de grumes"]] },
};
