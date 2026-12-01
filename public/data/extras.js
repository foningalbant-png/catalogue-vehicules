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

// Vidéos officielles supplémentaires (fichiers MP4 des sites des constructeurs)
const ZA = "https://www.gwm.co.za/content/dam/gwm/pages/za/en/home/hero/";
const BR = "https://www.gwmmotors.com.br/content/dam/gwm/pages/br/pt/models/";
const TH = "https://www.gwm.co.th/content/dam/gwm/pages/th/en/model/";
const BYD = "https://www.byd.com/material/byd-site/";
const BYD_EU = "https://www.byd.com/material/__EU/byd-site/eu-v3/model/";
const JV = "https://omo-oss-video110.thefastvideo.com/portal-saas/pg2024091816575240554/cms/vedio/";
const mp4 = (title, url) => ({ type: "mp4", title, url });

export const EXTRA_MP4 = {
  "haval-h6": [mp4("Film officiel Haval H6 HEV", BR + "hev-2/video-haval-h6-hev2-flex-gwm.mp4")],
  "haval-h9": [
    mp4("Film officiel Haval H9", BR + "haval-h9-selection/gwm-h9-selection.mp4"),
    mp4("Haval H9 : intérieur (officiel)", BR + "haval-h9/my27/haval-h9-interna.mp4"),
    mp4("Haval H9 : intérieur, vue détaillée (officiel)", BR + "haval-h9/videos/haval-h9-interior-compress.mp4"),
  ],
  "gwm-tank-300": [
    mp4("Tank 300 : vue 360° côté droit (officiel)", BR + "tank-300/videos/min-tank-360-direita-hybr.mp4"),
    mp4("Tank 300 : vue 360° côté gauche (officiel)", BR + "tank-300/videos/min-tank-360-esquerda-hybr.mp4"),
    mp4("Film officiel Tank 300 hybride", BR + "tank-300/video-tank-300-direita-hybr.mp4"),
    mp4("Film officiel Tank 300 diesel", TH + "tank-300-diesel/tank300-video-d.mp4"),
  ],
  "gwm-poer": [
    mp4("Film officiel GWM P300 / Poer", ZA + "p300-pc.mp4"),
    mp4("Film officiel GWM P300 / Poer (2)", ZA + "p300-kv-pc.mp4"),
    mp4("Film officiel GWM Poer P30", BR + "poer-p30-pro/video/poer-p30-pro.mp4"),
  ],
  "byd-song-plus-dmi": [mp4("Film officiel BYD Song Plus Premium DM-i", BYD + "br/product/song-plus-premium/byd-song-plus-premium.mp4")],
  "byd-sealion-6-dmi": [
    mp4("Film officiel BYD Sealion 6 DM-i", BYD + "hk/product/sealion6/EN-DMI.mp4"),
    mp4("Vidéo promotionnelle BYD Sealion 6", BYD + "za/product/sealion-6/video/sealion-6-promo.mp4"),
    mp4("Sealion 6 DM-i (Seal U DM-i) : présentation officielle", BYD_EU + "sealu-dm-i/pc/herobanner/bc-1.mp4"),
    mp4("Sealion 6 DM-i : technologie (officiel)", BYD_EU + "sealu-dm-i/pc/tech/bc-1.mp4"),
    mp4("Sealion 6 DM-i : performances (officiel)", BYD_EU + "sealu-dm-i/pc/performance/bc-1.mp4"),
  ],
  "byd-dolphin": [
    mp4("Film officiel BYD Dolphin", BYD_EU + "dolphin/pc/herobanner/bc-1.mp4"),
    mp4("BYD Dolphin : extérieur (officiel)", BYD + "br/product/byd-dolphin/exterior/BYD-Dolphin-2.mp4"),
  ],
  "jmc-vigus-plus": [mp4("Vidéo officielle Vigus Plus (2)", JV + "9d5b1659-03fe-4891-b6c7-e04b46485506.mp4")],
  "jmc-grand-avenue": [
    mp4("Vidéo officielle Grand Avenue (2)", JV + "99a72987-1c56-499d-82ed-24b22694df66.mp4"),
    mp4("Vidéo officielle Grand Avenue Pro (2)", JV + "f8fd0fde-fc53-4c59-8611-8cca1d97007c.mp4"),
    mp4("Vidéo officielle Grand Avenue Plus (2)", JV + "68410c89-72cf-411b-b028-cb6dabb9c2a2.mp4"),
  ],
  "jmc-baodian": [mp4("Vidéo officielle All New Vigus (2)", JV + "44547a0f-eb3d-49f4-8933-acfab45752b4.mp4")],
  "jmc-touring": [mp4("Vidéo officielle Touring (2)", JV + "df91a57e-bfcf-4e38-9548-692374541375.mp4")],
  "jmc-carrying": [mp4("Film officiel All New Carrying Plus", "https://v4.cecdn.yun300.cn/100001_2106245099/" + encodeURIComponent("allnewcarryingplus网页视频codec") + ".mp4")],
};
