# Mise en place — Google Search Console

Ce dossier contient la configuration technique SEO du site NeoMaths et la
procédure de raccordement à la Search Console. Les vérifications automatisées
sont dans `verify.py` (à la racine du dépôt) et le rapport dans
`SEO-RAPPORT.md`.

---

## 1. Vérifier la propriété

### Méthode recommandée : enregistrement DNS TXT

1. Ouvrir [Search Console](https://search.google.com/search-console) → **Ajouter une propriété**.
2. Choisir **Préfixe d'URL** : `https://neomaths.ma/`.
3. Choisir **Autre méthode** → **Nom de domaine** (ou « Préfixe d'URL → Balise HTML »).
4. Pour le DNS : ajouter un enregistrement `TXT` chez le registrar :

```
neomaths.ma.   TXT   "google-site-verification=VOTRE_JETON_ICI"   (TTL 3600)
```

5. Revenir dans Search Console et cliquer **Vérifier**. La propagation DNS
   peut prendre de quelques minutes à 48 h.

### Variante : balise HTML

Si le DNS n'est pas accessible, utiliser la balise `meta`. Elle doit être
placée dans `<head>`, sur **la page d'accueil** :

```html
<meta name="google-site-verification" content="VOTRE_JETON_ICI">
```

Pour l'insérer de façon pérenne dans ce dépôt, l'ajouter dans
`tools/templates/partials/head.ejs`, juste après `<meta name="theme-color">` :

```ejs
<meta name="google-site-verification" content="VOTRE_JETON_ICI">
```

Puis reconstruire : `node build/build.js`.

> Le `meta` doit être présent dans le HTML **servi**, pas injecté par
> JavaScript : les robots de vérification n'exécutent pas le JS.

---

## 2. Soumettre le sitemap

1. Dans Search Console → **Indexation → Sitemaps**.
2. Saisir `sitemap.xml` (l'URL complète est `https://neomaths.ma/sitemap.xml`).
3. Cliquer **Envoyer**.

Le sitemap est régénéré à chaque `node build/build.js` (83 URL : 11 pages
éditoriales, 6 pages matière × niveau, 3 pages de niveau, 64 chapitres,
1 page arabe).

Le fichier `robots.txt` contient déjà la ligne
`Sitemap: https://neomaths.ma/sitemap.xml`, ce qui permet à Google de le
découvrir même sans envoi manuel.

### Vérifier après envoi

- Statut **« Réussite »** dans les 24 h.
- **Indexation → Pages** : compter les URL indexées. Attendre 3 à 7 jours
  avant de conclure quoi que ce soit ; un sitemap neuf met plusieurs jours
  à être traité intégralement.

---

## 3. Contrôles à faire une fois la propriété vérifiée

| Écran | Ce qu'on vérifie | Attendu |
|---|---|---|
| **Pages** | Exclues par « Autre page avec balise canonique correcte » | 0 ou très peu (les URL de filtre `?subject=` redirigent vers la canonique) |
| **Pages** | « Détectée, actuellement non indexée » | Normal les premiers jours sur les 64 chapitres |
| **Expérience → Core Web Vitals** | LCP, INP, CLS | Mesures locales : LCP ≈ 70–140 ms, CLS ≈ 0 ; le terrain sera plus lent mais devrait rester « Bon » |
| **Améliorations → Fil d'Ariane** | BreadcrumbList valide | 73 URL avec fil d'Ariane |
| **Améliorations → FAQ** | FAQPage valide | Seulement les pages de chapitre (62) |
| **Améliorations → Quiz / Q&R** | — | Non applicable |
| **Aperçu des résultats enrichis** | Inspection d'URL sur 2–3 chapitres | Aucune erreur de données structurées |
| **Sécurité et actions manuelles** | Actions manuelles | Aucune |

---

## 4. Inspecter une URL (avant indexation)

Pour accélérer la prise en compte des 64 pages de chapitre :

1. **Inspection de l'URL** → coller une URL de chapitre.
2. Vérifier que « Page est disponible sur Google » **ou** « URL est sur Google ».
3. Cliquer **Tester l'URL en direct** → onglet **HTML rendu** : vérifier que
   le contenu du chapitre (notions, méthode, FAQ) apparaît bien sans JS.
   Il doit être présent : les pages sont générées statiquement.
4. Cliquer **Demander une indexation** (quota : ~10/jour).

Prioriser : accueil, 3 pages de niveau, 6 pages matière × niveau, puis les
chapitres de physique et de mathématiques les plus recherchés
(3APIC en premier, l'examen régional est la requête la plus forte).

---

## 5. Ce qu'il ne faut pas faire

- **Ne pas** soumettre les URL avec paramètres (`?subject=maths&level=1APIC…`) :
  elles ont déjà une canonique vers la page propre.
- **Ne pas** ajouter de `hreflang` vers `/ar.html` depuis les pages de chapitre :
  la version arabe ne couvre pas ces pages. C'est déjà géré ainsi (seule
  l'accueil déclare `ar-MA`).
- **Ne pas** mettre `noindex` sur les pages de chapitre : ce sont elles qui
  doivent capter les requêtes « cours maths 3APIC chapitre X ».
- **Ne pas** bloquer les PDF dans `robots.txt` : ils sont
  téléchargeables et contiennent le contenu que les élèves cherchent. Le
  fichier `robots.txt` du dépôt ne les bloque plus.

---

## 6. Suivi mensuel

| Date | Action | Indicateur |
|---|---|---|
| J+3 | Vérifier la couverture d'indexation | % de pages indexées |
| J+7 | Lire le rapport **Pages** | Motifs d'exclusion inattendus |
| J+30 | Comparer **Performances** : requêtes/impressions | Requêtes cibles (voir ci-dessous) |
| Chaque mois | Vérifier **Core Web Vitals** | Statut « Bon » |

### Requêtes cibles à surveiller

- `neomaths maroc`
- `cours de mathématiques collège maroc`
- `exercices corrigés 1apic` / `2apic` / `3apic`
- `examens régionaux corrigés maroc`
- `cours de physique collège maroc`
- `soutien scolaire mathématiques maroc`

Si une requête cible reste à 0 impression après 30 jours, le problème est
en général le **titre** ou l'**intitulé de page** qui ne reprend pas
l'expression visée, pas la technique.
