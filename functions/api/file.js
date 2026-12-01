// Relais de téléchargement : récupère une photo ou une vidéo sur le site officiel
// et la renvoie au navigateur (contourne les blocages CORS, permet le ZIP).

const ALLOWED = [
  /^gwmuae\.com$/,
  /^assets\.gwmanz\.com$/,
  /^(www\.)?byd\.com$/,
  /^omo-oss-image\d*\.thefastimg\.com$/,
  /^omo-oss-video\d*\.thefastvideo\.com$/,
  /^paultan\.org$/,
];

export async function onRequestGet({ request }) {
  const params = new URL(request.url).searchParams;
  const target = params.get("url");
  const name = params.get("name");

  let url;
  try {
    url = new URL(target);
  } catch {
    return new Response("Adresse invalide", { status: 400 });
  }
  if (url.protocol !== "https:" || !ALLOWED.some((re) => re.test(url.hostname))) {
    return new Response("Source non autorisée", { status: 403 });
  }

  // Certains serveurs n'acceptent que les demandes venant de leur propre site
  const referer = /thefast(img|video)\.com$/.test(url.hostname)
    ? "https://www.jmcg-global.com/"
    : /byd\.com$/.test(url.hostname)
      ? "https://www.byd.com/"
      : url.origin + "/";

  const upstream = await fetch(url.toString(), {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
      Referer: referer,
      Accept: "image/avif,image/webp,image/*,video/*,*/*;q=0.8",
    },
    cf: { cacheEverything: true, cacheTtl: 86400 },
  });

  if (!upstream.ok) {
    return new Response("Fichier introuvable à la source (" + upstream.status + ")", { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", upstream.headers.get("Content-Type") || "application/octet-stream");
  const len = upstream.headers.get("Content-Length");
  if (len) headers.set("Content-Length", len);
  headers.set("Cache-Control", "public, max-age=86400");
  headers.set("Access-Control-Allow-Origin", "*");
  if (name) {
    const safe = name.replace(/[^\w.\-() ]+/g, "_");
    headers.set("Content-Disposition", `attachment; filename="${safe}"`);
  }
  return new Response(upstream.body, { status: 200, headers });
}
