import gwm from "./gwm.js";
import byd from "./byd.js";
import jmc from "./jmc.js";
import { YOUTUBE, LINKS_3D, EXTRA_MP4 } from "./extras.js";
import { INFO } from "./info.js";
import { SINOTRUK, CARROSSERIES } from "./sinotruk.js";

// Ordre d'affichage identique à la liste reçue
export const BRANDS = ["Haval / GWM", "BYD", "JMC", "SINOTRUK / HOWO", "Carrosseries et applications"];

export const VEHICLES = [...gwm, ...byd, ...jmc, ...SINOTRUK, ...CARROSSERIES].map((v) => ({
  ...v,
  videos: [...(EXTRA_MP4[v.id] || []), ...(v.videos || [])],
  youtube: YOUTUBE[v.id] || [],
  links3d: LINKS_3D[v.id] || [],
  docs: v.docs || [],
  desc: INFO[v.id]?.desc || "",
  specs: INFO[v.id]?.specs || [],
}));
