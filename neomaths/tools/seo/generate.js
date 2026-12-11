"use strict";
/**
 * Génération des pages SEO : chapitres, niveaux, matière × niveau.
 *
 * Ce script est appelé par build/build.js après le rendu des pages classiques.
 * Il produit :
 *   /1apic.html, /2apic.html, /3apic.html
 *   /<niveau>/mathematiques.html, /<niveau>/physique-chimie.html
 *   /<niveau>/<matiere>/<slug>.html        (64 pages de chapitres)
 *
 * Chaque page reçoit son propre titre, sa description, son fil d'Ariane
 * structuré et son maillage interne. Aucune page n'est un gabarit vide.
 */
const fs = require("fs");
const path = require("path");
const ejs = require("ejs");

const { chapterPath, levelPath, subjectLevelPath, chapterSlug } = require("./slug");
const { CONTENT } = require("./chapter-content");
const { CONTENT2 } = require("./chapter-content-2");
const { LEVELS: LEVEL_COPY } = require("./level-content");

const ROOT = path.join(__dirname, "..", "..");
const TPL = path.join(ROOT, "tools", "templates");

const SUBJECT_LABEL = { maths: "Mathématiques", physique: "Physique-Chimie" };
const SUBJECT_SLUG = { maths: "mathematiques", physique: "physique-chimie" };
const LEVEL_LABEL = { "1APIC": "1ʳᵉ année collège", "2APIC": "2ᵉ année collège", "3APIC": "3ᵉ année collège" };
const LEVEL_YEAR = { "1APIC": "1ʳᵉ", "2APIC": "2ᵉ", "3APIC": "3ᵉ" };

/** Normalise les apostrophes pour que les clés correspondent d'un fichier à l'autre. */
function normKey(level, subject, title) {
  const t = String(title).replace(/’/g, "'").replace(/œ/g, "oe");
  return `${level}|${subject}|${t}`;
}

/** Table de contenu fusionnée, indexée par clé normalisée. */
const ALL_CONTENT = {};
for (const src of [CONTENT, CONTENT2]) {
  for (const [k, v] of Object.entries(src)) {
    ALL_CONTENT[k.replace(/’/g, "'").replace(/œ/g, "oe")] = v;
  }
}

/** Contexte commun aux partials (head/header/footer) — identique à build.js. */
function baseCtx(opts, extra) {
  return Object.assign(
    {},
    {
      site: opts.site,
      nav: opts.nav,
      curriculum: opts.curriculum,
      counts: opts.counts,
      resources: opts.resources,
      typeLabels: opts.typeLabels,
      typeShort: opts.typeShort,
      levels: opts.levels,
      quiz: opts.quiz,
      quizTotal: opts.quizTotal,
      quizChapters: opts.quizChapters,
      quizBySubject: opts.quizBySubject,
      quizByLevel: opts.quizByLevel,
      esc: opts.esc,
      icon: opts.icon,
      LEVELS: Object.keys(opts.curriculum.levels),
      LEVEL_LABEL: Object.fromEntries(
        Object.entries(opts.curriculum.levels).map(([k, v]) => [k, v.label])
      ),
    },
    extra
  );
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Tronque proprement sur une frontière de mot, pour les meta descriptions. */
function clamp(str, max) {
  const s = String(str).replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[,;:.]$/, "") + "…";
}

/**
 * Construit l'index complet des chapitres : c'est la source unique pour le
 * maillage interne, les pages voisines et le sitemap.
 */
function buildIndex(curriculum) {
  const out = [];
  for (const level of Object.keys(curriculum.levels)) {
    for (const subject of ["maths", "physique"]) {
      const list = curriculum.levels[level].chapters[subject] || [];
      list.forEach((ch, i) => {
        out.push({
          level,
          subject,
          title: ch.title,
          sub: ch.sub || "",
          n: ch.n,
          index: i,
          path: chapterPath(level, subject, ch.title),
          slug: chapterSlug(ch.title),
          content: ALL_CONTENT[normKey(level, subject, ch.title)] || null,
        });
      });
    }
  }
  return out;
}

/* ═══════════════════════════════════════════════════════ pages de chapitre */
function renderChapters(curriculum, index, opts) {
  const { site, icon, resources, esc: escFn } = opts;
  const tpl = fs.readFileSync(path.join(TPL, "pages", "chapter.ejs"), "utf8");
  let written = 0;
  const skipped = [];

  for (const ch of index) {
    if (!ch.content) {
      skipped.push(`${ch.level}/${ch.subject}/${ch.title}`);
      continue;
    }
    const c = ch.content;
    const subjectLabel = SUBJECT_LABEL[ch.subject];
    const siblings = index
      .filter((x) => x.level === ch.level && x.subject === ch.subject && x.path !== ch.path && x.content)
      .map((x) => ({ title: x.title, path: x.path, level: x.level }));
    // même intitulé de chapitre dans un autre niveau (ex. Thalès en 2APIC et 3APIC)
    const sameTopic = index
      .filter((x) => x.title === ch.title && x.level !== ch.level && x.content)
      .map((x) => ({ title: x.title, path: x.path, level: x.level }));

    // Rapprochement chapitre ↔ fiches. Le libellé du chapitre dans curriculum.json
    // (« Les opérations sur les nombres ») diffère du libellé dans sheets.json
    // (« Opérations sur les nombres ») : une comparaison stricte renvoyait 0 et
    // faisait afficher « 0 fiche » ou un lien vers une bibliothèque vide.
    const folder = (t) =>
      String(t || "")
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/^(les|la|le|l|des|de|du|et|un|une)\s+/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
    const chKey = folder(ch.title);
    const chapterSheets = (resources || []).filter((r) => {
      if (r.level !== ch.level || r.subject !== ch.subject) return false;
      const sKey = folder(r.chapter);
      if (!sKey || !chKey) return false;
      return sKey === chKey || chKey.includes(sKey) || sKey.includes(chKey);
    });
    const pdfCount = chapterSheets.length;

    // Lien vers la bibliothèque : on ne passe « q » que s'il donne réellement
    // des résultats, sinon on filtre par niveau et matière (jamais vide).
    let exerciseLink = `/exercices.html?subject=${ch.subject}&level=${ch.level}`;
    if (chapterSheets.length) {
      const term = chapterSheets[0].chapter;
      const hits = (resources || []).filter(
        (r) => r.level === ch.level && r.subject === ch.subject &&
               folder(r.chapter).includes(folder(term))
      ).length;
      if (hits > 0) exerciseLink += `&q=${encodeURIComponent(term)}`;
    }

    // ── métadonnées, toutes uniques ──
    // Le « | NeoMaths » est ajouté par le template quand la place le permet :
    // un titre tronqué par Google perd justement la partie descriptive.
    const titleVariants = {
      maths: `Cours de maths ${ch.level} — ${ch.title} | NeoMaths`,
      physique: `Cours de physique ${ch.level} — ${ch.title} | NeoMaths`,
    };
    // Description tirée de l'intro propre au chapitre : elle reste unique et
    // naturelle au lieu d'être un gabarit répété sur 64 pages.
    const description = clamp(
      `${ch.title} en ${ch.level} : ${c.intro.replace(/\s+/g, " ").trim()}`,
      150
    );

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };

    const crumbs = [
      { name: "Accueil", url: site.url + "/" },
      { name: `${ch.level} — collège`, url: site.url + levelPath(ch.level) },
      { name: subjectLabel, url: site.url + subjectLevelPath(ch.level, ch.subject) },
      { name: ch.title, url: site.url + ch.path },
    ];
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    };

    const learningSchema = {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${ch.title} — ${ch.level} ${subjectLabel}`,
      description,
      url: site.url + ch.path,
      inLanguage: "fr-MA",
      isAccessibleForFree: true,
      educationalLevel: LEVEL_LABEL[ch.level],
      learningResourceType: "Cours",
      about: { "@type": "Thing", name: ch.title },
      teaches: c.objectives,
      educationalAlignment: {
        "@type": "AlignmentObject",
        alignmentType: "educationalSubject",
        targetName: subjectLabel,
      },
      publisher: { "@type": "EducationalOrganization", name: "NeoMaths", url: site.url },
    };

    // Un titre de plus de ~65 caractères est tronqué dans les résultats :
    // on retire d'abord le suffixe de marque (moins informatif) plutôt que
    // de laisser Google couper le nom du chapitre.
    let finalTitle = titleVariants[ch.subject];
    if (finalTitle.length > 65) {
      finalTitle = finalTitle.replace(/ \| NeoMaths$/, "");
    }

    const page = {
      path: ch.path,
      nav: ch.subject === "physique" ? "physique" : "maths",
      meta: {
        title: finalTitle,
        description,
        ogType: "article",
        ogTitle: `${ch.title} — ${ch.level} | NeoMaths`,
        keywords: `${ch.title}, ${ch.level}, ${subjectLabel.toLowerCase()} collège Maroc, cours ${ch.level}, exercices corrigés ${ch.level}`,
        robots: "index,follow,max-image-preview:large,max-snippet:-1",
      },
      schemas: [learningSchema, breadcrumbSchema, faqSchema],
      breadcrumbs: crumbs,
    };

    const html = ejs.render(
      tpl,
      baseCtx(opts, {
        page,
        meta: page.meta,
        current: page,
        chapter: { ...ch, title: ch.title },
        subjectLabel,
        objectives: c.objectives,
        notions: c.notions,
        steps: c.steps,
        pitfalls: c.pitfalls,
        faq: c.faq,
        intro: c.intro,
        siblings,
        sameTopic,
        pdfCount,
        exerciseLink,
      }),
      { root: TPL, filename: path.join(TPL, "pages", "chapter.ejs") }
    );

    const outFile = path.join(ROOT, ch.path.replace(/^\//, ""));
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    written++;
  }
  return { written, skipped };
}

/* ══════════════════════════════════════════════════════ page de niveau */
function renderLevels(curriculum, index, opts) {
  const { site, icon, esc: escFn } = opts;
  const tpl = fs.readFileSync(path.join(TPL, "pages", "level.ejs"), "utf8");
  let written = 0;

  for (const level of Object.keys(curriculum.levels)) {
    const copy = LEVEL_COPY[level];
    const chapters = index.filter((x) => x.level === level);
    const bySubject = {
      maths: chapters.filter((x) => x.subject === "maths"),
      physique: chapters.filter((x) => x.subject === "physique"),
    };

    const title = `Cours ${level} — Maths et Physique collège Maroc | NeoMaths`;
    const description = clamp(
      `Programme complet de ${level} (${LEVEL_YEAR[level]} année collège, Maroc) : ${bySubject.maths.length} chapitres de maths et ${bySubject.physique.length} de physique-chimie, avec cours, exercices corrigés et préparation aux devoirs.`,
      158
    );

    const crumbs = [
      { name: "Accueil", url: site.url + "/" },
      { name: `${level} — collège`, url: site.url + levelPath(level) },
    ];

    const page = {
      path: levelPath(level),
      nav: "",
      meta: {
        title,
        description,
        ogTitle: `Cours ${level} — collège Maroc`,
        ogType: "website",
        keywords: `cours ${level}, ${level} maths, ${level} physique, programme ${level} Maroc, exercices corrigés ${level}`,
        robots: "index,follow,max-image-preview:large,max-snippet:-1",
      },
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Cours ${level}`,
          description,
          url: site.url + levelPath(level),
          inLanguage: "fr-MA",
          isPartOf: { "@type": "WebSite", name: "NeoMaths", url: site.url },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: chapters.length,
            itemListElement: chapters.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.title,
              url: site.url + c.path,
            })),
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: c.url,
          })),
        },
      ],
      breadcrumbs: crumbs,
    };

    const html = ejs.render(
      tpl,
      baseCtx(opts, {
        page,
        meta: page.meta,
        current: page,
        chapterCount: chapters.length,
        level,
        levelLabel: LEVEL_LABEL[level],
        levelYear: LEVEL_YEAR[level],
        copy,
        bySubject,
        subjectLabel: SUBJECT_LABEL,
        subjectLevelPath,
      }),
      { root: TPL, filename: path.join(TPL, "pages", "level.ejs") }
    );

    fs.writeFileSync(path.join(ROOT, levelPath(level).replace(/^\//, "")), html);
    written++;
  }
  return { written };
}

/* ══════════════════════════════════════════ matière × niveau */
function renderSubjectLevels(curriculum, index, opts) {
  const { site, icon, esc: escFn } = opts;
  const tpl = fs.readFileSync(path.join(TPL, "pages", "subject-level.ejs"), "utf8");
  let written = 0;

  for (const level of Object.keys(curriculum.levels)) {
    for (const subject of ["maths", "physique"]) {
      const chapters = index.filter((x) => x.level === level && x.subject === subject);
      if (!chapters.length) continue;
      const copy = LEVEL_COPY[level];
      const subjectLabel = SUBJECT_LABEL[subject];
      const pitch = subject === "maths" ? copy.mathsPitch : copy.physiquePitch;

      const title =
        subject === "maths"
          ? `Maths ${level} — Cours, exercices corrigés | NeoMaths`
          : `Physique-Chimie ${level} — Cours, exercices corrigés | NeoMaths`;
      const description = clamp(
        `${subjectLabel} ${level} (programme marocain) : les ${chapters.length} chapitres du cours, notions essentielles, méthode et exercices corrigés pour réviser et préparer les devoirs.`,
        158
      );

      const crumbs = [
        { name: "Accueil", url: site.url + "/" },
        { name: `${level} — collège`, url: site.url + levelPath(level) },
        { name: subjectLabel, url: site.url + subjectLevelPath(level, subject) },
      ];

      const page = {
        path: subjectLevelPath(level, subject),
        nav: subject === "physique" ? "physique" : "maths",
        meta: {
          title,
          description,
          ogTitle: `${subjectLabel} ${level} — collège Maroc`,
          keywords: `cours ${subject === "maths" ? "maths" : "physique"} ${level}, exercices corrigés ${level}, ${subjectLabel.toLowerCase()} collège Maroc`,
          robots: "index,follow,max-image-preview:large,max-snippet:-1",
        },
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${subjectLabel} ${level}`,
            description,
            url: site.url + subjectLevelPath(level, subject),
            inLanguage: "fr-MA",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: chapters.length,
              itemListElement: chapters.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.title,
                url: site.url + c.path,
              })),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              item: c.url,
            })),
          },
        ],
        breadcrumbs: crumbs,
      };

      const html = ejs.render(
        tpl,
        baseCtx(opts, {
          page,
          meta: page.meta,
          current: page,
          level,
          levelLabel: LEVEL_LABEL[level],
          levelYear: LEVEL_YEAR[level],
          subject,
          subjectLabel,
          pitch,
          chapters,
          copy,
          advice: subject === "maths" ? copy.advice : copy.advicePhysique,
        }),
        { root: TPL, filename: path.join(TPL, "pages", "subject-level.ejs") }
      );

      const outPath = subjectLevelPath(level, subject).replace(/^\//, "");
      fs.mkdirSync(path.dirname(path.join(ROOT, outPath)), { recursive: true });
      fs.writeFileSync(path.join(ROOT, outPath), html);
      written++;
    }
  }
  return { written };
}

module.exports = {
  buildIndex,
  renderChapters,
  renderLevels,
  renderSubjectLevels,
  ALL_CONTENT,
  normKey,
  SUBJECT_LABEL,
  LEVEL_LABEL,
  CHAPTER_SLUGS: { chapterSlug },
};
