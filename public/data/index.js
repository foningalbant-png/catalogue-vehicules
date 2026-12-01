import gwm from "./gwm.js";
import byd from "./byd.js";
import jmc from "./jmc.js";
import { YOUTUBE, LINKS_3D } from "./extras.js";

// Ordre d'affichage identique à la liste reçue
export const BRANDS = ["Haval / GWM", "BYD", "JMC"];

export const VEHICLES = [...gwm, ...byd, ...jmc].map((v) => ({
  videos: [],
  ...v,
  youtube: YOUTUBE[v.id] || [],
  links3d: LINKS_3D[v.id] || [],
}));
