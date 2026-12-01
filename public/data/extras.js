// Vidéos YouTube vérifiées (chaînes officielles des constructeurs en premier)
const yt = (id, title) => ({ id, title });

export const YOUTUBE = {
  "haval-jolion": [yt("oVjqG8vj96Y", "Meet the GWM HAVAL JOLION FL (GWM)"), yt("XNCw0rLRJHE", "Haval Jolion : essai complet")],
  "haval-h6": [yt("mPJYa6cyaFc", "Haval H6 Hybrid (GWM Australie)"), yt("egZ6NgnsEiA", "Haval H6 : extérieur et intérieur")],
  "haval-h9": [yt("cBDJpRbSDds", "Haval H9 (GWM Brésil)"), yt("zlbm-hBN7UU", "Haval H9 : visite complète"), yt("C-ekIlg5mTY", "Haval H9 4x4 : essai complet")],
  "gwm-tank-300": [yt("Hgmf_yrymKg", "Nouveau GWM Tank 300 (GWM Global)"), yt("0107RMTMwJ4", "GWM Tank 300 (GWM Australie)"), yt("d2lus7XULWY", "GWM Tank 300, expédition polaire (GWM Australie)")],
  "gwm-tank-500": [yt("zlDJCh8B65A", "GWM Tank 500 Diesel (GWM Global)"), yt("snqJJsUQ2UA", "GWM Tank 500 diesel 3.0 (GWM Australie)"), yt("VHlkl11RG_Q", "GWM Tank 500 hybride rechargeable (GWM Australie)")],
  "gwm-poer": [yt("KtdnblzgbnQ", "GWM Cannon / Poer (GWM Australie)"), yt("vysTW046pz8", "GWM présente le Poer au SIAM"), yt("z_49znfK2kk", "GWM Poer : extérieur et intérieur")],
  "byd-song-plus-dmi": [yt("Nj707cyJ80o", "BYD Song Plus (BYD officiel)"), yt("pR8Fuf3W6_A", "BYD Song Plus DM-i (BYD Jamaïque)"), yt("5aYq8GlQDrc", "BYD Song Plus DM-i : visite complète")],
  "byd-sealion-6-dmi": [yt("pTuOUwQa-FA", "BYD Sealion 6 (BYD Afrique du Sud)"), yt("AHXBwSo9Xsk", "BYD Sealion 6 (BYD Australie)"), yt("Lyuh-gmblzo", "BYD Sealion 6 DM-i : visite complète")],
  "byd-shark-6": [yt("mseiD47Zc9w", "BYD Shark (BYD Global)"), yt("pV2jMcQgblQ", "BYD Shark 6 (BYD Australie)"), yt("0wwpgM-JqQk", "BYD Shark 6, technologie DMO (BYD Australie)")],
  "byd-atto-3": [yt("YolSvZPMW0c", "BYD Atto 3 (BYD officiel)"), yt("S9RzIFKYwUk", "BYD Atto 3 : visite complète 4K"), yt("LcXiZLT1YVg", "BYD Atto 3 : extérieur et intérieur")],
  "byd-dolphin": [yt("PufBQE8VB3g", "BYD Dolphin Overview (BYD Europe)"), yt("hqWohB2F9J8", "BYD Dolphin : visite complète"), yt("rpTQIn6L93U", "BYD Dolphin : extérieur et intérieur")],
  "byd-seal": [yt("50PU-cQx7j0", "BYD Seal (BYD Global)"), yt("heXMDCoPjHA", "BYD Seal, film de présentation"), yt("IJIs8IFb4E0", "BYD Seal : extérieur et intérieur")],
  "jmc-vigus-plus": [yt("M6Pa7McqBvk", "All New Vigus Plus Overview (JMC)"), yt("1W1vPENjRYg", "JMC Vigus Plus 4x4 : visite")],
  "jmc-vigus-pro": [yt("0guHRX1Jopg", "JMC Vigus Pro 2.0 Turbo Diesel : présentation"), yt("YoebY5H24Po", "JMC Vigus Pro : visite"), yt("lgC4wIh3mo4", "JMC Vigus Pro 4x4 : essai complet")],
  "jmc-grand-avenue": [yt("fUdH89rwrsw", "JMC Grand Avenue Pickup (JMC)"), yt("58wzrEVOGro", "GO JMC, Grand Avenue (JMC)"), yt("DRK9vfm440s", "Grand Avenue Pro Overview (JMC)"), yt("M_rawZV2UjA", "Grand Avenue Plus Overview (JMC)"), yt("P_L52YMF8mQ", "JMC Grand Avenue : extérieur et intérieur")],
  "jmc-baodian": [yt("9nj1jlSTMPA", "All New Vigus Overview (JMC)"), yt("E9QGXdz1JBc", "Lancement mondial du All New Vigus (JMC)")],
  "jmc-touring": [yt("pTgF9IFoc44", "All New Touring Overview (JMC)"), yt("CdGaNpWYVu0", "JMC Touring : essai")],
  "jmc-carrying": [yt("aHpUOSUvDvY", "JMC All New Carrying Plus (JMC)"), yt("DoieNMgvE8E", "JMC All New Carrying Plus : présentation (JMC)")],
};

// Configurateurs 3D officiels (couleurs, vues à 360°)
export const LINKS_3D = {
  "haval-jolion": [{ title: "Configurateur 3D Haval Jolion (couleurs et versions)", url: "https://www.gwmanz.com/au/config/haval-jolion/" }],
  "gwm-tank-500": [{ title: "Configurateur 3D GWM Tank 500", url: "https://www.gwmanz.com/au/config/tank-500/" }],
};

// Vidéos officielles supplémentaires (fichiers MP4 des constructeurs)
const ZA = "https://www.gwm.co.za/content/dam/gwm/pages/za/en/home/hero/";
export const EXTRA_MP4 = {
  "gwm-poer": [
    { type: "mp4", title: "Film officiel GWM P300 / Poer", url: ZA + "p300-pc.mp4" },
    { type: "mp4", title: "Film officiel GWM P300 / Poer (2)", url: ZA + "p300-kv-pc.mp4" },
  ],
};
