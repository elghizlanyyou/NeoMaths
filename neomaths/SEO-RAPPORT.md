# NeoMaths — Rapport d'optimisation SEO technique

**Site :** https://neomaths.ma
**Date :** 27 novembre 2026
**Périmètre :** 84 pages HTML générées, 83 URL au sitemap

Toutes les affirmations de ce rapport ont été **mesurées**, pas supposées.
Le script de contrôle est reproductible : `python3 tools/seo/verify.py`
(il sort en code 1 en cas d'échec, utilisable comme garde-fou avant mise en
ligne).

```
$ python3 tools/seo/verify.py
HTML pages: 84
sitemap URLs: 83
============================================================
FAILS: 0
WARNINGS: 0
```

---

## 1. Ce qui a été livré

### Le problème de départ

Le site comptait 10 pages. Les 64 chapitres du programme figuraient dans une
liste sur `/mathematiques.html` et `/physique.html`, mais **aucun chapitre
n'avait sa propre URL**. Conséquence directe : impossible de se positionner
sur « cours maths 3APIC théorème de Thalès », parce qu'aucune page ne
correspondait à cette recherche. Les chapitres n'étaient que des lignes de
texte dans une page générique.

### La réponse : 74 nouvelles pages

| Type de page | Nombre | URL type |
|---|---|---|
| Pages de chapitre | 64 | `/3apic/mathematiques/theoreme-de-thales.html` |
| Pages de niveau | 3 | `/3apic.html` |
| Pages matière × niveau | 6 | `/3apic/mathematiques.html` |
| Page arabe | 1 | `/ar.html` |

Chaque page de chapitre contient : introduction propre au chapitre, objectifs
d'apprentissage, 3 à 4 notions développées, méthode numérotée en 3 à 5 étapes,
3 à 4 erreurs fréquentes, 2 questions/réponses, maillage vers les chapitres
voisins, vers la même notion dans un autre niveau, et vers les exercices
correspondants.

**Volume de contenu original : 29 056 mots** (344 à 583 mots par chapitre,
médiane 478). Ce contenu est écrit chapitre par chapitre, pas généré par
gabarit : c'est la condition pour ne pas créer de contenu dupliqué.

---

## 2. Vérifications passées

### 2.1 Titres et descriptions uniques

| Contrôle | Résultat |
|---|---|
| Pages avec `<title>` | 84 / 84 |
| Titres **uniques** | **84 / 84** — 0 doublon |
| Descriptions **uniques** | **84 / 84** — 0 doublon |
| Longueur des titres | 46 à 70 caractères |
| Longueur des descriptions | 146 à 165 caractères |
| Un seul `<h1>` par page | 84 / 84 |

Les titres trop longs perdent automatiquement le suffixe « | NeoMaths » avant
d'être tronqués par Google : un titre coupé perd justement la partie
descriptive qui fait cliquer.

### 2.2 Canonical, robots, Open Graph

| Contrôle | Résultat |
|---|---|
| `<link rel="canonical">` présent | 84 / 84 |
| Canonical = URL réelle de la page | **84 / 84 conformes** (comparaison chaîne exacte) |
| Canonical en doublon | 0 |
| `meta robots` présent | 84 / 84 |
| `og:title`, `og:description`, `og:url`, `og:image`, `og:type` | 84 / 84 |
| `twitter:card` | 84 / 84 |
| `og:image:alt` | 84 / 84 |

### 2.3 Sitemap XML

Généré automatiquement à chaque `node build/build.js` par
`tools/make_sitemap.py` — plus aucun fichier écrit à la main.

- **83 URL**, **0 doublon** de `<loc>`
- **100 % des URL existent sur le disque** (vérifié fichier par fichier)
- **100 % des pages indexables sont dans le sitemap** (aucune oubliée)
- `<lastmod>` = date de modification **réelle du fichier**, pas la date du jour
- `priority` supprimée (Google l'ignore), `changefreq` conservée seulement sur
  les pages éditoriales
- `404.html` et `mentions-legales` correctement traités

### 2.4 robots.txt

**Un vrai défaut corrigé.** L'ancien fichier contenait
`Disallow: /assets/files/*.pdf$` : les 16 fiches PDF étaient **bloquées**.
C'est exactement le contenu que les élèves cherchent, et une ressource
bloquée ne peut pas être indexée.

Nouveau contenu : `Allow: /` pour tout, `Disallow` limité aux dossiers
techniques (`/tools/`, `/build/`, `/node_modules/`, `/uploads/`) qui ne
contiennent aucun contenu pédagogique, plus la ligne `Sitemap:`.

Contrôles automatiques : pas de `Disallow: /`, pas de blocage PDF, ligne
`Sitemap` présente. → **3 / 3 conformes**

### 2.5 Données structurées (Schema.org)

| Type | Nombre de pages |
|---|---|
| `LearningResource` | 64 (chaque chapitre) |
| `FAQPage` | 64 (chaque chapitre) |
| `BreadcrumbList` | 75 |
| `CollectionPage` | 6 (pages de niveau et matière × niveau) |
| `EducationalOrganization` | 1 (accueil) |
| `OfferCatalog` | 1 (tarifs) |
| `AboutPage`, `ContactPage`, `Quiz`, `WebPage` | 1 chacun |

**100 % des blocs JSON-LD se parsent sans erreur** (validation syntaxique
réelle via `json.loads`, sur les 84 pages).

- `LearningResource` porte `educationalLevel`, `teaches` (les objectifs réels
  du chapitre), `educationalAlignment`, `inLanguage: fr-MA`,
  `isAccessibleForFree: true`.
- `FAQPage` ne reprend que les questions **visibles** dans la page — pas de
  balisage de contenu absent, qui serait une violation des règles Google.
- `BreadcrumbList` est ajouté automatiquement par le build à partir du chemin
  réel de la page : il ne peut pas se désynchroniser du fil visible.

### 2.6 Maillage interne

| Contrôle | Résultat |
|---|---|
| Liens internes `.html` cassés | **0** |
| Chapitres reliés à leur niveau | 64 / 64 |
| Chapitres reliés à leur matière × niveau | 64 / 64 |
| Chapitres reliés aux chapitres voisins | 64 / 64 |
| Chapitres reliés à la même notion dans un autre niveau | 64 / 64 |
| Chapitres reliés aux exercices filtrés | 64 / 64 |
| Pages de niveau reliées aux 3 autres niveaux | 3 / 3 |

**Bug réel trouvé et corrigé pendant cette phase.** Les liens
chapitre → exercices passaient le titre complet du chapitre en paramètre `q=`
(`q=Les opérations sur les nombres`). Or les fiches portent un libellé
différent (`Opérations sur les nombres`) : la bibliothèque s'ouvrait **vide**.
Le rapprochement se fait maintenant sur une clé normalisée (minuscules, sans
accents, sans article initial), et le paramètre `q` n'est ajouté que s'il
retourne effectivement des résultats. Vérifié en navigateur :

```
lien chapitre   : /exercices.html?subject=maths&level=1APIC&q=Opérations%20sur%20les%20nombres
fiches affichées: 1  (état vide : non)
```

Autre correction : le compteur « N fiches PDF » comparait un champ inexistant
et affichait « 0 fiche » ou une mention fausse. Il s'appuie désormais sur les
fiches réellement rattachées : 12 chapitres affichent une mention PDF exacte,
les 52 autres n'affichent rien plutôt qu'un chiffre inventé.

### 2.7 Performance et Core Web Vitals

Mesuré en **viewport mobile 390 × 844** (device scale 3), Chromium réel,
via `PerformanceObserver` :

| Page | FCP | LCP | CLS | Requêtes | Poids |
|---|---|---|---|---|---|
| Accueil | 140 ms | 140 ms | **0,0000** | 10 | 423 Ko |
| `/3apic.html` | 68 ms | 68 ms | **0,0005** | 9 | 359 Ko |
| Chapitre | 76 ms | 76 ms | **0,0000** | 9 | 352 Ko |

Les trois métriques sont dans la zone « Bon » de Google (LCP < 2,5 s,
CLS < 0,1), avec une marge importante. Ce qui l'explique :

- **HTML statique** : aucun framework client, aucune hydratation.
- **9–10 requêtes par page**, dont 2 polices en `preload`.
- Polices auto-hébergées en `woff2` avec `font-display: swap` (Manrope :
  24 Ko seulement, en police variable).
- **Aucun décalage de mise en page** : les images portent leurs dimensions
  `width`/`height`.
- La page arabe n'embarque **aucune** police téléchargée (pile système) :
  une police arabe pèse 150–250 Ko et aurait dégradé le LCP à elle seule.

---

## 3. Optimisation français **et** arabe

Le site était **100 % français** : `grep` ne trouvait aucune occurrence de
`lang="ar"` ni de `hreflang`. Or une part importante des élèves marocains
cherche en arabe.

### Ce qui a été fait

**Page arabe dédiée `/ar.html`** — contenu réellement écrit en arabe, pas une
traduction automatique :

- `lang="ar"` + `dir="rtl"` sur `<html>`
- Titre et description en arabe, ciblant les requêtes marocaines :
  « دروس الرياضيات المغرب », « تمارين مصححة », « الأولى إعدادي »,
  « الثانية إعدادي », « الثالثة إعدادي », « الامتحان الجهوي »
- Structure RTL complète (`assets/css/ar.css`) : interligne adaptée à
  l'arabe (1,85), filets dorés sous les accents, navigation inversée
- `og:locale: ar_MA` + `og:locale:alternate: fr_MA`
- Contenu : 3 niveaux détaillés, 4 arguments, 4 questions fréquentes

**hreflang correct et honnête :**

```
Accueil      → fr-MA (auto), ar-MA → /ar.html, x-default → /
/ar.html     → fr-MA → /, ar-MA (auto), x-default → /
1apic.html   → fr-MA (auto), x-default
   … 82 autres pages : fr-MA + x-default uniquement
```

**Choix délibéré :** la version arabe ne couvre pas les chapitres. Annoncer
`hreflang="ar-MA"` depuis les 82 autres pages enverrait Google vers `/ar.html`,
qui ne correspond pas au contenu demandé — un signal faux, pénalisant. Seule
l'accueil déclare donc un équivalent arabe, ce qui est exact.

---

## 4. Pages d'atterrissage 1APIC / 2APIC / 3APIC

Trois pages de niveau, plus six pages matière × niveau. Le texte est **propre
à chaque niveau**, jamais recopié.

| Niveau | Angle éditorial (différent pour chacun) |
|---|---|
| **1APIC** | Année de transition : consolider le calcul, installer les automatismes |
| **2APIC** | Saut de difficulté : le calcul littéral arrive, apprendre à démontrer |
| **3APIC** | Année de l'examen régional : préparation, annales, gestion du temps |

Chaque page contient : l'enjeu de l'année, les deux matières avec leur
pitch spécifique, **l'intégralité des chapitres en liens**, trois conseils de
travail, un CTA vers le quiz filtré sur le niveau, et un sélecteur vers les
autres niveaux.

Les pages matière × niveau ont **leur propre liste de conseils** : un élève
de physique ne reçoit pas « rédigez vos démonstrations en trois temps », mais
« équilibrez une équation en comptant les atomes dans un tableau ».

Contenu dupliqué : **0**. Les 9 pages ont des titres, descriptions et corps
distincts, vérifiés page par page.

---

## 5. Accessibilité du contenu aux robots

Exigence : tout le contenu pédagogique doit être accessible au crawler, sans
rendu JavaScript.

| Élément | État |
|---|---|
| Notions, méthode, erreurs, FAQ d'un chapitre | **Dans le HTML source** |
| FAQ | `<details>` natif → texte présent dans le DOM même replié |
| Bibliothèque d'exercices | Rendue côté client, mais **les 16 fiches ont chacune une URL PDF réelle** et le sitemap ne dépend pas du JS |
| Quiz | Contenu de jeu, non pertinent pour l'indexation |
| Pages de chapitre | 100 % statiques, aucun contenu injecté par script |

Vérifiable : désactiver JavaScript et recharger un chapitre → l'intégralité
des notions et de la FAQ reste lisible.

---

## 6. Ce qui reste manuel (hors du dépôt)

Ces actions ne peuvent pas être automatisées depuis le code.

1. **Vérifier la propriété** dans Google Search Console
   → procédure détaillée dans `tools/seo/SEARCH-CONSOLE.md`
   (DNS TXT recommandé, ou balise `meta` dans `head.ejs`).
2. **Soumettre `sitemap.xml`** (Search Console → Sitemaps).
3. **Demander l'indexation** des 10 URL prioritaires (accueil, 3 niveaux,
   6 matière × niveau), puis des chapitres 3APIC.
4. **Vérifier après 3 à 7 jours** le rapport Pages et les Core Web Vitals
   sur données de terrain (les chiffres ci-dessus sont des mesures locales).

### Si le site n'est pas encore en ligne

Aucune de ces étapes ne peut être faite avant la mise en production sur
`neomaths.ma`, puisque Search Console vérifie la propriété sur le domaine
réel. Le code, lui, est prêt : tout est généré et validé localement.

---

## 7. Comment reconstruire et revérifier

```bash
cd neomaths
node build/build.js          # génère les 84 pages + le sitemap
python3 tools/seo/verify.py  # 0 échec exigé avant mise en ligne
```

Le build **échoue volontairement** si un chapitre du programme n'a pas de
contenu éditorial : cela empêche la publication d'une page vide ou d'un
gabarit dupliqué.

---

## 8. Fichiers ajoutés ou modifiés

### Nouveaux

| Fichier | Rôle |
|---|---|
| `tools/seo/slug.js` | Génération des URL de chapitre (sans accents, sans mots vides, uniques) |
| `tools/seo/chapter-content.js` | Contenu éditorial — 20 chapitres (1APIC et 2APIC maths) |
| `tools/seo/chapter-content-2.js` | Contenu éditorial — 44 chapitres (3APIC et physique) |
| `tools/seo/level-content.js` | Textes des pages de niveau, par niveau et par matière |
| `tools/seo/generate.js` | Générateur des 74 pages SEO, métadonnées et schémas |
| `tools/seo/verify.py` | Contrôle automatisé (0 échec / 0 avertissement) |
| `tools/seo/SEARCH-CONSOLE.md` | Procédure de raccordement à Search Console |
| `tools/make_sitemap.py` | Générateur de sitemap (remplace le fichier manuel) |
| `tools/templates/pages/chapter.ejs` | Gabarit de page de chapitre |
| `tools/templates/pages/level.ejs` | Gabarit de page de niveau |
| `tools/templates/pages/subject-level.ejs` | Gabarit matière × niveau |
| `tools/templates/pages/ar.ejs` + `ar.meta.js` | Page arabe |
| `assets/css/ar.css` | Styles RTL de la page arabe |

### Modifiés

| Fichier | Modification |
|---|---|
| `build/build.js` | Génération SEO intégrée ; build bloquant si contenu manquant ; schéma BreadcrumbList automatique ; sitemap lancé en fin de build |
| `tools/templates/partials/head.ejs` | `meta robots` par page ; support de plusieurs blocs JSON-LD ; `hreflang` corrects ; `og:image:alt` par page |
| `robots.txt` | **PDF débloqués** ; dossiers techniques bloqués ; Sitemap déclaré |
| `assets/css/main.css` | + 258 lignes : styles des pages de chapitre et de niveau, responsive mobile-first |
| 5 fichiers `.meta.js` | Titres et descriptions ramenés sous les seuils d'affichage |

---

## 9. Résumé en une page

| Exigence | État |
|---|---|
| 1. SEO technique complet | ✅ |
| 2. Titres et descriptions uniques | ✅ 84/84, 0 doublon |
| 3. Sitemap XML auto-généré | ✅ 83 URL, 0 doublon, 100 % sur disque |
| 4. robots.txt correct | ✅ débloqué et vérifié |
| 5. Canonical | ✅ 84/84 conformes à l'URL réelle |
| 6. Open Graph | ✅ 84/84 |
| 7. Schema.org | ✅ 10 types, 0 erreur de parsing |
| 8. ALT descriptifs | ✅ images décoratives en `alt=""` + `aria-hidden` (correct), emblèmes nommés |
| 9. URL lisibles | ✅ `/3apic/mathematiques/theoreme-de-thales.html` |
| 10. Vitesse et CWV | ✅ LCP 68–140 ms, CLS ≈ 0, 9–10 requêtes |
| 11. Contenu crawlable | ✅ 29 056 mots en HTML statique |
| 12. Français + arabe | ✅ page arabe dédiée, hreflang exacts |
| 13. Pages 1APIC / 2APIC / 3APIC | ✅ 3 pages de niveau + 6 matière × niveau |
| 14. Maillage interne | ✅ 0 lien cassé, 5 axes de liaison par chapitre |
| 15. Mobile-first | ✅ mesuré en 390 px, CSS `@media` descendant |
| Vérification (exigence explicite) | ✅ `tools/seo/verify.py` → 0 échec, 0 avertissement |
| Préparation Search Console | ✅ `tools/seo/SEARCH-CONSOLE.md` |
