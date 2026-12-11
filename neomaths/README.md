# NeoMaths — Comprendre, apprendre et réussir.

Site éducatif premium pour le soutien scolaire en **mathématiques** et **physique-chimie**
au collège marocain (1APIC → 3APIC). Site statique, zéro dépendance à l'exécution,
avec bibliothèque interactive et **16 fiches PDF générées** (cours, corrigés, devoirs, examens).

**Direction artistique v2 « Éditorial »** : système de design unifié (tokens couleur/typo/espacement),
Fraunces + Manrope auto-hébergés, révélations en cascade, rail de progression de lecture,
explorateur de programme en trois zones, mosaïque de témoignages, contrastes AA.
Le détail des défauts corrigés est consigné dans [`AUDIT-v2.md`](AUDIT-v2.md).

---

## 1. Démarrage

```bash
# Aperçu local (aucune dépendance)
python3 -m http.server 8080
# → http://localhost:8080

# Reconstruire les pages HTML (après modification des templates)
npm install          # une seule fois
node build/build.js  # génère les 9 pages + assets/js/data.js

# Reconstruire les fiches PDF (nécessite Python)
pip install reportlab fonttools svglib pymupdf
python3 tools/make_pdfs.py
```

## 2. Structure

```
neomaths/
├── index.html                 Accueil
├── mathematiques.html         Cours de maths par niveau (1APIC/2APIC/3APIC)
├── physique.html              Cours de physique-chimie par niveau
├── exercices.html             Bibliothèque interactive (recherche + filtres)
├── tarifs.html                Formules : ponctuel / carnet 5 / carnet 10
├── a-propos.html              Vision, méthode, objectifs
├── contact.html               WhatsApp, e-mail, formulaire, réservation
├── mentions-legales.html      Mentions, confidentialité, cookies
├── 404.html
├── sitemap.xml · robots.txt · site.webmanifest
├── netlify.toml · vercel.json  Configurations de déploiement prêtes
│
├── assets/
│   ├── css/main.css           Design system complet (tokens, composants, responsive)
│   ├── js/site.js             Header, menu, recherche ⌘K, quiz, FAQ, formulaire
│   ├── js/library.js          Moteur de la bibliothèque (filtres + URL + tri)
│   ├── js/data.js             Index de recherche GÉNÉRÉ
│   ├── fonts/                 Manrope + Fraunces (variable, self-hosted, ~170 Ko)
│   ├── img/                   Emblème SVG, variantes ligne, OG 1200×630, favicon
│   └── files/maths|physique   Les 16 fiches PDF
│
├── build/build.js             Générateur de pages (EJS → HTML)
├── tools/
│   ├── templates/             Partials (head, header, footer, icônes) + pages
│   ├── content/
│   │   ├── curriculum.json    Programme : 64 chapitres + types de ressources
│   │   ├── sheets.js          SOURCE des fiches (textes, corrigés, exercices)
│   │   ├── sheets.json        Export consommé par le générateur PDF
│   │   ├── figures.js/.svg    Schémas vectoriels des fiches
│   │   └── pdf-meta.json      Pages/poids réels, GÉNÉRÉ
│   ├── make_pdfs.py           Orchestrateur PDF
│   ├── pdfkit.py              Moteur typographique (fractions, radicaux, exposants)
│   ├── doc.py                 Mise en page (couverture, corps, en-têtes)
│   ├── fonts.py               Instanciation des variables + fusion des symboles
│   └── make_logo.py           Génère l'emblème SVG
```

## 3. Identité visuelle

| Rôle | Valeur | Usage |
| --- | --- | --- |
| Navy | `#0B2347` | Titres, boutons, dominante |
| Navy nuit | `#071730` | Sections sombres |
| Or | `#C0902A` / `#E5B24C` | Accents, filets, boutons dorés |
| Jade | `#0E7466` | Matière physique-chimie, validations |
| Crème | `#FBF7EF` | Fond « papier » |
| Encre | `#12233F` / `#465773` | Texte |

**Typographie** : *Fraunces* (display, variable `opsz`/`wght`) pour les titres,
*Manrope* (variable `wght`) pour le corps. Auto-hébergées, aucune requête tierce.

**Motifs signature** : monogramme « N » lauré, cartes « carnet » à filets pointillés,
boutons à ombre décalée, trame de points sur fond crème.

## 4. Modifier le contenu

### Ajouter une fiche
1. Ajouter l'objet dans `tools/content/sheets.js` (`slug`, `subject`, `level`, `type`,
   `chapter`, `title`, `desc`, `minutes`, `body` en Markdown enrichi).
2. `node -e "fs.writeFileSync('tools/content/sheets.json', JSON.stringify(require('./tools/content/sheets.js'),null,1))"`
3. `python3 tools/make_pdfs.py` → le PDF apparaît dans `assets/files/…`
4. `node build/build.js` → pages, recherche et bibliothèque se mettent à jour.

### Syntaxe des fiches
- `` `3/8` `` → fraction empilée · `` `√30` `` · `` `√(9 + 16)` `` · `` `x²` `` via `^2`
- `## Titre` (section), `> encadré`, `| tableaux |`, `- listes`, `1. listes numérotées`
- `**gras**`, `*italique*`

### Modifier les tarifs
`tools/templates/pages/tarifs.ejs` — les montants sont dans le balisage (pas de base de données).

## 5. Ce qui est fonctionnel vs. à configurer

| Fonctionnalité | État |
| --- | --- |
| Navigation, responsive, menu mobile | ✅ fonctionnel |
| Recherche globale (⌘K / Ctrl+K) | ✅ fonctionnel (client, index généré) |
| Bibliothèque : recherche, filtres, tri, deep links | ✅ fonctionnel |
| Quiz interactif | ✅ fonctionnel |
| FAQ, onglets niveaux, animations | ✅ fonctionnel |
| Téléchargement / aperçu des PDF | ✅ fonctionnel |
| WhatsApp, e-mail, téléphone | ✅ fonctionnel (numéro à remplacer) |
| **Formulaire de contact** | ⚙️ ouvre un e-mail pré-rempli par défaut. Pour recevoir les demandes côté serveur, créez un endpoint (ex. Formspree) et renseignez `data-endpoint="https://formspree.io/f/xxxx"` sur le `<form>` dans `contact.ejs`. |
| **Réservation / paiement en ligne** | ⚙️ à connecter (Cal.com, Calendly, Stripe…). Actuellement : demande via WhatsApp ou formulaire. |
| **Comptes élèves / progression** | ⚙️ nécessite un backend (auth + base de données). Non inclus. |

### Personnalisation immédiate
- **Coordonnées** : `tools/site.json` (téléphone, e-mail, ville) — puis `npm run build`.
  Le numéro apparaît aussi dans les liens `wa.me` des templates (`site.phoneE164`).
- **Réseaux sociaux** : remplacer les URLs `facebook.com/neomaths`, etc.
- **Domaine** : `site.url` dans `tools/site.json` (canonical, OG, sitemap).

## 6. SEO & performance

- Balises `title`/`description` uniques, canonical, Open Graph + Twitter Cards (image 1200×630).
- **JSON-LD** : `EducationalOrganization` sur l'accueil, `CollectionPage`, `OfferCatalog` (tarifs).
- HTML sémantique, un seul `h1` par page, `aria-*` complets, lien d'évitement.
- Polices variables `preload` + `font-display: swap` (~170 Ko au total).
- CSS unique (~40 Ko), JS ~14 Ko, aucun framework — LCP très rapide.
- `sitemap.xml`, `robots.txt`, en-têtes de sécurité dans `netlify.toml` / `vercel.json`.

## 7. Accessibilité

- Contrastes conformes AA (or sur navy uniquement en grandes tailles / sur fond clair).
- Navigation clavier complète (menu, dialogues, onglets avec flèches, FAQ).
- `prefers-reduced-motion` respecté ; cibles tactiles ≥ 44 px.
- Formulaires labellisés, messages d'erreur explicitement annoncés (`aria-live`).

## 8. Aperçu local

Depuis le dossier `neomaths/` :

```bash
./build.sh                  # regénère PDF + pages + sitemap
python3 -m http.server 8080 # → http://localhost:8080
```

Pages : `/` · `/mathematiques.html` · `/physique.html` · `/exercices.html`
· `/tarifs.html` · `/a-propos.html` · `/contact.html`

## 9. Déploiement

1. `node build/build.js` puis `python3 tools/make_pdfs.py`.
2. Pousser le dossier entier sur Netlify / Vercel / GitHub Pages / un serveur statique.
3. Aucune variable d'environnement requise, aucun serveur nécessaire.

> Les mentions légales contiennent des champs à compléter (raison sociale, ICE/RC,
> hébergeur) avant la mise en ligne commerciale.

---
© NeoMaths — Comprendre, apprendre et réussir.
