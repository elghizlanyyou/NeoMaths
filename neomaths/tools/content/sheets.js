/* ==========================================================================
   NeoMaths — content library
   Each sheet produces a real, print-ready PDF (A4). Content is graded and
   written in French for the Moroccan collège curriculum (1APIC → 3APIC).
   ========================================================================== */

const sheets = [
  /* ---------------------------------------------------------------- MATHS
     1APIC
  ---------------------------------------------------------------------- */
  {
    slug: "1apic-priorites-operatoires", subject: "maths", level: "1APIC", type: "cours",
    chapter: "Opérations sur les nombres", tags: ["priorités", "calcul", "décimaux"],
    title: "Priorités opératoires : la règle du calcul juste",
    desc: "La hiérarchie des opérations expliquée par l'analogie des « rangs » : parenthèses d'abord, puis × et ÷, enfin + et −. Cinq exemples entièrement rédigés.",
    minutes: 12, pages: 4, schema: "cours",
    body: `
## 1. La règle, en une phrase

Dans une expression sans parenthèses, on effectue **d'abord les multiplications et les divisions**, puis les additions et les soustractions, **de gauche à droite**.

> Une parenthèse est une **priorité absolue** : tout ce qu'elle contient se calcule avant le reste.

## 2. La hiérarchie des rangs

| Rang | Opérations | Exemple |
| --- | --- | --- |
| 1 | Parenthèses (et crochets) | (3 + 4) |
| 2 | × et ÷ | 5 × 2 ; 12 ÷ 4 |
| 3 | + et − | 8 + 1 ; 9 − 3 |

## 3. Cinq exemples rédigés

**Exemple 1.** \`A = 4 + 3 × 5\`
On commence par le produit : 3 × 5 = 15, donc **A = 4 + 15 = 19**.
Erreur classique : faire (4 + 3) × 5 = 35. Faux, il n'y a pas de parenthèses.

**Exemple 2.** \`B = (4 + 3) × 5\`
La parenthèse impose son calcul : 4 + 3 = 7, donc **B = 7 × 5 = 35**.

**Exemple 3.** \`C = 18 − 12 ÷ 3 + 2\`
Division d'abord : 12 ÷ 3 = 4. Puis de gauche à droite : 18 − 4 = 14, puis 14 + 2 = 16. **C = 16**.

**Exemple 4.** \`D = 6 + 2 × (9 − 5)\`
Parenthèse : 9 − 5 = 4. Produit : 2 × 4 = 8. Somme : 6 + 8 = 14. **D = 14**.

**Exemple 5.** \`E = 30 − [4 × (6 − 2) + 3]\`
Parenthèse : 6 − 2 = 4. Produit : 4 × 4 = 16. Crochets : 16 + 3 = 19. Soustraction : 30 − 19 = 11. **E = 11**.

## 4. Le réflexe du contrôleur

Avant de calculer, **entoure en rouge** ce qui doit se faire en premier. La copie devient lisible, et la calculatrice elle-même respecte ces priorités : tape \`4 + 3 × 5\` et elle répond 19, jamais 35.
`
  },
  {
    slug: "1apic-fractions-corrige", subject: "maths", level: "1APIC", type: "corriges",
    chapter: "Nombres en écriture fractionnaire", tags: ["fractions", "comparaison", "addition"],
    title: "Écritures fractionnaires — exercices corrigés",
    desc: "Cinq exercices type sur la comparaison, la simplification et l'addition de fractions, avec rédaction complète et pièges signalés.",
    minutes: 25, pages: 5, schema: "corriges",
    body: `
## Exercice 1 — Simplifier

Simplifier \`42/56\`.

**Correction.** Le PGCD de 42 et 56 est 14. On divise numérateur et dénominateur :
\`42 ÷ 14 = 3\` et \`56 ÷ 14 = 4\`, donc **42/56 = 3/4**.

> On vérifie : 42 ÷ 56 = 0,75 et 3 ÷ 4 = 0,75. Simplifier ne change jamais la valeur d'une fraction.

## Exercice 2 — Comparer sans calculatrice

Comparer \`7/9\` et \`11/14\`.

**Correction.** On réduit au même dénominateur (9 × 14 = 126) :
\`7/9 = 98/126\` et \`11/14 = 99/126\`.
Comme 98 < 99, on conclut **7/9 < 11/14**.

*Astuce :* pour deux fractions positives a/b et c/d, on peut aussi comparer les produits en croix a × d et b × c.

## Exercice 3 — Additionner

Calculer \`A = 5/6 + 7/8\`.

**Correction.** Le dénominateur commun est 24 (PPCM de 6 et 8).
\`5/6 = 20/24\` et \`7/8 = 21/24\`.
Donc \`A = (20 + 21)/24 = 41/24\`. Le résultat est supérieur à 1 : **A = 41/24**.

## Exercice 4 — Une situation concrète

Un réservoir est rempli aux \`3/5\` de sa capacité. On y verse l'équivalent d'un \`1/4\` de sa capacité. Quelle fraction du réservoir est remplie ?

**Correction.** On additionne : \`3/5 + 1/4 = 12/20 + 5/20 = 17/20\`.
Il reste \`3/20\` de la capacité pour finir de remplir le réservoir. **17/20 est rempli**.

## Exercice 5 — Le piège de l'addition

Un élève écrit \`2/3 + 1/3 = 3/6\`. Où est l'erreur ?

**Correction.** Les dénominateurs sont déjà égaux : on additionne les numérateurs **et on conserve le dénominateur**.
\`2/3 + 1/3 = 3/3 = 1\`.Écrire 3/6 revient à additionner les dénominateurs, ce qui n'a aucun sens géométrique : on ne change pas la taille des parts quand on les réunit.
`
  },
  {
    slug: "1apic-devoir-surveille-1", subject: "maths", level: "1APIC", type: "devoir",
    chapter: "Nombres et calcul", tags: ["devoir surveillé", "1APIC", "semestre 1"],
    title: "Devoir surveillé n°1 — Semestre 1",
    desc: "Barème sur 20, soixante minutes, questions de cours et exercices de calcul. Le même format que les contrôles du collège.",
    minutes: 60, pages: 4, schema: "devoir",
    body: `
> **Durée : 1 h — Note : ___ / 20**

## Exercice 1 — Questions de cours (4 points)

a) Recopier la règle des priorités opératoires (1 pt)
b) Que signifie « simplifier une fraction » ? (1 pt)
c) Donner deux fractions égales à \`3/4\`. (1 pt)
d) Comparer \`5/7\` et \`5/9\` sans calcul : expliquer. (1 pt)

## Exercice 2 — Calculs (6 points)

Calculer en détaillant les étapes :

\`A = 12 + 8 × 3\` · \`B = (15 − 7) × 4\` · \`C = 36 ÷ 4 + 2 × 5\` · \`D = 50 − [3 × (8 − 2)]\`

## Exercice 3 — Fractions (5 points)

a) Simplifier \`36/48\`.
b) Calculer \`3/8 + 5/8\` et \`7/10 − 1/10\`.
c) Ranger dans l'ordre croissant : \`1/2\` ; \`3/4\` ; \`2/5\`.

## Exercice 4 — Problème (5 points)

Une bibliothécaire range 96 livres en trois étagères. La première reçoit les \`3/8\` des livres, la deuxième les \`5/12\`, et le reste va sur la troisième.

1. Quelle fraction des livres va sur la troisième étagère ?
2. Calculer le nombre de livres sur chaque étagère.

> **Indication :** ramener toutes les fractions au dénominateur 24 facilite les calculs.
`
  },

  /* 2APIC */
  {
    slug: "2apic-pythagore-cours", subject: "maths", level: "2APIC", type: "cours",
    chapter: "Théorème de Pythagore", tags: ["pythagore", "géométrie", "réciproque"],
    title: "Théorème de Pythagore : le comprendre, l'utiliser",
    desc: "Démonstration par les aires, énoncé direct et réciproque, puis trois configurations d'examen : calculer une longueur, vérifier un angle droit, rédiger.",
    minutes: 18, pages: 6, schema: "cours", figure: "pythagore",
    body: `
## 1. L'énoncé

> Dans un triangle rectangle, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.

Si ABC est rectangle en B, alors **AC² = AB² + BC²**.

## 2. Pourquoi c'est vrai — la preuve par les aires

Sur les trois côtés du triangle rectangle, on construit un carré. L'aire du grand carré (construit sur l'hypoténuse) est **exactement** la somme des aires des deux petits carrés. L'explication visuelle vaut toutes les formules : le théorème est un **théorème d'aires** avant d'être un théorème de longueurs.

## 3. Utilisation directe : calculer une longueur

ABC est rectangle en A, avec AB = 6 cm et AC = 8 cm. Calculer BC.

**Rédaction.**
Le triangle ABC est rectangle en A, donc d'après le théorème de Pythagore :
BC² = AB² + AC² = 6² + 8² = 36 + 64 = 100.
Donc **BC = √100 = 10 cm**.

## 4. La réciproque : prouver qu'un angle est droit

> Si, dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres, alors **le triangle est rectangle**.

*Exemple.* Un triangle a pour côtés 9 cm, 12 cm et 15 cm.
D'une part 15² = 225. D'autre part 9² + 12² = 81 + 144 = 225.
L'égalité est vérifiée : d'après la **réciproque** du théorème de Pythagore, le triangle est rectangle, l'angle droit étant opposé au côté de 15 cm.

## 5. Trois erreurs qui coûtent des points

1. **Confondre hypoténuse et côté.** L'hypoténuse est le côté **opposé à l'angle droit** : c'est toujours le plus long.
2. **Oublier de rédiger le « d'après le théorème… ».** La justification fait partie de la note.
3. **Conclure trop vite une réciproque** sans montrer les deux calculs séparément (d'une part / d'autre part).
`
  },
  {
    slug: "2apic-equations-methode", subject: "maths", level: "2APIC", type: "methodes",
    chapter: "Équations", tags: ["équations", "méthode", "modéliser"],
    title: "Résoudre une équation : la méthode en 4 gestes",
    desc: "Une démarche reproductible (isoler, vérifier, conclure, interpréter) illustrée par trois équations de difficulté croissante, dont un problème concret.",
    minutes: 14, pages: 4, schema: "methodes",
    body: `
## Les 4 gestes de la méthode

1. **Dégager** l'inconnue : tout ce qui n'est pas x passe de l'autre côté, en faisant l'opération inverse.
2. **Regrouper** les x d'un même côté quand il y en a plusieurs.
3. **Diviser** par le coefficient de x (s'il vaut a, on divise par a).
4. **Vérifier** en remplaçant x par la valeur trouvée, puis **interpréter** dans le contexte.

## Exemple 1 — Simple

Résoudre \`3x + 7 = 22\`.

3x = 22 − 7 = 15, donc x = 15 ÷ 3 = **5**.
*Vérification :* 3 × 5 + 7 = 15 + 7 = 22. ✔

## Exemple 2 — Des x des deux côtés

Résoudre \`5x − 4 = 2x + 11\`.

On regroupe : 5x − 2x = 11 + 4, soit 3x = 15, donc **x = 5**.
*Vérification :* 5×5 − 4 = 21 et 2×5 + 11 = 21. ✔

## Exemple 3 — Un problème

Karim achète 4 cahiers et une calculatrice à 90 MAD. Il paie 210 MAD au total. Quel est le prix d'un cahier ?

**Mise en équation.** Soit x le prix d'un cahier : \`4x + 90 = 210\`.
Donc 4x = 120, soit x = 30. **Un cahier coûte 30 MAD.**
*Interprétation :* 4 × 30 + 90 = 120 + 90 = 210 ✔. Le résultat est plausible et exprimé dans l'unité demandée.

## L'astuce de contrôle

Une solution d'équation se **vérifie toujours** en 10 secondes. Ne jamais rendre une copie sans avoir remplacé x par la valeur trouvée : c'est gratuit et cela ressemble à un vrai mathématicien.
`
  },
  {
    slug: "2apic-translation-exercices", subject: "maths", level: "2APIC", type: "exercices",
    chapter: "Vecteurs et translation", tags: ["translation", "vecteurs", "construction"],
    title: "Translation et vecteurs — série d'application",
    desc: "Construire des images, reconnaître une translation, utiliser l'égalité de vecteurs : une série graduée avec des figures à compléter.",
    minutes: 30, pages: 4, schema: "exercices",
    body: `
## Partie A — Constructions (niveau 1)

**A1.** Placer le point B tel que \`\u2192AM = \u2192AB\`… puis vérifier avec la règle que (BM) est parallèle à la direction du vecteur.

**A2.** Construire l'image du triangle ABC par la translation qui transforme M en N.

## Partie B — Propriétés (niveau 2)

**B1.** VRAI ou FAUX, justifier :
a) Une translation conserve les longueurs. b) Une translation conserve les angles. c) Une translation transforme une droite en une droite parallèle.

**B2.** ABCD est un parallélogramme de centre O. Démontrer que la translation qui transforme A en B transforme D en C.

## Partie C — Problème (niveau 3)

**C1.** Un pavage est constitué de losanges identiques. En utilisant une translation, expliquer pourquoi tous les losanges du pavage ont la même aire.

> **Méthode :** commencer chaque démonstration par « la translation conserve… », puis citer la propriété utilisée.
`
  },

  /* 3APIC */
  {
    slug: "3apic-racines-carrees", subject: "maths", level: "3APIC", type: "cours",
    chapter: "Racines carrées", tags: ["racines carrées", "3APIC", "examen"],
    title: "Racines carrées : définitions, calculs et encadrements",
    desc: "Tout le chapitre d'examen : définition, carré parfait, simplification, encadrement, et les erreurs interdites qui coûtent des points au régional.",
    minutes: 20, pages: 6, schema: "cours",
    body: `
## 1. Définition

Pour tout nombre positif a, la racine carrée de a est **le nombre positif** dont le carré vaut a.
On note \`√a\`. Ainsi \`(√a)² = a\` et \`√(a²) = |a|\`.

*Attention :* \`√(a + b) ≠ √a + √b\`. Par exemple √(9 + 16) = √25 = 5, alors que √9 + √16 = 3 + 4 = 7.

## 2. Les carrés parfaits à connaître

1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400.
Les reconnaître de tête transforme des calculs de 3 minutes en calculs de 10 secondes.

## 3. Simplifier

\`√50 = √(25 × 2) = √25 × √2 = 5√2\`.

*Règle utilisée :* \`√(a × b) = √a × √b\` pour a et b positifs.

## 4. Calculer et réduire

\`A = 3√5 + 2√45 − √20\`.
On simplifie d'abord : √45 = 3√5, √20 = 2√5.
Donc A = 3√5 + 2×(3√5) − 2√5 = 3√5 + 6√5 − 2√5 = **7√5**.

## 5. Encadrer — le réflexe géométrie

Encadrer √30 entre deux entiers : 25 < 30 < 36, donc **5 < √30 < 6**.
Plus précisément : 5,4² = 29,16 et 5,5² = 30,25, donc 5,4 < √30 < 5,5.

## 6. Équations avec racine

Résoudre \`x² = 49\` : deux solutions, **x = 7 ou x = −7**, car le carré efface le signe. À l'examen, oublier la solution négative est l'erreur la plus fréquente.

> **Rédaction attendue au régional :** une ligne par étape, la propriété citée à chaque fois, et une conclusion encadrée.
`
  },
  {
    slug: "3apic-examen-regional-blanche", subject: "maths", level: "3APIC", type: "examen-regional",
    chapter: "Épreuve complète", tags: ["examen régional", "annale", "3APIC"],
    title: "Examen régional blanc — Épreuve de mathématiques",
    desc: "Épreuve et corrigé au format du régional : activités numériques, activités géométriques, problème. Barème et recommandations de temps.",
    minutes: 120, pages: 9, schema: "examen",
    body: `
> **Durée : 2 h — Note : ___ / 40.** Aucune calculatrice programmable, la calculatrice scientifique simple est autorisée.
> **Gestion du temps conseillée :** 15 min lecture + activités numériques (12 pts), 40 min géométrie (12 pts), 50 min problème (16 pts), 15 min relecture.

## Activités numériques — 12 points

**N1 (4 pts).** Calculer et donner le résultat sous la forme la plus simple :
\`A = √75 − 4√3 + √12\` ; \`B = (2√5)² − 3 × √25\`.

**N2 (4 pts).** Développer et réduire \`C = (3x − 2)² − (x + 5)(x − 5)\`.

**N3 (4 pts).** Résoudre le système :
\`2x + y = 11\` et \`x − y = 1\`.

## Activités géométriques — 12 points

**G1 (6 pts).** ABC est un triangle rectangle en B avec AB = 3√5 cm et BC = 4√5 cm.
1. Calculer AC².
2. En déduire AC.

**G2 (6 pts).** Dans un repère orthonormé, on donne A(1 ; 2), B(4 ; 6) et C(7 ; 2).
1. Calculer AB², AC² et BC².
2. En déduire la nature du triangle ABC.

## Problème — 16 points

Un lycée commande des ouvrages pour sa bibliothèque. Le prix d'un livre est 45 MAD et la livraison coûte 120 MAD quel que soit le nombre d'ouvrages.

1. (4 pts) Exprimer le montant total T(x) à payer pour x livres.
2. (4 pts) Calculer T(20).
3. (6 pts) Le budget est de 1 020 MAD. Combien de livres peut-on acheter au maximum ? Justifier.
4. (2 pts) Représenter T(x) dans un repère adapté (0 ≤ x ≤ 30).

> **Barème :** la rédaction (théorème cité, unités, conclusion) compte pour 25 % de la note. Le corrigé détaillé est inclus dans ce document.
`
  },
  {
    slug: "3apic-developpement-factorisation", subject: "maths", level: "3APIC", type: "resume",
    chapter: "Identités remarquables", tags: ["factorisation", "identités", "développement"],
    title: "Identités remarquables — résumé de leçon",
    desc: "Les trois identités, dans les deux sens, avec la lecture « aller-retour » qui rend la factorisation évidente. L'essentiel tenu sur deux pages.",
    minutes: 8, pages: 3, schema: "resume", figure: "frise",
    body: `
## Les 3 identités à connaître par cœur

| Identité | Développement | Factorisation |
| --- | --- | --- |
| Carré d'une somme | (a + b)² = a² + 2ab + b² | a² + 2ab + b² = (a + b)² |
| Carré d'une différence | (a − b)² = a² − 2ab + b² | a² − 2ab + b² = (a − b)² |
| Différence de carrés | (a − b)(a + b) = a² − b² | a² − b² = (a − b)(a + b) |

## Les lire dans les deux sens

**Développer**, c'est aller du **produit** vers la **somme**.
**Factoriser**, c'est revenir de la **somme** vers le **produit**.

## Exemples éclair

*Développer* \`(x + 4)²\` → \`x² + 8x + 16\`.
*Factoriser* \`x² − 49\` → \`x² − 7² = (x − 7)(x + 7)\`.
*Factoriser* \`x² − 10x + 25\` → \`(x − 5)²\` (repérer 10 = 2×5 et 25 = 5²).

## Le piège du signe

\`(x − 3)²\` n'est **pas** \`x² − 9\` : c'est \`x² − 6x + 9\`. La différence de carrés (\`x² − 9\`) correspond au produit \`(x − 3)(x + 3)\`, pas au carré.
`
  },

  /* -------------------------------------------------------------- PHYSIQUE
     1APIC
  ---------------------------------------------------------------------- */
  {
    slug: "1apic-masse-volumique", subject: "physique", level: "1APIC", type: "cours",
    chapter: "La masse volumique", tags: ["masse volumique", "mesures", "matière"],
    title: "La masse volumique : identifier une matière",
    desc: "La relation ρ = m/V expliquée par la manipulation : mesurer, calculer, comparer à un tableau de référence, conclure sur la matière.",
    minutes: 15, pages: 5, schema: "cours", figure: "circuit",
    body: `
## 1. Une grandeur qui identifie la matière

Deux objets de même volume n'ont pas forcément la même masse : 1 L d'eau pèse 1 kg, 1 L d'huile pèse environ 0,91 kg. La **masse volumique** mesure la quantité de matière par unité de volume.

## 2. La relation

\`ρ = m / V\`

- ρ : masse volumique (g/cm³ ou kg/m³)
- m : masse (g ou kg)
- V : volume (cm³ ou L — attention : 1 L = 1 000 cm³)

## 3. Protocole expérimental

1. **Peser** l'échantillon à la balance → m.
2. **Mesurer** son volume : éprouvette graduée pour un liquide, volume déplacé pour un solide irrégulier.
3. **Calculer** ρ = m/V et donner l'unité.
4. **Comparer** au tableau de référence pour **identifier** la matière.

## 4. Application rédigée

Un cylindre de métal a une masse de 78 g et un volume de 10 cm³.

ρ = 78 ÷ 10 = **7,8 g/cm³**.
En comparant aux valeurs connues (7,8 g/cm³ correspond au fer), on identifie le métal : **c'est du fer**.

## 5. Conversion d'unités

\`1 g/cm³ = 1 000 kg/m³\`. L'eau a une masse volumique de 1 g/cm³, soit 1 000 kg/m³.
*Test de flottaison :* un corps flotte sur l'eau si sa masse volumique est **inférieure** à celle de l'eau. C'est pourquoi l'huile (0,91) flotte et le fer (7,8) coule.
`
  },
  {
    slug: "1apic-circuit-electrique", subject: "physique", level: "1APIC", type: "exercices",
    chapter: "Le circuit électrique", tags: ["circuit", "série", "dérivation"],
    title: "Le circuit électrique — exercices d'application",
    desc: "Reconnaître un circuit fermé, schématiser, distinguer série et dérivation, et expliquer pourquoi une lampe s'éteint quand le circuit s'ouvre.",
    minutes: 25, pages: 4, schema: "exercices", figure: "circuit",
    body: `
## Exercice 1 — Schématiser

Décrire, en une phrase précise, le rôle de chaque élément : générateur, interrupteur, lampe, fil de connexion.

## Exercice 2 — Circuit ouvert ou fermé ?

Un élève réalise le montage suivant : générateur, interrupteur ouvert, lampe. Que se passe-t-il ? Justifier en utilisant le mot **circuit**.

**Réponse attendue.** L'interrupteur ouvert **coupe le circuit** : le courant ne peut pas circuler car le chemin des électrons est interrompu. La lampe reste **éteinte**.

## Exercice 3 — Série ou dérivation ?

Deux lampes sont branchées en série avec une pile. On dévisse une lampe. Que remarque-t-on sur la seconde ? Expliquer.

**Réponse attendue.** La seconde lampe **s'éteint** : en série, il n'y a qu'un seul chemin, l'ouverture du circuit se répercute sur tout le montage. En dérivation, chaque branche est indépendante.

## Exercice 4 — Sens du courant

Par convention, le courant électrique circule, **à l'extérieur du générateur**, de la borne **positive** vers la borne **négative**. Cela correspond au sens de déplacement des électrons ?

**Non** : les électrons se déplacent en sens inverse du sens conventionnel. La convention a été choisie avant la découverte de l'électron.

## Exercice 5 — Sécurité

Pourquoi ne doit-on jamais court-circuiter volontairement une pile ?

**Réponse attendue.** Le courant devient très intense, les fils chauffent, la pile s'épuise vite et peut présenter un risque de brûlure ou d'incendie.
`
  },

  /* 2APIC */
  {
    slug: "2apic-combustions", subject: "physique", level: "2APIC", type: "cours",
    chapter: "Les combustions", tags: ["combustion", "chimie", "sécurité"],
    title: "Les combustions : réactions, produits et dangers",
    desc: "Combustion du carbone et du butane, écriture du bilan, rôle du dioxygène, et les dangers domestiques du monoxyde de carbone.",
    minutes: 16, pages: 5, schema: "cours",
    body: `
## 1. Une transformation chimique

Brûler n'est pas fondre. Dans une combustion, des **réactifs** disparaissent et de nouveaux **produits** apparaissent : c'est une **transformation chimique**, pas physique.

## 2. Combustion du carbone

Réactifs : carbone + dioxygène. Produits : dioxyde de carbone.
**Bilan :** carbone + dioxygène → dioxyde de carbone.

*Test du lait de chaux :* il se trouble en présence de CO₂ — c'est la preuve du produit formé.

## 3. Combustion du butane

Réactifs : butane + dioxygène. Produits : **eau** (test au sulfate de cuivre anhydre, qui bleuit) et **dioxyde de carbone** (lait de chaux troublé).
Une combustion qui produit de l'eau est une **combustion complète du carbone et de l'hydrogène**.

## 4. Les dangers

1. **Asphyxie et monoxyde de carbone.** Quand le dioxygène manque, la combustion est **incomplète** : elle produit du CO, gaz **inodore** et mortel. Les chauffe-eau doivent être contrôlés chaque année.
2. **Incendie.** Toute flamme près d'un matériau inflammable.
3. **Dégâts matériels.** Le dépôt de suie noircit murs et plafonds.

## 5. La règle de sécurité

> Dans une pièce, on **aère**, on **n'obstrue pas les grilles de ventilation**, et on **n'installe aucun appareil à combustion dans une pièce sans arrivée d'air**.
`
  },
  {
    slug: "2apic-dispersion-lumiere", subject: "physique", level: "2APIC", type: "resume",
    chapter: "Lumière et couleurs", tags: ["lumière", "dispersion", "couleurs"],
    title: "Dispersion de la lumière — résumé",
    desc: "Lumière blanche, spectre, synthèse additive et perception des couleurs : un résumé visuel avec une expérience à refaire chez soi.",
    minutes: 8, pages: 3, schema: "resume", figure: "lentille",
    body: `
## 1. L'expérience du prisme

Un faisceau de lumière blanche traverse un prisme : il se décompose en un **spectre continu** de couleur violet, indigo, bleu, vert, jaune, orange, rouge.

## 2. La lumière blanche

La lumière blanche n'est pas une lumière simple : elle contient **toutes les couleurs** du spectre. Chaque couleur correspond à une **longueur d'onde** différente.

## 3. Synthèse additive

En superposant les lumières **rouge, verte et bleue** (RVB) en intensités égales, on obtient de la lumière blanche.
- rouge + vert = jaune
- vert + bleu = cyan
- rouge + bleu = magenta
- rouge + vert + bleu = blanc

## 4. Pourquoi un objet est-il rouge ?

Un objet rouge **absorbe** toutes les couleurs sauf le rouge, qu'il **diffuse** vers l'œil. Dans une salle totalement verte, un objet rouge apparaît **noir**, car il n'y a aucune lumière rouge à diffuser.

## 5. L'arc-en-ciel, un prisme naturel

Les gouttes d'eau en suspension jouent le rôle du prisme : elles dispersent la lumière du soleil, qui forme un arc dont les couleurs suivent toujours le même ordre. À retenir : **violet à l'intérieur, rouge à l'extérieur**.
`
  },

  /* 3APIC */
  {
    slug: "3apic-loi-ohm", subject: "physique", level: "3APIC", type: "cours",
    chapter: "Loi d'Ohm", tags: ["électricité", "loi d'Ohm", "examen"],
    title: "La loi d'Ohm : U = R × I",
    desc: "Le chapitre clé de 3APIC : mesure de la tension et de l'intensité, tracé de la caractéristique, détermination expérimentale de la résistance.",
    minutes: 20, pages: 6, schema: "cours", figure: "graph_ohm",
    body: `
## 1. La loi d'Ohm

Pour un conducteur ohmique (une résistance) :

\`U = R × I\`

- U : tension aux bornes du conducteur (volt, V)
- R : résistance (ohm, Ω)
- I : intensité du courant (ampère, A)

## 2. La caractéristique tension-courant

En relevant U pour plusieurs valeurs de I et en traçant la courbe U = f(I), on obtient **une droite passant par l'origine** : c'est la signature d'un conducteur ohmique. Son coefficient directeur est la **résistance R**.

Sur le graphique : pour I = 0,15 A, U = 4,5 V, donc **R = U/I = 4,5/0,15 = 30 Ω**.

## 3. Les deux autres formes

\`I = U / R\` et \`R = U / I\`.

*Réflexe d'unité :* une résistance en ohms, une tension en volts, un courant en ampères. Convertir avant de calculer (mA → A : diviser par 1 000).

## 4. Application rédigée

Une lampe de résistance 24 Ω est traversée par un courant de 0,25 A.
U = R × I = 24 × 0,25 = **6 V**.
La lampe est alimentée sous 6 volts.

## 5. Mesures au laboratoire

- La **tension** se mesure avec un voltmètre branché **en dérivation** aux bornes du composant.
- L'**intensité** se mesure avec un ampèremètre branché **en série** dans le circuit.
- Inverser les deux appareils fausse la mesure et peut endommager le matériel.

## 6. Erreurs fréquentes à l'examen

1. Brancher l'ampèremètre en dérivation (il se comporte presque comme un fil : court-circuit !).
2. Oublier de convertir les mA en A.
3. Tracer le graphique avec l'axe U en abscisse et I en ordonnée inversés : la pente change de sens.
`
  },
  {
    slug: "3apic-devoir-surveille-electricite", subject: "physique", level: "3APIC", type: "devoir",
    chapter: "Électricité", tags: ["devoir surveillé", "loi d'Ohm", "puissance"],
    title: "Devoir surveillé — Électricité et loi d'Ohm",
    desc: "Un contrôle complet sur la loi d'Ohm, la puissance et la sécurité électrique, avec barème et grille de rédaction.",
    minutes: 60, pages: 4, schema: "devoir",
    body: `
> **Durée : 1 h — Note : ___ / 20.**

## Exercice 1 — Connaissances (4 pts)

a) Énoncer la loi d'Ohm et préciser les unités. (2 pts)
b) Comment branche-t-on un voltmètre ? un ampèremètre ? (2 pts)

## Exercice 2 — Calculs (8 pts)

Un conducteur ohmique a une résistance R = 47 Ω.

1. Calculer la tension U aux bornes du conducteur lorsque I = 0,12 A. (3 pts)
2. On applique maintenant U = 9 V. Calculer le courant I. (3 pts)
3. Que devient la résistance si l'on double la tension ? Justifier. (2 pts)

## Exercice 3 — Puissance et sécurité (8 pts)

Un fer à repasser porte l'indication « 2 200 W — 220 V ».

1. Calculer l'intensité du courant qui le traverse en fonctionnement. (3 pts)
2. Un fusible de 10 A protège la ligne. Ce fusible est-il adapté ? Justifier. (3 pts)
3. Citer deux précautions de sécurité liées aux appareils électriques domestiques. (2 pts)

> **Grille de rédaction :** formule citée (1 pt), calcul numérique avec unités (1 pt), phrase de conclusion (1 pt). Le devoir est noté sur 20, la présentation compte pour 1 point.
`
  },
  {
    slug: "3apic-examen-regional-physique", subject: "physique", level: "3APIC", type: "examen-regional",
    chapter: "Épreuve complète", tags: ["examen régional", "physique", "annale"],
    title: "Examen régional blanc — Physique-chimie",
    desc: "Épreuve de synthèse au format régional : mécanique, électricité et chimie, quarante points, corrigé inclus.",
    minutes: 120, pages: 8, schema: "examen",
    body: `
> **Durée : 2 h — Note : ___ / 40.**

## Partie A — Chimie (14 points)

**A1 (8 pts).** On plonge une lame de fer dans une solution de sulfate de cuivre.
1. Décrire les observations attendues.
2. Écrire le bilan de la réaction.
3. Expliquer pourquoi on parle de transformation chimique.

**A2 (6 pts).** Un élève mesure le pH de trois solutions : 2, 7 et 12.
1. Classer ces solutions (acide / neutre / basique).
2. Indiquer laquelle contient le plus d'ions H⁺.

## Partie B — Mécanique (12 points)

**B1 (6 pts).** Un cycliste parcourt 1,8 km en 6 minutes.
1. Calculer sa vitesse moyenne en m/s.
2. La convertir en km/h.

**B2 (6 pts).** Un corps immobile est soumis à deux forces. Décrire la condition d'équilibre et représenter les deux forces par des vecteurs.

## Partie C — Électricité (14 points)

**C1 (8 pts).** Un conducteur ohmique est traversé par un courant de 0,3 A sous une tension de 6 V.
1. Calculer sa résistance.
2. Calculer la puissance dissipée par effet Joule.

**C2 (6 pts).** Expliquer pourquoi un court-circuit est dangereux, en utilisant les notions d'intensité et de dissipation d'énergie.

> **Conseil :** la justification théorique rapporte autant de points que le calcul. Toujours citer la loi utilisée avant de remplacer par les valeurs.
`
  },
];

module.exports = sheets;
