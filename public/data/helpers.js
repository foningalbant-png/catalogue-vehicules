// Petites fonctions pour décrire les listes de photos de façon compacte
export function set(base, files, category) {
  return files.map((f) => ({ url: base + f, category }));
}

// range(1, 3, ".jpg", "i") => ["i1.jpg", "i2.jpg", "i3.jpg"]
export function range(from, to, ext, prefix = "") {
  const out = [];
  for (let i = from; i <= to; i++) out.push(prefix + i + ext);
  return out;
}
