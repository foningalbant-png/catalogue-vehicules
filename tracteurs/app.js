import { VEHICLES, BRANDS } from "./data/index.js";
import { downloadZip } from "./vendor/client-zip.js";

const app = document.getElementById("app");
const q = document.getElementById("q");
let brandFilter = "Tous";

// ---------- Outils ----------
const proxy = (url, name) =>
  "/api/file?url=" + encodeURIComponent(url) + (name ? "&name=" + encodeURIComponent(name) : "");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w]+/g, "_").replace(/^_|_$/g, "");

function ext(url, fallback = "jpg") {
  const m = decodeURIComponent(url.split("?")[0]).match(/\.(jpe?g|png|webp|mp4|mov)(?=$|\/|_)/i);
  return m ? m[1].toLowerCase().replace("jpeg", "jpg") : fallback;
}

function fileName(v, item, i) {
  const n = String(i + 1).padStart(2, "0");
  return `${slug(v.name)}_${n}_${slug(item.category || "video")}.${ext(item.url, item.type === "mp4" ? "mp4" : "jpg")}`;
}

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ");

function matches(v, term) {
  if (!term) return true;
  const hay = norm(v.name.replace(/×/g, "x") + " " + v.brand + " " + (v.group || "") + " " + (v.aliases || []).join(" "));
  return norm(term).split(" ").filter(Boolean).every((w) => hay.includes(w));
}

// Les serveurs JMC refusent l'affichage direct : on passe toujours par le relais
const needsProxy = (url) => /thefast(img|video)\.com/.test(url);

// Version allégée pour l'affichage (la version originale reste celle du téléchargement)
function view(url, width) {
  if (needsProxy(url)) return proxy(url);
  return "https://wsrv.nl/?url=" + encodeURIComponent(url) + "&w=" + width + "&q=80&output=webp";
}

// Miniature, puis relais si le service d'affichage échoue
function img(url, alt, width = 640) {
  return `<img src="${esc(view(url, width))}" alt="${esc(alt)}" loading="lazy" data-orig="${esc(url)}" referrerpolicy="no-referrer">`;
}
document.addEventListener("error", (e) => {
  const el = e.target;
  if (el.tagName !== "IMG" || !el.dataset.orig) return;
  if (!el.dataset.retried) {
    el.dataset.retried = "1";
    el.src = proxy(el.dataset.orig);
  } else {
    el.closest(".photo")?.classList.add("broken");
  }
}, true);

// ---------- Accueil ----------
function renderHome() {
  const term = q.value.trim();
  const list = VEHICLES.filter((v) => matches(v, term) && (brandFilter === "Tous" || (brandFilter === "Prioritaires" ? v.priority : v.brand === brandFilter)));

  const chips = ["Tous", ...(VEHICLES.some((x) => x.priority) ? ["Prioritaires"] : []), ...BRANDS]
    .map((b) => `<button class="chip ${b === brandFilter ? "on" : ""}" data-b="${esc(b)}">${esc(b)}</button>`).join("");

  let body = "";
  for (const brand of BRANDS) {
    const items = list.filter((v) => v.brand === brand);
    if (!items.length) continue;
    body += `<div class="brand-title">${esc(brand)}</div><div class="grid">` + items.map(card).join("") + `</div>`;
  }
  if (!list.length) body = `<p class="empty">Aucun véhicule ne correspond à « ${esc(term)} ».</p>`;

  app.innerHTML = `<div class="chips">${chips}</div>${body}`;
  app.querySelectorAll(".chip").forEach((c) => (c.onclick = () => { brandFilter = c.dataset.b; renderHome(); }));
}

function card(v) {
  const cover = v.images[0];
  const nbV = v.videos.length + v.youtube.length;
  return `<a class="card" href="#/${v.id}">
    <div class="ph">${cover ? img(cover.preview || cover.url, v.name) : ""}</div>
    <div class="t">${esc(v.name)} ${v.priority ? '<span class="tag">Prioritaire</span>' : ""}</div>
    ${v.group ? `<div class="m">${esc(v.group)}</div>` : ""}
    <div class="m">${v.images.length} photos${nbV ? " · " + nbV + " vidéo" + (nbV > 1 ? "s" : "") : ""}${v.links3d.length ? " · 3D / 360°" : ""}</div>
  </a>`;
}

// ---------- Fiche véhicule ----------
let current = null;

function renderVehicle(v) {
  current = v;
  const cats = [...new Set(v.images.map((i) => i.category))];
  const sections = cats.map((c) => {
    const items = v.images.map((it, i) => ({ it, i })).filter(({ it }) => it.category === c);
    return `<h2>${esc(c)} <span class="progress">(${items.length})</span></h2><div class="photos">` +
      items.map(({ it, i }) => `<div class="photo" data-i="${i}">${img(it.preview || it.url, v.name + " " + c)}
        <a class="dl" href="${proxy(it.url, fileName(v, it, i))}" download>Télécharger</a></div>`).join("") + `</div>`;
  }).join("");

  // Vidéos officielles des constructeurs (animations 3D, films) : lisibles et téléchargeables
  const vids = v.videos.map((vid, i) => `<div class="video">
      <video controls preload="metadata" playsinline src="${esc(proxy(vid.url))}"></video>
      <div class="vt"><span>${esc(vid.title)}</span><a class="btn small" href="${proxy(vid.url, `${slug(v.name)}_video_${i + 1}.mp4`)}" download>Télécharger la vidéo</a></div>
    </div>`).join("");

  const l3d = v.links3d.map((l) => `<a class="btn light" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)}</a>`).join("");

  const yts = v.youtube.map((y) => `<div class="video">
      <iframe src="https://www.youtube-nocookie.com/embed/${esc(y.id)}" title="${esc(y.title)}" allowfullscreen loading="lazy"></iframe>
      <div class="vt"><span>${esc(y.title)}</span>
        <span class="vbtns"><button class="btn small light copy" data-url="https://www.youtube.com/watch?v=${esc(y.id)}">Copier le lien</button>
        <a class="btn small light" href="https://www.youtube.com/watch?v=${esc(y.id)}" target="_blank" rel="noopener">Ouvrir sur YouTube</a></span></div>
    </div>`).join("");

  const docs = v.docs.map((d, i) => `<a class="btn light" href="${proxy(d.url, `${slug(v.name)}_brochure_${i + 1}.pdf`)}" download>${esc(d.title)}</a>`).join("");

  const specs = v.specs.length
    ? `<dl class="specs">` + v.specs.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join("") + `</dl>`
    : "";

  app.innerHTML = `
    <a class="back" href="#/">&#8592; Tous les véhicules</a>
    <h1>${esc(v.name)}</h1>
    <p class="lead">${esc(v.brand)} · ${v.images.length} photos${v.videos.length ? " · " + v.videos.length + " vidéo(s)" : ""}${v.youtube.length ? " · " + v.youtube.length + " vidéo(s) YouTube" : ""}${v.docs.length ? " · " + v.docs.length + " brochure(s)" : ""}</p>
    ${v.desc ? `<p class="desc">${esc(v.desc)}</p>` : ""}
    ${specs}
    ${v.note ? `<div class="note">${esc(v.note)}</div>` : ""}
    <div class="actions">
      <button class="btn" id="zip">Tout télécharger (ZIP)</button>
      ${v.videos.length ? `<button class="btn light" id="zipPhotos">Photos seulement (ZIP)</button>` : ""}
      <span class="progress" id="prog"></span>
    </div>
    ${vids || l3d ? `<h2>Vidéos 3D et présentations officielles</h2>${l3d ? `<div class="actions">${l3d}</div>` : ""}${vids ? `<div class="videos">${vids}</div>` : ""}` : ""}
    ${docs ? `<h2>Brochures et fiches techniques</h2><div class="actions">${docs}</div>` : ""}
    ${sections}
    ${yts ? `<h2>Vidéos YouTube</h2><div class="videos">${yts}</div>` : ""}`;

  app.querySelectorAll(".copy").forEach((b) => (b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.url); b.textContent = "Lien copié"; }
    catch { prompt("Copiez ce lien :", b.dataset.url); }
  }));
  document.getElementById("zip").onclick = () => makeZip(v, true);
  const zp = document.getElementById("zipPhotos");
  if (zp) zp.onclick = () => makeZip(v, false);
  app.querySelectorAll(".photo").forEach((p) => (p.onclick = (e) => {
    if (e.target.closest(".dl")) return;
    openLightbox(+p.dataset.i);
  }));
  window.scrollTo(0, 0);
}

// ---------- ZIP ----------
async function makeZip(v, withVideos) {
  const btns = app.querySelectorAll(".actions .btn");
  const prog = document.getElementById("prog");
  btns.forEach((b) => (b.disabled = true));

  const items = [
    ...v.images.map((it, i) => ({ url: it.url, name: `Photos/${fileName(v, it, i)}` })),
    ...(withVideos ? v.videos.map((vid, i) => ({ url: vid.url, name: `Videos/${slug(v.name)}_video_${i + 1}.mp4` })) : []),
    ...v.docs.map((d, i) => ({ url: d.url, name: `Brochures/${slug(v.name)}_brochure_${i + 1}.pdf` })),
  ];

  let done = 0, failed = 0;
  async function* files() {
    for (const f of items) {
      prog.textContent = `Préparation : ${done + 1} / ${items.length}`;
      try {
        const r = await fetch(proxy(f.url));
        if (!r.ok) throw new Error(r.status);
        yield { name: f.name, input: await r.blob() };
      } catch {
        failed++;
      }
      done++;
    }
    if (v.youtube.length) {
      const txt = v.youtube.map((y) => `${y.title} : https://www.youtube.com/watch?v=${y.id}`).join("\r\n");
      yield { name: "Liens_videos_YouTube.txt", input: txt };
    }
  }

  try {
    const blob = await downloadZip(files()).blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${slug(v.name)}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    prog.textContent = failed ? `ZIP prêt (${failed} fichier(s) indisponible(s) à la source)` : "ZIP prêt";
  } catch {
    prog.textContent = "Le ZIP n'a pas pu être créé. Réessayez.";
  } finally {
    btns.forEach((b) => (b.disabled = false));
  }
}

// ---------- Visionneuse ----------
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
let lbIndex = 0;

function openLightbox(i) {
  lbIndex = i;
  showLb();
  lb.hidden = false;
}
function showLb() {
  const it = current.images[lbIndex];
  lbImg.removeAttribute("data-retried");
  lbImg.dataset.orig = it.url;
  lbImg.src = view(it.preview || it.url, 1800);
  lb.querySelector(".lb-count").textContent = `${lbIndex + 1} / ${current.images.length} · ${it.category}`;
  lb.querySelector(".lb-dl").href = proxy(it.url, fileName(current, it, lbIndex));
}
const step = (d) => { lbIndex = (lbIndex + d + current.images.length) % current.images.length; showLb(); };
lb.querySelector(".lb-close").onclick = () => (lb.hidden = true);
lb.querySelector(".lb-prev").onclick = () => step(-1);
lb.querySelector(".lb-next").onclick = () => step(1);
lb.onclick = (e) => { if (e.target === lb) lb.hidden = true; };
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") lb.hidden = true;
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

// ---------- Navigation ----------
function route() {
  lb.hidden = true;
  const id = location.hash.replace(/^#\/?/, "");
  const v = VEHICLES.find((x) => x.id === id);
  if (v) renderVehicle(v);
  else renderHome();
}
q.addEventListener("input", () => {
  if (location.hash && location.hash !== "#/") location.hash = "#/";
  else renderHome();
});
window.addEventListener("hashchange", route);
route();
