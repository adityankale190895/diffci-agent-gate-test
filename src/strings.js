export function capitalize(text) {
  if (!text) return text;
  return text[0].toUpperCase() + text.slice(1);
}

export function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
