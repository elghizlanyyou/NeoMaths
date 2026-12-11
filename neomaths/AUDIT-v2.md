# NeoMaths — Audit UI/UX v1 → refonte v2

Relevé effectué sur la version 1 (captures Plein-page 1440 px, Playwright), puis refonte.
La colonne « Statut » indique l'état **après** la refonte v2.

| # | Défaut relevé (v1) | Gravité | Correction v2 | Statut |
|---|---|---|---|---|
| 1 | Explorateur de niveaux : `grid-template-columns` à 2 colonnes alors qu'aucun élément de droite n'existait → ~700 px de vide sous les onglets | Critique | Vraie grille 3 zones : intro collante \| chapitres maths \| chapitres physique, alimentée par le JSON du programme | ✅ |
| 2 | Barres de progression `.meter i` à **0 px** (sélecteur `.is-inview` posé sur un parent inexistant) | Critique | `.meter.is-inview i{width:var(--w)}` + l'observer pose aussi la classe sur `.meter` et rejoue l'animation à chaque changement d'onglet | ✅ 193 px mesurés |
| 3 | Six rayons de bordure différents, trois familles d'ombres | Élevée | Échelle unique : rayons 8/14/20/28/pill, ombres `--sh-1..3` teintées navy | ✅ |
| 4 | Texte doré `#C0902A` sur crème ≈ 3,4:1 | Élevée (AA) | `--gold-700 #8A5F14` (5,2:1) pour le texte, `--gold-500` réservé aux traits ; `--ink-3` assombri à 5,1:1 sur sable | ✅ |
| 5 | Onglets de niveau tronqués sur deux lignes (« 1APIC / 1ʳᵉ ») | Élevée | Onglet = libellé + sous-ligne dans un `<span>`, pastille active navy, clavier ←/→/Home/End | ✅ |
| 6 | Rythme des bandes monotone (crème / crème2 en alternance) | Moyenne | Séquence crème → sable → navy (méthode) → crème → sable → crème → navy (CTA) | ✅ |
| 7 | Trois témoignages identiques, aucune hiérarchie | Moyenne | Mosaïque éditoriale 12 colonnes : 1 carte featured navy (résultat chiffré + 3 preuves) + 2 cartes secondaires | ✅ |
| 8 | Aucun indicateur de lecture ni d'état de défilement | Moyenne | Rail de progression doré + header qui se compacte (`is-stuck`) | ✅ |
| 9 | Menu mobile plat, sans focus | Moyenne | Overlay plein écran navy, entrées numérotées avec cascade, verrou de scroll, Échap + restitution du focus | ✅ |
| 10 | Anneaux de focus incohérents | Moyenne | `:focus-visible` unique (anneau navy + halo), appliqué à tous les contrôles | ✅ |
| 11 | Pastilles de niveau redondantes dans le hero | Faible | Remplacées par une rangée de preuve sociale (niveaux + label « programme officiel relu ») | ✅ |
| 12 | Compteurs à « 0 » sans JS / à l'impression | Faible | Valeur finale rendue en HTML ; JS ne fait qu'animer depuis 0 | ✅ |

## Direction v2 « Éditorial »

- **Typographie** : Fraunces (variable, axes `opsz`/`SOFT`/`WONK`) pour les titres, Manrope pour l'interface.
  Échelle `clamp()` unique, interlettrage −0.025/−0.032 em, `word-spacing .06em` (l'espace de Fraunces est étroit),
  chiffres tabulaires pour les prix et les statistiques.
- **Couleur** : une famille navy, une famille or, un jade (physique), des neutres chauds ; plus aucune valeur codée en dur dans les gabarits.
- **Composition** : bandes alternées, titres de section en deux colonnes, cartes « carnet » crème à liseré pointillé, filet or.
- **Mouvement** : `cubic-bezier(.16,1,.3,1)`, révélation en cascade (`data-delay` 1→5) avec léger flou, entrée du hero ligne par ligne, marquee des chapitres au survol ; tout est neutralisé sous `prefers-reduced-motion`.
- **Accessibilité** : cibles ≥ 44 px, contrastes AA vérifiés (voir tableau), `aria-selected`/`aria-expanded` tenus par le JS, dialogue de recherche avec `role="listbox"` et navigation clavier, lien d'évitement.

## Contrôles automatisés

```
./build.sh                 9 pages · 16 fiches · 64 chapitres · sitemap 24 URLs
/tmp/qa.py                 filtres, deep-links, Ctrl+K, quiz, onglets, FAQ, mobile → 0 échec
/tmp/links.py              643 liens/actifs internes → tous résolus
console                    0 erreur sur les 7 pages
scrollWidth mobile         390 px (aucun débordement horizontal)
```
