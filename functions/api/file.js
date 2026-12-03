// Relais de téléchargement : récupère une photo ou une vidéo sur le site du constructeur
// et la renvoie au navigateur (affichage, lecture vidéo avec avance rapide, ZIP).

const ALLOWED = [
  /^gwmuae\.com$/,
  /^(www\.)?gwm\.co\.za$/,
  /^(www\.)?gwm\.co\.th$/,
  /^(www\.)?gwmmotors\.com\.br$/,
  /^v\d+\.cecdn\.yun300\.cn$/,
  /^assets\.gwmanz\.com$/,
  /^(www\.)?byd\.com$/,
  /^omo-oss-image\d*\.thefastimg\.com$/,
  /^omo-oss-video\d*\.thefastvideo\.com$/,
  /^paultan\.org$/,
  /^(en\.|www\.)?sinotrukinternational\.com$/,
  /^sinotruk\.international$/,
  /^sinotrukphilippines\.com$/,
  /^(www\.)?cnhtcgroup\.com$/,
  /^sinotruk-jinan\.com$/,
  /^(www\.)?chinatrucks\.org$/,
  /^catalogue-vehicules\.pages\.dev$/,
  /^image\d*\.made-in-china\.com$/,
  /^img\.auto-che\.com$/,
  /^rhinotrail\.com$/,
  /^(www\.)?sinotruks\.biz$/,
];

function refererFor(url) {
  if (/thefast(img|video)\.com$|yun300\.cn$/.test(url.hostname)) return "https://www.jmcg-global.com/";
  if (/byd\.com$/.test(url.hostname)) return "https://www.byd.com/";
  if (/auto-che\.com$/.test(url.hostname)) return "https://auto-che.com/";
  return url.origin + "/";
}

export async function onRequest({ request }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Méthode non autorisée", { status: 405 });
  }
  const params = new URL(request.url).searchParams;
  const name = params.get("name");

  let url;
  try {
    url = new URL(params.get("url"));
  } catch {
    return new Response("Adresse invalide", { status: 400 });
  }
  if (url.protocol !== "https:" || !ALLOWED.some((re) => re.test(url.hostname))) {
    return new Response("Source non autorisée", { status: 403 });
  }

  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
    Referer: refererFor(url),
    Accept: "image/jpeg,image/png,image/*;q=0.8,video/*,*/*;q=0.5",
  };
  // Lecture vidéo : on transmet la plage demandée pour permettre l'avance rapide
  const range = request.headers.get("Range");
  if (range) headers.Range = range;

  const upstream = await fetch(url.toString(), {
    method: request.method,
    headers,
    cf: range ? undefined : { cacheEverything: true, cacheTtl: 86400 },
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Fichier introuvable à la source (" + upstream.status + ")", { status: 502 });
  }

  const out = new Headers();
  for (const h of ["Content-Type", "Content-Length", "Content-Range", "Accept-Ranges", "Last-Modified", "ETag"]) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  if (!out.has("Accept-Ranges") && /video|mp4/.test(out.get("Content-Type") || "")) out.set("Accept-Ranges", "bytes");
  out.set("Cache-Control", "public, max-age=86400");
  out.set("Access-Control-Allow-Origin", "*");
  if (name) {
    const safe = name.replace(/[^\w.\-() ]+/g, "_");
    out.set("Content-Disposition", `attachment; filename="${safe}"`);
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
}
