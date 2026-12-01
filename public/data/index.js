import gwm from "./gwm.js";
import byd from "./byd.js";
import jmc from "./jmc.js";
import { YOUTUBE, LINKS_3D, EXTRA_MP4 } from "./extras.js";
import { INFO } from "./info.js";

// Ordre d'affichage identique à la liste reçue
export const BRANDS = ["Haval / GWM", "BYD", "JMC"];

export const VEHICLES = [...gwm, ...byd, ...jmc].map((v) => ({
  ...v,
  videos: [...(EXTRA_MP4[v.id] || []), ...(v.videos || [])],
  youtube: YOUTUBE[v.id] || [],
  links3d: LINKS_3D[v.id] || [],
  desc: INFO[v.id]?.desc || "",
  specs: INFO[v.id]?.specs || [],
}));
