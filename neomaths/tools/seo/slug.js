"use strict";
/**
 * Slugs d'URL — stables, lisibles, sans accents.
 *
 * Un slug doit être :
 *   - stable dans le temps (une URL ne doit jamais changer sous les pieds de
 *     Google ni des liens externes déjà indexés) ;
 *   - lisible et descriptif ;
 *   - sans collision : deux chapitres différents ne doivent pas produire la
 *     même adresse.
 *
 * Les accents sont dépliés, la ponctuation devient un tiret, et le niveau est
 * préfixé pour garantir l'unicité entre 1APIC / 2APIC / 3APIC.
 */

const SLUG_STOPWORDS = new Set(["les", "la", "le", "l", "des", "de", "du", "d", "et", "un", "une"]);

function deaccent(str) {
  return String(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[’']/g, "-");
}

/** Slug brut : minuscules, alphanumérique, tirets simples. */
function slugify(str) {
  return deaccent(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

/**
 * Slug de chapitre : on retire les articles pour garder l'essentiel du sens,
 * puis on tronque proprement sur un mot entier.
 */
function chapterSlug(title, maxLen = 60) {
  const words = slugify(title).split("-").filter(Boolean);
  const kept = words.filter((w) => !SLUG_STOPWORDS.has(w));
  let out = "";
  for (const w of kept.length ? kept : words) {
    if ((out + "-" + w).length > maxLen && out) break;
    out = out ? out + "-" + w : w;
  }
  return out || slugify(title).slice(0, maxLen) || "chapitre";
}

/** Clé de chapitre unique : niveau + matière + slug. */
function chapterPath(level, subject, title) {
  return `/${level.toLowerCase()}/${subject === "physique" ? "physique-chimie" : "mathematiques"}/${chapterSlug(title)}.html`;
}

/** Page d'atterrissage par niveau. */
function levelPath(level) {
  return `/${level.toLowerCase()}.html`;
}

/** Page matière × niveau (ex. mathématiques 3ᵉ année). */
function subjectLevelPath(level, subject) {
  const s = subject === "physique" ? "physique-chimie" : "mathematiques";
  return `/${level.toLowerCase()}/${s}.html`;
}

module.exports = { slugify, chapterSlug, chapterPath, levelPath, subjectLevelPath, deaccent };
