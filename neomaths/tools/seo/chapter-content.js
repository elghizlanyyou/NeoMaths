"use strict";
/**
 * Contenu éditorial par chapitre.
 *
 * Chaque chapitre possède ses propres objectifs, notions, méthode, pièges et
 * questions fréquentes. Rien n'est généré par gabarit à partir du titre : ce
 * serait du contenu automatisé de faible valeur, exactement ce que les
 * recommandations de Google pénalisent.
 *
 * Les entrées couvrent les 64 chapitres du programme. Pour un chapitre absent
 * de cette table, le build s'arrête : mieux vaut pas de page qu'une page vide.
 */

const CONTENT = {
  /* ═══════════════════════════════════ 1APIC · MATHÉMATIQUES ═══════════════ */
  "1APIC|maths|Les opérations sur les nombres": {
    intro:
      "En 1APIC, l'élève quitte le calcul « comme on le sent » pour un calcul réglé. Le chapitre installe les priorités opératoires, l'usage des parenthèses et le calcul mental structuré, sur lesquels reposent ensuite les fractions, les relatifs puis l'algèbre.",
    objectives: [
      "Appliquer les priorités opératoires sans se tromper",
      "Utiliser correctement les parenthèses dans une expression",
      "Calculer avec des nombres décimaux et des grands nombres",
      "Vérifier un résultat par ordre de grandeur",
    ],
    notions: [
      { title: "Les priorités opératoires", body: "La multiplication et la division passent avant l'addition et la soustraction. Dans 3 + 2 × 4, on ne doit pas additionner 3 et 2 : le produit 2 × 4 est calculé d'abord, ce qui donne 11 et non 20." },
      { title: "Le rôle des parenthèses", body: "Les parenthèses forcent un calcul avant les autres. Elles servent à exprimer une intention qui diffère de la règle par défaut : (3 + 2) × 4 vaut bien 20. Une parenthèse inutile n'est pas une faute, mais une parenthèse oubliée en est toujours une." },
      { title: "Calcul avec des décimaux", body: "Additionner et soustraire des décimaux exige d'aligner les virgules, donc de compléter avec des zéros : 4,5 + 0,75 se pose comme 4,50 + 0,75. Pour multiplier, on calcule d'abord sans virgule, puis on replace le nombre total de décimales." },
      { title: "L'ordre de grandeur", body: "Avant de calculer, on estime. 198 × 21 vaut à peu près 200 × 20 = 4 000 : si la calculatrice affiche 41 580, on sait sans réfléchir que quelque chose ne va pas. C'est le meilleur garde-fou contre les fautes de frappe à l'examen." },
    ],
    steps: [
      { n: 1, title: "Repérer la structure", body: "On lit l'expression sans calculer : combien de termes ? où sont les parenthèses ? quelles opérations ?" },
      { n: 2, title: "Traiter les parenthèses", body: "On calcule d'abord ce qu'il y a dans la parenthèse la plus profonde." },
      { n: 3, title: "Multiplications et divisions", body: "Ensuite, de gauche à droite, tous les produits et quotients." },
      { n: 4, title: "Additions et soustractions", body: "Enfin, de gauche à droite, les additions et soustractions restantes." },
      { n: 5, title: "Contrôler l'ordre de grandeur", body: "On compare le résultat à l'estimation faite au départ." },
    ],
    pitfalls: [
      "Calculer de gauche à droite sans tenir compte des priorités",
      "Croire que la multiplication passe avant la division : elles sont au même niveau",
      "Oublier une parenthèse en recopiant l'énoncé",
      "Placer la virgule au hasard dans un produit de décimaux",
    ],
    faq: [
      { q: "Dans quel ordre fait-on les opérations quand il y a des parenthèses ?", a: "Les parenthèses d'abord. À l'intérieur d'une parenthèse, on applique la même règle qu'ailleurs : puissances, puis multiplications et divisions, puis additions et soustractions." },
      { q: "La multiplication est-elle prioritaire sur la division ?", a: "Non. Elles forment un même niveau de priorité et se calculent de gauche à droite. Dans 24 ÷ 6 × 2, on obtient 4 × 2 = 8, et non 24 ÷ 12 = 2." },
      { q: "Pourquoi une calculatrice peut-elle donner un résultat faux ?", a: "Elle exécute exactement ce qui est tapé, avec ses propres règles de saisie. Une parenthèse manquante ou un signe oublié produit un résultat faux, mais crédible. D'où l'importance du calcul d'ordre de grandeur." },
    ],
  },

  "1APIC|maths|Les nombres en écriture fractionnaire": {
    intro:
      "La fraction est la première grande difficulté du collège, parce qu'elle change la nature du nombre : jusqu'ici, un nombre s'écrivait avec une virgule. Ici, le même nombre peut s'écrire de mille façons différentes, et il faut apprendre à choisir la plus pratique.",
    objectives: [
      "Reconnaître des fractions égales",
      "Additionner et soustraire des fractions de dénominateurs différents",
      "Multiplier des fractions",
      "Passer d'une fraction à un décimal et inversement",
    ],
    notions: [
      { title: "Fractions égales", body: "Une fraction ne change pas quand on multiplie numérateur et dénominateur par le même nombre non nul : 3/4 = 6/8 = 9/12. C'est le principe qui rend possible l'addition, puisque c'est lui qui permet de mettre deux fractions au même dénominateur." },
      { title: "Additionner : jamais les dénominateurs", body: "1/2 + 1/3 ne vaut pas 2/5. On réduit au même dénominateur : 3/6 + 2/6 = 5/6. La règle s'explique concrètement — on ne peut additionner des parts que si elles ont la même taille." },
      { title: "Multiplier : c'est plus simple", body: "Pour multiplier, on multiplie les numérateurs entre eux et les dénominateurs entre eux : 2/3 × 4/5 = 8/15. Aucun dénominateur commun n'est nécessaire, ce qui surprend souvent les élèves qui confondent les deux règles." },
      { title: "Fraction et partage", body: "Prendre les 3/4 d'une quantité, c'est la multiplier par 3/4. Le mot « de » se traduit toujours par une multiplication : les 2/5 de 250 DH font 250 × 2/5 = 100 DH." },
    ],
    steps: [
      { n: 1, title: "Identifier l'opération", body: "Addition, soustraction, multiplication ? La méthode change complètement." },
      { n: 2, title: "Pour une somme : même dénominateur", body: "On cherche un multiple commun, souvent le plus petit, puis on transforme chaque fraction." },
      { n: 3, title: "Additionner les numérateurs seulement", body: "Le dénominateur commun reste en bas, inchangé." },
      { n: 4, title: "Simplifier", body: "On divise numérateur et dénominateur par un diviseur commun. Un résultat simplifié est un résultat fini." },
      { n: 5, title: "Vérifier l'ordre de grandeur", body: "3/4 + 5/6 doit donner un peu plus que 1. Si l'on obtient 0,2, il y a une erreur." },
    ],
    pitfalls: [
      "Additionner les dénominateurs entre eux",
      "Chercher un dénominateur commun pour une multiplication",
      "Oublier de simplifier le résultat final",
      "Simplifier un terme isolé avant d'avoir fini l'opération",
    ],
    faq: [
      { q: "Pourquoi ne peut-on pas additionner les dénominateurs ?", a: "Parce que le dénominateur indique la taille des parts. Additionner 1/2 et 1/3 reviendrait à additionner des demies et des tiers : ça n'a pas de sens. On convertit d'abord pour parler de sixièmes." },
      { q: "Comment simplifier rapidement une fraction ?", a: "On cherche le plus grand diviseur commun du numérateur et du dénominateur. Pour 42/56, on reconnaît un multiple de 14 : 42 = 3 × 14 et 56 = 4 × 14, donc 42/56 = 3/4." },
      { q: "Les 2/5 de 250, c'est une division ou une multiplication ?", a: "Une multiplication : 250 × 2/5. On peut aussi diviser d'abord — 250 ÷ 5 = 50 — puis multiplier par 2, ce qui donne 100. Les deux chemins mènent au même résultat." },
    ],
  },

  "1APIC|maths|Les nombres relatifs": {
    intro:
      "Les nombres relatifs introduisent le signe moins dans le calcul lui-même, et pas seulement dans une soustraction. C'est un basculement : il faut désormais distinguer le signe d'un nombre et l'opération entre deux nombres.",
    objectives: [
      "Additionner et soustraire des nombres relatifs",
      "Multiplier et diviser des nombres relatifs",
      "Utiliser la droite graduée pour se repérer",
      "Calculer une distance à zéro",
    ],
    notions: [
      { title: "Le signe et l'opération", body: "Dans (−7) + (−3), il y a deux nombres négatifs et une addition. Dans 7 − 3, il y a deux nombres positifs et une soustraction. Confondre les deux notions produit les erreurs les plus fréquentes du chapitre." },
      { title: "Somme de deux relatifs", body: "Mêmes signes : on additionne les distances à zéro et on garde le signe commun. Signes contraires : on soustrait les distances à zéro et on garde le signe du plus éloigné de zéro. (−7) + (+3) = −4." },
      { title: "Soustraire, c'est ajouter l'opposé", body: "5 − (−3) = 5 + 3 = 8. Cette règle supprime la soustraction comme opération séparée et ramène tout à des additions, ce qui rend le calcul plus fiable." },
      { title: "Produit et quotient", body: "Le signe se décide séparément des valeurs : deux signes identiques donnent +, deux signes différents donnent −. (−4) × (−5) = +20, tandis que (−4) × 5 = −20." },
    ],
    steps: [
      { n: 1, title: "Repérer les signes", body: "On note soigneusement chaque signe, en entourant les nombres négatifs pour ne pas les confondre avec l'opération." },
      { n: 2, title: "Transformer les soustractions", body: "Soustraire un nombre revient à ajouter son opposé : on passe en écriture additive." },
      { n: 3, title: "Regrouper par signe", body: "On additionne d'un côté les positifs, de l'autre les négatifs : le calcul devient beaucoup plus simple." },
      { n: 4, title: "Simplifier", body: "Une fois les deux totaux obtenus, on applique la règle de la somme de deux relatifs." },
    ],
    pitfalls: [
      "Écrire 5 − 3 = −2 en croyant que tout résultat contient un négatif",
      "Perdre le signe en recopiant une expression longue",
      "Confondre (−3)² = 9 et −3² = −9",
      "Oublier que le quotient suit la même règle de signe que le produit",
    ],
    faq: [
      { q: "Pourquoi 5 − (−3) fait-il 8 ?", a: "Soustraire un nombre négatif revient à ajouter sa valeur positive : on retire une dette, donc on gagne. En écriture additive : 5 − (−3) = 5 + 3 = 8." },
      { q: "Quelle est la différence entre (−3)² et −3² ?", a: "Dans (−3)², le carré porte sur −3, donc le résultat est +9. Dans −3², le carré ne porte que sur 3, puis le signe moins s'applique : le résultat est −9." },
      { q: "Deux nombres négatifs donnent-ils toujours un résultat positif ?", a: "Pour un produit ou un quotient, oui. Pour une somme, non : (−4) + (−5) = −9, qui reste négatif. La règle des signes dépend de l'opération." },
    ],
  },

  "1APIC|maths|La proportionnalité": {
    intro:
      "La proportionnalité est la notion la plus utile du collège : prix, recettes, vitesses, échelles et pourcentages en dépendent tous. Le chapitre apprend à la reconnaître avant de la calculer, car beaucoup d'élèves l'appliquent là où elle n'existe pas.",
    objectives: [
      "Reconnaître une situation de proportionnalité",
      "Passer par l'unité pour calculer une quatrième proportionnelle",
      "Utiliser un tableau de proportionnalité",
      "Appliquer un pourcentage",
    ],
    notions: [
      { title: "Ce que veut dire « proportionnel »", body: "Deux grandeurs sont proportionnelles si l'on passe de l'une à l'autre en multipliant toujours par le même nombre, appelé coefficient. Doubler la quantité double le prix ; tripler la tripler." },
      { title: "Le passage à l'unité", body: "C'est la méthode la plus sûre : on calcule d'abord la valeur pour une unité. Si 3 stylos coûtent 12 DH, un stylo coûte 4 DH, et 7 stylos coûtent 28 DH." },
      { title: "Le produit en croix", body: "Dans un tableau de proportionnalité, les produits en diagonale sont égaux. Il permet de trouver un terme manquant, à condition que le tableau soit bien de proportionnalité." },
      { title: "Les pourcentages", body: "Un pourcentage est une fraction de dénominateur 100. Prendre 20 % de 250 DH, c'est calculer 250 × 20/100 = 50 DH. Augmenter de 20 % revient à multiplier par 1,20." },
    ],
    steps: [
      { n: 1, title: "Vérifier la proportionnalité", body: "On teste avec deux colonnes : les rapports sont-ils égaux ? Un âge et une taille ne sont pas proportionnels." },
      { n: 2, title: "Construire le tableau", body: "On place les grandeurs en colonnes, avec leurs unités, pour éviter les confusions." },
      { n: 3, title: "Choisir la méthode", body: "Passage à l'unité si le coefficient est simple, produit en croix sinon." },
      { n: 4, title: "Calculer puis vérifier", body: "On contrôle que le résultat est cohérent : 7 stylos ne peuvent pas coûter moins que 3." },
    ],
    pitfalls: [
      "Appliquer un produit en croix sur deux grandeurs non proportionnelles",
      "Inverser le sens du tableau et se tromper d'unité",
      "Confondre augmentation de 20 % et multiplication par 0,20",
      "Oublier de convertir les unités avant de calculer",
    ],
    faq: [
      { q: "Comment savoir si deux grandeurs sont proportionnelles ?", a: "On divise les valeurs de la première par celles de la seconde. Si l'on obtient toujours le même nombre, c'est proportionnel. Sinon, ça ne l'est pas." },
      { q: "Le passage à l'unité marche-t-il toujours ?", a: "Toujours en situation de proportionnalité, mais ce n'est pas toujours le plus rapide. Avec un coefficient peu commode, le produit en croix est préférable." },
      { q: "Une réduction de 30 % puis une augmentation de 30 % ramènent-elles au prix de départ ?", a: "Non. Multiplier par 0,70 puis par 1,30 donne 0,91 : le prix final est 9 % plus bas que le prix initial. Les pourcentages ne s'additionnent pas." },
    ],
  },

  "1APIC|maths|Droites, segments et cercles": {
    intro:
      "Ce chapitre installe le vocabulaire et les constructions de base de la géométrie. Une grande partie des points perdus en géométrie au collège vient moins du raisonnement que d'une figure mal construite ou d'une notation inexacte.",
    objectives: [
      "Nommer droites, demi-droites et segments sans ambiguïté",
      "Construire une médiatrice et une perpendiculaire",
      "Tracer un cercle et utiliser son vocabulaire",
      "Utiliser correctement la règle et le compas",
    ],
    notions: [
      { title: "Droite, demi-droite, segment", body: "Une droite est illimitée des deux côtés et se note (AB). Un segment est limité par deux points et se note [AB]. Une demi-droite a une origine et se prolonge indéfiniment : [AB)." },
      { title: "La médiatrice", body: "La médiatrice d'un segment est la droite perpendiculaire à ce segment en son milieu. Tout point de cette droite est à égale distance des deux extrémités, propriété qui sert constamment dans les exercices." },
      { title: "Perpendiculaire et parallèle", body: "Deux droites perpendiculaires se coupent en formant un angle droit. Deux droites parallèles ne se coupent jamais. La notation (d₁) ⊥ (d₂) et (d₁) ∥ (d₂) doit être connue." },
      { title: "Le cercle", body: "Le cercle de centre O et de rayon r est l'ensemble des points situés à la distance r de O. Attention : le rayon est une longueur, le cercle est une ligne — le disque, lui, est la surface intérieure." },
    ],
    steps: [
      { n: 1, title: "Lire l'énoncé en nommant", body: "On écrit les objets géométriques avant de tracer : « (d) est la médiatrice de [AB] »." },
      { n: 2, title: "Tracer la figure de base", body: "On place les points au crayon, sans appuyer, pour pouvoir corriger." },
      { n: 3, title: "Construire à la règle et au compas", body: "La médiatrice se construit avec deux arcs de cercle de même rayon depuis A et B." },
      { n: 4, title: "Coder la figure", body: "On marque les angles droits et les égalités de longueur par les codages habituels." },
    ],
    pitfalls: [
      "Confondre cercle et disque",
      "Noter un segment entre parenthèses ou une droite entre crochets",
      "Construire une médiatrice sans vérifier qu'elle passe par le milieu",
      "Oublier de coder la figure, ce qui rend le raisonnement illisible",
    ],
    faq: [
      { q: "Quelle est la différence entre un cercle et un disque ?", a: "Le cercle est la ligne formée par les points situés à une distance donnée du centre. Le disque est toute la surface à l'intérieur de ce cercle." },
      { q: "Comment construire une médiatrice avec un compas ?", a: "On pique en A et en B avec le même rayon, choisi supérieur à la moitié de AB. Les deux arcs se croisent en deux points ; la droite qui les relie est la médiatrice." },
      { q: "Pourquoi coder une figure ?", a: "Parce que le codage remplace une phrase. Un angle droit codé n'a plus besoin d'être décrit, et le correcteur peut suivre le raisonnement sans ambiguïté." },
    ],
  },

  "1APIC|maths|Angles et symétrie axiale": {
    intro:
      "Mesurer un angle et construire son symétrique sont deux gestes techniques que l'élève utilisera jusqu'au lycée. Ce chapitre les installe, avec le vocabulaire associé : angles adjacents, complémentaires, supplémentaires.",
    objectives: [
      "Mesurer et tracer un angle au rapporteur",
      "Reconnaître des angles complémentaires et supplémentaires",
      "Construire le symétrique d'une figure par rapport à une droite",
      "Utiliser les propriétés de conservation de la symétrie",
    ],
    notions: [
      { title: "Les types d'angles", body: "Un angle aigu mesure moins de 90°, un angle droit exactement 90°, un angle obtus entre 90° et 180°, et un angle plat 180°. Reconnaître le type donne immédiatement une vérification de la mesure." },
      { title: "Complémentaires et supplémentaires", body: "Deux angles sont complémentaires si leur somme vaut 90°, supplémentaires si elle vaut 180°. Cette distinction est une source classique d'erreur en géométrie." },
      { title: "La symétrie axiale", body: "Le symétrique d'un point par rapport à une droite est obtenu par pliage. La droite est la médiatrice du segment qui joint un point à son image : la symétrie et la médiatrice sont deux faces de la même propriété." },
      { title: "Ce qui se conserve", body: "La symétrie axiale conserve les longueurs, les angles et les aires. Elle ne conserve pas l'orientation : un triangle tourné dans un sens est retourné dans l'autre." },
    ],
    steps: [
      { n: 1, title: "Placer le centre du rapporteur", body: "Le centre du rapporteur se place exactement sur le sommet de l'angle, et le zéro sur l'un des côtés." },
      { n: 2, title: "Lire la bonne graduation", body: "Un rapporteur a deux séries de nombres : on vérifie sur l'ouverture de l'angle laquelle lire." },
      { n: 3, title: "Pour une symétrie : perpendiculaire et report", body: "Depuis chaque point, on trace la perpendiculaire à l'axe, puis on reporte la même distance de l'autre côté." },
      { n: 4, title: "Coder et vérifier", body: "On code les égalités de longueur et les angles, puis on contrôle visuellement la cohérence de la figure." },
    ],
    pitfalls: [
      "Lire la mauvaise graduation du rapporteur",
      "Confondre complémentaires (90°) et supplémentaires (180°)",
      "Ne pas placer le centre du rapporteur sur le sommet",
      "Oublier que la symétrie inverse l'orientation",
    ],
    faq: [
      { q: "Comment utiliser un rapporteur correctement ?", a: "On place le centre sur le sommet, on aligne le zéro sur un côté, puis on lit sur la graduation qui correspond à l'ouverture. Le contrôle final : un angle aigu doit afficher moins de 90°." },
      { q: "La symétrie axiale conserve-t-elle les aires ?", a: "Oui, ainsi que les longueurs et les angles. C'est un déplacement : la figure est retournée, mais sa forme et ses dimensions sont inchangées." },
      { q: "Que sont deux angles supplémentaires adjacents ?", a: "Deux angles qui partagent un côté et dont la somme vaut 180°. Ils forment alors un angle plat, ce qui est une configuration très fréquente avec des droites sécantes." },
    ],
  },

  "1APIC|maths|Développement et factorisation": {
    intro:
      "Première rencontre avec le calcul littéral. Le chapitre apprend à passer d'un produit à une somme et inversement, sans jamais confondre les deux : c'est cette confusion qui provoque la majorité des erreurs en algèbre au collège.",
    objectives: [
      "Développer une expression du type k(a + b)",
      "Factoriser une expression par un facteur commun",
      "Réduire une expression littérale",
      "Distinguer produit et somme",
    ],
    notions: [
      { title: "Développer, c'est distribuer", body: "3(x + 4) = 3x + 12. Le facteur extérieur se multiplie par chaque terme de la parenthèse. Oublier un terme est l'erreur la plus courante, notamment avec un signe moins : −2(x + 3) = −2x − 6." },
      { title: "Factoriser, c'est l'inverse", body: "Factoriser consiste à faire apparaître un facteur commun : 5x + 15 = 5(x + 3). Développer et factoriser sont deux opérations réciproques, et l'une vérifie l'autre." },
      { title: "Réduire une expression", body: "On ne peut additionner que des termes qui ont exactement la même partie littérale : 3x + 5x = 8x, mais 3x + 5 ne se réduit pas. C'est la règle qui manque le plus souvent." },
      { title: "Le signe moins devant une parenthèse", body: "−(x + 3) = −x − 3. Le signe moins se distribue sur tous les termes de la parenthèse. L'erreur classique consiste à n'appliquer le signe qu'au premier terme." },
    ],
    steps: [
      { n: 1, title: "Identifier l'opération principale", body: "L'expression est-elle un produit ou une somme ? C'est cette lecture qui décide de la méthode." },
      { n: 2, title: "Pour développer : distribuer", body: "On multiplie le facteur par chaque terme de la parenthèse, un par un, en marquant les signes." },
      { n: 3, title: "Pour factoriser : chercher le commun", body: "On examine les coefficients et les lettres présentes dans chaque terme pour extraire le plus grand facteur commun." },
      { n: 4, title: "Réduire et vérifier", body: "On réduit les termes semblables, puis on teste avec une valeur numérique simple pour valider le résultat." },
    ],
    pitfalls: [
      "Oublier de distribuer sur le dernier terme de la parenthèse",
      "Perdre le signe moins devant une parenthèse",
      "Réduire 3x + 5 en 8x",
      "Confondre 3x et x³",
    ],
    faq: [
      { q: "Quelle différence entre développer et factoriser ?", a: "Développer transforme un produit en somme, factoriser transforme une somme en produit. Ce sont deux opérations inverses : l'une défait ce que l'autre fait." },
      { q: "Comment vérifier un développement ?", a: "On remplace x par une valeur simple, par exemple x = 2, dans l'expression de départ puis dans le résultat. Les deux valeurs doivent être égales." },
      { q: "Pourquoi 3x + 5 ne se réduit-il pas ?", a: "Parce que 3x désigne un nombre de x et 5 un nombre d'unités : ce sont deux objets de nature différente, comme 3 pommes et 5 oranges." },
    ],
  },

  "1APIC|maths|Les équations": {
    intro:
      "Résoudre une équation, c'est trouver la valeur de l'inconnue qui rend l'égalité vraie. Le chapitre installe la méthode de l'équilibre, qui reste valable jusqu'au lycée et au-delà, y compris pour des équations très complexes.",
    objectives: [
      "Résoudre une équation du premier degré",
      "Modéliser un problème simple par une équation",
      "Vérifier une solution",
      "Distinguer équation et expression",
    ],
    notions: [
      { title: "Le principe d'équilibre", body: "Une équation est une balance. Tout ce que l'on fait d'un côté doit être fait de l'autre : ajouter 5, multiplier par 3. L'égalité est maintenue, et l'inconnue se retrouve isolée." },
      { title: "Isoler l'inconnue", body: "L'objectif est d'obtenir x = nombre. On commence par éliminer les termes ajoutés, puis les coefficients multiplicatifs. L'ordre inverse fonctionne aussi, mais celui-ci est plus sûr." },
      { title: "Équation et expression", body: "Une expression comme 3x + 5 n'a pas de valeur fixe : elle dépend de x. Une équation comme 3x + 5 = 20 est une affirmation à tester. Confondre les deux empêche de comprendre ce qu'on cherche." },
      { title: "La vérification", body: "Une solution se vérifie toujours en remplaçant x dans l'équation de départ. C'est un geste obligatoire à l'examen, qui prend dix secondes et sécurise une note." },
    ],
    steps: [
      { n: 1, title: "Lire l'équation", body: "On identifie où se trouve l'inconnue et quelles opérations la concernent." },
      { n: 2, title: "Regrouper les constantes", body: "On ajoute ou soustrait le même nombre de chaque côté pour laisser les x d'un côté." },
      { n: 3, title: "Diviser par le coefficient", body: "Une fois obtenu 3x = 12, on divise les deux membres par 3 pour obtenir x = 4." },
      { n: 4, title: "Vérifier", body: "On remplace x par la valeur trouvée dans l'équation initiale et l'on contrôle l'égalité." },
      { n: 5, title: "Conclure avec les unités", body: "Dans un problème, on n'oublie pas de préciser l'unité : 4 n'est pas une réponse, 4 cm ou 4 DH en est une." },
    ],
    pitfalls: [
      "Faire une opération d'un seul côté de l'égalité",
      "Oublier de diviser par le coefficient",
      "Ne pas vérifier la solution",
      "Répondre par un nombre sans unité dans un problème concret",
    ],
    faq: [
      { q: "Quelle est la différence entre une équation et une expression ?", a: "Une expression, comme 2x + 3, se calcule pour une valeur donnée de x. Une équation, comme 2x + 3 = 11, contient une égalité et se résout : on cherche les valeurs de x qui la rendent vraie." },
      { q: "Pourquoi vérifier sa solution ?", a: "Parce que c'est le seul moyen de détecter une erreur avant le correcteur, et cela ne coûte que quelques secondes. Une solution qui ne vérifie pas l'équation est fausse, sans discussion." },
      { q: "Comment mettre un problème en équation ?", a: "On nomme l'inconnue, on traduit chaque phrase en opération, on écrit l'égalité, puis on résout. La difficulté est presque toujours la traduction, jamais le calcul." },
    ],
  },

  "1APIC|maths|Aires, périmètres et volumes": {
    intro:
      "Le chapitre rassemble les formules de base et, surtout, apprend à choisir la bonne selon ce qui est demandé. Confondre aire, périmètre et volume reste l'erreur la plus fréquente des élèves de 1APIC.",
    objectives: [
      "Calculer l'aire et le périmètre des figures usuelles",
      "Calculer le volume des solides de base",
      "Choisir la bonne formule selon l'unité demandée",
      "Convertir entre unités d'aire et de volume",
    ],
    notions: [
      { title: "Trois grandeurs, trois unités", body: "Le périmètre est une longueur, en cm. L'aire est une surface, en cm². Le volume est un espace, en cm³. L'unité demandée indique la grandeur à calculer : c'est le premier réflexe à avoir." },
      { title: "Les formules de base", body: "Rectangle : aire L × l, périmètre 2(L + l). Triangle : aire b × h ÷ 2. Cercle : périmètre 2πr, aire πr². Ces formules sont à connaître par cœur, sans aide." },
      { title: "Les volumes usuels", body: "Pavé droit : L × l × h. Cylindre : πr²h. Sphère : 4/3 πr³. Le volume d'un solide se calcule toujours comme base × hauteur, adapté à la forme de la base." },
      { title: "Les conversions", body: "Pour les aires, chaque marche vaut 100 et non 10 : 1 m² = 10 000 cm². Pour les volumes, chaque marche vaut 1 000 : 1 m³ = 1 000 000 cm³. Cette échelle surprend, mais elle découle directement des dimensions." },
    ],
    steps: [
      { n: 1, title: "Lire l'unité demandée", body: "cm, cm² ou cm³ : cela détermine immédiatement la grandeur à calculer." },
      { n: 2, title: "Repérer la figure ou le solide", body: "On identifie la forme pour choisir la bonne formule parmi celles du cours." },
      { n: 3, title: "Convertir avant de calculer", body: "Toutes les dimensions doivent être dans la même unité avant d'appliquer la formule." },
      { n: 4, title: "Calculer et conclure avec l'unité", body: "On écrit le résultat suivi de son unité, correctement élevée à la puissance attendue." },
    ],
    pitfalls: [
      "Confondre aire et périmètre",
      "Oublier le ÷ 2 dans l'aire du triangle",
      "Utiliser l'échelle 10 pour les conversions d'aires",
      "Mélanger les unités dans un même calcul",
    ],
    faq: [
      { q: "Comment ne pas confondre aire et périmètre ?", a: "Le périmètre mesure le tour, en cm ; l'aire mesure la surface, en cm². Le périmètre d'un terrain sert à poser une clôture, son aire à semer du gazon." },
      { q: "Pourquoi 1 m² vaut-il 10 000 cm² ?", a: "Parce qu'un mètre contient 100 centimètres, et que l'aire varie avec le carré de la longueur : 100 × 100 = 10 000." },
      { q: "Quelle est la différence entre πr² et 2πr ?", a: "πr² est l'aire du disque, 2πr est le périmètre du cercle. L'une est en cm², l'autre en cm : l'unité suffit à les distinguer." },
    ],
  },

  "1APIC|maths|Statistiques": {
    intro:
      "Premier contact avec les statistiques : lire un tableau, calculer une moyenne, repérer une valeur dominante. Le chapitre introduit aussi l'idée qu'une moyenne ne résume pas toujours correctement une série.",
    objectives: [
      "Lire et construire un tableau statistique",
      "Calculer une moyenne",
      "Déterminer l'effectif et la fréquence",
      "Interpréter un diagramme",
    ],
    notions: [
      { title: "Vocabulaire de base", body: "La population est l'ensemble étudié, le caractère ce que l'on mesure, l'effectif le nombre d'individus d'une catégorie, et l'effectif total la somme de tous les effectifs." },
      { title: "La moyenne", body: "La moyenne se calcule en additionnant toutes les valeurs et en divisant par l'effectif total. Elle n'a pas besoin d'être une valeur présente dans la série : une moyenne de 12,5 est parfaitement normale." },
      { title: "La fréquence", body: "La fréquence d'une valeur est son effectif divisé par l'effectif total. Exprimée en pourcentage, elle permet de comparer des séries de tailles différentes." },
      { title: "Moyenne pondérée", body: "Quand des valeurs apparaissent plusieurs fois, on multiplie chaque valeur par son effectif avant d'additionner. C'est la méthode utilisée pour les moyennes de notes avec coefficients." },
    ],
    steps: [
      { n: 1, title: "Organiser les données", body: "On range les valeurs dans un tableau avec leurs effectifs, ce qui évite les oublis." },
      { n: 2, title: "Vérifier l'effectif total", body: "La somme des effectifs doit correspondre au nombre d'individus. Un écart signale une erreur de saisie." },
      { n: 3, title: "Appliquer la formule", body: "Moyenne simple ou pondérée selon que les valeurs se répètent ou non." },
      { n: 4, title: "Interpréter", body: "On traduit le chiffre en phrase : que dit-il concrètement de la série étudiée ?" },
    ],
    pitfalls: [
      "Diviser par le nombre de valeurs distinctes au lieu de l'effectif total",
      "Oublier les coefficients dans une moyenne pondérée",
      "Confondre effectif et fréquence",
      "Donner une moyenne sans la replacer dans son contexte",
    ],
    faq: [
      { q: "Comment calcule-t-on une moyenne avec des coefficients ?", a: "On multiplie chaque note par son coefficient, on additionne, puis on divise par la somme des coefficients. C'est une moyenne pondérée." },
      { q: "Une moyenne doit-elle forcément être une note obtenue ?", a: "Non. La moyenne décrit la série, elle n'appartient pas nécessairement à la liste des valeurs : avec 12 et 15, la moyenne 13,5 n'est pas une note de l'élève." },
      { q: "À quoi sert la fréquence ?", a: "Elle permet de comparer des séries de tailles différentes. 12 élèves sur 30 font 40 %, contre 8 sur 20 font 40 % : même fréquence, effectifs différents." },
    ],
  },

  /* ═══════════════════════════════════ 2APIC · MATHÉMATIQUES ═══════════════ */
  "2APIC|maths|Calcul littéral": {
    intro:
      "Deuxième année de calcul littéral : on passe du développement simple aux identités remarquables et à la factorisation de trinômes. C'est la porte d'entrée de toute l'algèbre du lycée.",
    objectives: [
      "Développer (a+b)(c+d) et les identités remarquables",
      "Factoriser une expression du second degré",
      "Réduire et ordonner une expression",
      "Utiliser le calcul littéral pour démontrer",
    ],
    notions: [
      { title: "La double distributivité", body: "(a + b)(c + d) = ac + ad + bc + bd. Chaque terme de la première parenthèse multiplie chaque terme de la seconde : quatre produits, dont deux se réduisent souvent en un seul terme." },
      { title: "Les identités remarquables", body: "(a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b². Elles servent dans les deux sens, pour développer et pour factoriser." },
      { title: "Factoriser un trinôme", body: "Quand on reconnaît a² + 2ab + b², on peut écrire (a + b)². Il faut d'abord vérifier que le terme du milieu vaut bien le double produit, sinon l'identité ne s'applique pas." },
      { title: "Démontrer avec le calcul littéral", body: "Le calcul littéral permet de prouver qu'une propriété est vraie pour tous les nombres, ce qu'aucun exemple numérique ne peut faire. C'est le changement de statut de la deuxième année." },
    ],
    steps: [
      { n: 1, title: "Identifier la forme", body: "Somme, produit, carré, différence de carrés : la forme de l'expression dicte la méthode." },
      { n: 2, title: "Développer méthodiquement", body: "On écrit tous les produits, on ne les regroupe qu'à la ligne suivante, pour éviter les erreurs de signe." },
      { n: 3, title: "Repérer une identité", body: "On compare l'expression aux trois formules remarquables avant de factoriser." },
      { n: 4, title: "Contrôler par valeurs", body: "On teste avec x = 1 ou x = 2 dans l'expression de départ et dans le résultat." },
    ],
    pitfalls: [
      "Écrire (a + b)² = a² + b²",
      "Oublier le double produit dans le développement",
      "Factoriser a² + 2ab + b² sans vérifier le terme central",
      "Commettre une erreur de signe sur (a − b)²",
    ],
    faq: [
      { q: "Pourquoi (a + b)² n'est-il pas égal à a² + b² ?", a: "Parce que le carré porte sur une somme, et non sur chaque terme. En développant, apparaissent les deux produits croisés ab et ba, qui donnent ensemble 2ab." },
      { q: "Comment reconnaître une différence de carrés ?", a: "Il faut exactement deux termes, séparés par un signe moins, dont chacun est un carré parfait. a² − 9 = a² − 3² = (a − 3)(a + 3)." },
      { q: "À quoi servent les identités remarquables ?", a: "À calculer plus vite et surtout à factoriser. Elles permettent de résoudre des équations, de simplifier des fractions rationnelles et de démontrer des propriétés géométriques." },
    ],
  },

  "2APIC|maths|Théorème de Pythagore": {
    intro:
      "Le théorème le plus célèbre du collège, et le plus utile. Ce chapitre installe la distinction fondamentale entre calculer une longueur et démontrer qu'un triangle est rectangle, deux usages opposés du même résultat.",
    objectives: [
      "Calculer une longueur dans un triangle rectangle",
      "Démontrer qu'un triangle est rectangle (réciproque)",
      "Identifier l'hypoténuse correctement",
      "Rédiger une démonstration complète",
    ],
    notions: [
      { title: "L'énoncé direct", body: "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés : BC² = AB² + AC² lorsque l'angle droit est en A. L'hypoténuse est toujours le côté le plus long, opposé à l'angle droit." },
      { title: "La réciproque", body: "Si dans un triangle le carré du plus grand côté est égal à la somme des carrés des deux autres, alors ce triangle est rectangle. C'est l'outil qui permet de démontrer qu'un angle est droit." },
      { title: "La contraposée", body: "Si l'égalité n'est pas vérifiée, le triangle n'est pas rectangle. Souvent négligée, elle est pourtant indispensable pour conclure qu'un angle n'est pas droit." },
      { title: "Calculer une longueur", body: "On applique le théorème direct pour trouver une longueur, en prenant garde à la place de l'hypoténuse dans l'égalité. Une erreur d'identification fausse tout le calcul." },
    ],
    steps: [
      { n: 1, title: "Repérer l'angle droit", body: "On identifie le sommet de l'angle droit : c'est lui qui détermine l'hypoténuse." },
      { n: 2, title: "Écrire l'égalité", body: "On nomme l'hypoténuse, puis on écrit la relation de Pythagore avec les bonnes lettres." },
      { n: 3, title: "Calculer", body: "On effectue les carrés, on additionne ou soustrait, puis on prend la racine carrée." },
      { n: 4, title: "Rédiger la conclusion", body: "On précise l'unité et, si demandé, on arrondit au chiffre indiqué." },
    ],
    pitfalls: [
      "Prendre un côté de l'angle droit pour l'hypoténuse",
      "Oublier la racine carrée à la fin",
      "Utiliser la réciproque sans calculer séparément les deux membres",
      "Confondre théorème direct et réciproque dans la rédaction",
    ],
    faq: [
      { q: "Comment identifier l'hypoténuse ?", a: "C'est le côté opposé à l'angle droit, et aussi le plus long du triangle. Les deux autres côtés, ceux qui forment l'angle droit, sont les côtés de l'angle droit." },
      { q: "Quelle différence entre le théorème et sa réciproque ?", a: "Le théorème direct part de l'angle droit pour calculer une longueur. La réciproque part des longueurs pour démontrer que l'angle est droit. L'un est un outil de calcul, l'autre de démonstration." },
      { q: "Peut-on utiliser Pythagore sans angle droit ?", a: "Le théorème direct exige un triangle rectangle. La réciproque, elle, part de trois longueurs quelconques pour tester si le triangle est rectangle." },
    ],
  },

  "2APIC|maths|Triangle rectangle et cosinus": {
    intro:
      "Le cosinus relie les longueurs et la trigonométrie. Il permet de calculer une longueur ou un angle sans avoir toutes les longueurs du triangle, ce que Pythagore ne peut pas faire.",
    objectives: [
      "Utiliser la formule du cosinus dans un triangle rectangle",
      "Calculer une longueur inconnue",
      "Calculer un angle",
      "Distinguer cosinus, adjacent et hypoténuse",
    ],
    notions: [
      { title: "Définition du cosinus", body: "Dans un triangle rectangle, le cosinus d'un angle aigu est égal au côté adjacent divisé par l'hypoténuse : cos(Â) = adjacent / hypoténuse. C'est un rapport sans unité, toujours compris entre 0 et 1." },
      { title: "Choisir les bons côtés", body: "L'adjacent est le côté qui touche l'angle sans être son opposé. L'hypoténuse reste le côté opposé à l'angle droit. Une erreur dans ce choix fausse le résultat, même si la formule est correcte." },
      { title: "Calculer une longueur", body: "On écrit cos(Â) = adjacent / hypoténuse, puis on remplace par les valeurs connues et on applique un produit en croix. C'est une équation simple, dont l'inconnue est la longueur cherchée." },
      { title: "Calculer un angle", body: "On isole cos(Â), puis on utilise la fonction réciproque de la calculatrice (touche cos⁻¹ ou arccos). On obtient un angle en degrés." },
    ],
    steps: [
      { n: 1, title: "Repérer l'angle utilisé", body: "Le cosinus se calcule toujours par rapport à un angle aigu précis de la figure." },
      { n: 2, title: "Nommer les trois côtés", body: "Pour cet angle : le côté adjacent, le côté opposé et l'hypoténuse." },
      { n: 3, title: "Écrire la relation", body: "cos(angle) = adjacent / hypoténuse, avec les lettres de la figure." },
      { n: 4, title: "Résoudre et vérifier", body: "Le cosinus doit être inférieur à 1, sinon les côtés ont été inversés." },
    ],
    pitfalls: [
      "Confondre côté adjacent et côté opposé",
      "Prendre la tangente au lieu du cosinus (chapitre suivant)",
      "Oublier de passer la calculatrice en degrés",
      "Trouver un cosinus supérieur à 1, ce qui est impossible",
    ],
    faq: [
      { q: "Quelle différence entre cosinus et théorème de Pythagore ?", a: "Pythagore relie trois longueurs dans un triangle rectangle. Le cosinus relie un angle à deux longueurs : il permet donc de travailler quand on cherche un angle, ce que Pythagore ne fait pas." },
      { q: "Pourquoi le cosinus est-il toujours inférieur à 1 ?", a: "Parce que le côté adjacent est l'un des côtés de l'angle droit, donc plus court que l'hypoténuse. Diviser un côté de l'angle droit par l'hypoténuse donne forcément un nombre entre 0 et 1." },
      { q: "Que faire si ma calculatrice donne un résultat étrange ?", a: "Vérifier qu'elle est en mode degrés et non en radians. Une erreur de mode donne des angles totalement incohérents avec la figure." },
    ],
  },

  "2APIC|maths|Les équations": {
    intro:
      "En 2APIC, les équations se compliquent : inconnue des deux côtés, coefficients fractionnaires, et mise en équation de problèmes plus longs. La méthode reste la même, mais la rigueur devient décisive.",
    objectives: [
      "Résoudre une équation avec l'inconnue des deux côtés",
      "Mettre un problème en équation",
      "Résoudre une équation avec des fractions",
      "Vérifier et interpréter la solution",
    ],
    notions: [
      { title: "Regrouper les inconnues", body: "On rassemble tous les x d'un côté et toutes les constantes de l'autre, en appliquant la même opération aux deux membres. 5x − 3 = 2x + 9 devient 3x = 12, donc x = 4." },
      { title: "Les coefficients fractionnaires", body: "Une équation comme x/3 + 2 = 5 se résout en multipliant tout par 3, ce qui élimine le dénominateur. Multiplier par le dénominateur commun simplifie toujours le calcul." },
      { title: "Mise en équation", body: "On nomme l'inconnue, on traduit l'énoncé phrase par phrase, puis on résout. La difficulté n'est pas le calcul mais la traduction du français vers l'algèbre." },
      { title: "Solutions et interprétation", body: "Toutes les solutions mathématiques ne sont pas acceptables dans un problème concret : une longueur négative ou un nombre de personnes décimal doit être écarté, avec justification." },
    ],
    steps: [
      { n: 1, title: "Développer et simplifier", body: "On supprime les parenthèses et on réduit chaque membre avant de commencer à transposer." },
      { n: 2, title: "Transposer les x", body: "On élimine l'inconnue d'un côté pour la concentrer de l'autre." },
      { n: 3, title: "Isoler puis diviser", body: "On élimine les constantes, puis on divise par le coefficient." },
      { n: 4, title: "Vérifier et interpréter", body: "On contrôle la solution dans l'équation de départ, puis on vérifie qu'elle a un sens dans le contexte." },
    ],
    pitfalls: [
      "Oublier de distribuer un signe moins sur une parenthèse",
      "Ajouter une constante d'un seul côté",
      "Accepter une solution absurde dans un problème réel",
      "Perdre une solution en divisant par une expression qui peut être nulle",
    ],
    faq: [
      { q: "Comment résoudre une équation avec des fractions ?", a: "On multiplie les deux membres par le produit ou le PPCM des dénominateurs. Les fractions disparaissent et l'équation devient une équation entière classique." },
      { q: "Que faire d'une solution négative dans un problème ?", a: "On la rejette en expliquant pourquoi : une longueur, une durée ou un effectif ne peut pas être négatif. La solution mathématique existe, mais elle n'est pas acceptable physiquement." },
      { q: "Pourquoi transposer change-t-il le signe ?", a: "Parce que transposer n'est pas une règle magique : c'est l'ajout ou le retrait du même nombre des deux côtés. Le changement de signe est la conséquence visible de l'opération, pas la règle elle-même." },
    ],
  },

  "2APIC|maths|Vecteurs et translation": {
    intro:
      "Première rencontre avec les vecteurs. La translation fait glisser une figure sans la tourner ni la déformer, et le vecteur est l'objet mathématique qui décrit ce glissement.",
    objectives: [
      "Construire l'image d'une figure par une translation",
      "Reconnaître des vecteurs égaux",
      "Utiliser la relation de Chasles",
      "Caractériser une translation par un vecteur",
    ],
    notions: [
      { title: "Le vecteur", body: "Un vecteur décrit un déplacement : une direction, un sens et une longueur. Le vecteur AB relie A à B ; il est caractérisé par ces trois éléments, et non par sa position." },
      { title: "Vecteurs égaux", body: "Deux vecteurs sont égaux s'ils ont même direction, même sens et même longueur, quel que soit leur point de départ. AB = CD signifie que ABCD est un parallélogramme." },
      { title: "La translation", body: "La translation de vecteur u transforme chaque point M en un point M' tel que MM' = u. Elle conserve les formes, les longueurs, les angles et les aires, sans retournement." },
      { title: "La relation de Chasles", body: "AB + BC = AC. Cette relation relie des vecteurs bout à bout et permet de simplifier la plupart des sommes vectorielles." },
    ],
    steps: [
      { n: 1, title: "Lire le vecteur", body: "On repère sa direction, son sens et sa longueur, souvent à l'aide d'un quadrillage." },
      { n: 2, title: "Placer les images", body: "Pour chaque point de la figure, on reporte le déplacement défini par le vecteur." },
      { n: 3, title: "Tracer la figure image", body: "On relie les images dans le même ordre que les points d'origine." },
      { n: 4, title: "Vérifier les propriétés", body: "La figure image doit être superposable à l'originale : mêmes dimensions, même orientation." },
    ],
    pitfalls: [
      "Confondre translation et symétrie (qui retourne la figure)",
      "Inverser le sens du vecteur",
      "Oublier que des vecteurs égaux peuvent avoir des origines différentes",
      "Écrire AB au lieu de BA",
    ],
    faq: [
      { q: "Quelle différence entre translation et symétrie ?", a: "La translation fait glisser la figure sans la retourner ; l'orientation est conservée. La symétrie axiale retourne la figure comme un miroir et inverse l'orientation." },
      { q: "Deux vecteurs de même longueur sont-ils égaux ?", a: "Non, il faut aussi la même direction et le même sens. Deux vecteurs opposés ont la même longueur et la même direction, mais des sens contraires." },
      { q: "À quoi sert la relation de Chasles ?", a: "À simplifier des sommes de vecteurs en les mettant bout à bout : AB + BC se réduit à AC, ce qui permet de transformer une expression compliquée sans calcul." },
    ],
  },

  "2APIC|maths|Ordre et opérations": {
    intro:
      "Comparer et encadrer, puis savoir comment une inégalité se comporte quand on ajoute, multiplie ou change de signe. Le chapitre prépare la résolution des inéquations en 3APIC.",
    objectives: [
      "Comparer deux nombres relatifs",
      "Encadrer une expression",
      "Résoudre une inéquation simple",
      "Connaître l'effet de la multiplication par un négatif",
    ],
    notions: [
      { title: "Ordre des relatifs", body: "Sur une droite graduée, le plus grand est le plus à droite. Donc −3 < −1, même si 3 > 1 en valeur absolue. La confusion entre valeur et position est l'erreur de départ du chapitre." },
      { title: "Ajouter ne change pas l'ordre", body: "Si a < b, alors a + c < b + c, quel que soit c. Ajouter le même nombre aux deux membres d'une inégalité conserve le sens." },
      { title: "Multiplier par un négatif inverse l'ordre", body: "Si a < b et c < 0, alors ac > bc. C'est la règle la plus importante du chapitre, et celle qui provoque le plus d'erreurs dans les inéquations." },
      { title: "Encadrement", body: "Encadrer une expression consiste à trouver deux bornes entre lesquelles elle se situe, en propageant les inégalités. On traite les bornes séparément pour chaque opération." },
    ],
    steps: [
      { n: 1, title: "Placer sur la droite graduée", body: "Pour comparer, on situe les nombres : l'ordre visuel est l'ordre réel." },
      { n: 2, title: "Appliquer la même opération", body: "On ajoute ou soustrait la même quantité des deux membres de l'inégalité." },
      { n: 3, title: "Attention au signe", body: "Si l'on multiplie ou divise par un nombre négatif, on inverse le sens de l'inégalité." },
      { n: 4, title: "Vérifier avec un exemple", body: "On teste une valeur pour s'assurer que l'inégalité obtenue est cohérente." },
    ],
    pitfalls: [
      "Croire que −5 > −2 parce que 5 > 2",
      "Ne pas inverser le sens en multipliant par un négatif",
      "Multiplier une inégalité par zéro, ce qui détruit l'ordre",
      "Oublier de traiter les deux bornes d'un encadrement",
    ],
    faq: [
      { q: "Comment comparer deux nombres négatifs ?", a: "Le plus grand est celui qui est le plus proche de zéro. −2 est plus grand que −5, comme −5 °C est plus froid que −2 °C." },
      { q: "Pourquoi le sens change-t-il en multipliant par un négatif ?", a: "Parce que la multiplication par un nombre négatif est une symétrie par rapport à zéro : elle retourne l'ordre. Prendre 2 < 3 et multiplier par −1 donne −2 > −3." },
      { q: "Peut-on diviser une inégalité par une inconnue ?", a: "Seulement si l'on connaît son signe. Diviser par une expression de signe inconnu oblige à discuter les cas, et c'est une source d'erreurs majeure." },
    ],
  },

  "2APIC|maths|Proportionnalité": {
    intro:
      "En 2APIC, la proportionnalité s'étend aux échelles, aux pourcentages composés et aux situations de vitesse. Le chapitre insiste sur la vérification avant calcul.",
    objectives: [
      "Utiliser un coefficient de proportionnalité",
      "Résoudre un problème d'échelle",
      "Calculer un pourcentage d'augmentation ou de réduction",
      "Reconnaître une situation non proportionnelle",
    ],
    notions: [
      { title: "Le coefficient de proportionnalité", body: "C'est le nombre par lequel on multiplie toutes les valeurs d'une grandeur pour obtenir celles de l'autre. Il s'obtient en divisant une valeur par sa correspondante." },
      { title: "Les échelles", body: "Une échelle de 1/100 signifie que 1 cm sur le plan représente 100 cm en réalité. L'échelle est un coefficient de proportionnalité sans unité, qui impose une conversion soigneuse." },
      { title: "Pourcentages successifs", body: "Deux pourcentages successifs ne s'additionnent pas. Une hausse de 10 % suivie d'une baisse de 10 % donne 0,99 fois le prix de départ, soit une baisse réelle de 1 %." },
      { title: "Reconnaître la non-proportionnalité", body: "Un voyage : le temps pour 100 km n'est pas le double du temps pour 50 km si la vitesse varie. Tester les rapports est un réflexe obligatoire." },
    ],
    steps: [
      { n: 1, title: "Tester la proportionnalité", body: "On calcule deux ou trois rapports pour vérifier qu'ils sont égaux." },
      { n: 2, title: "Identifier le coefficient", body: "Ce coefficient servira pour toutes les valeurs de la situation." },
      { n: 3, title: "Convertir les unités", body: "Échelles et vitesses exigent souvent un changement d'unité avant le calcul." },
      { n: 4, title: "Calculer et vérifier", body: "On contrôle la vraisemblance du résultat dans le contexte du problème." },
    ],
    pitfalls: [
      "Additionner deux pourcentages successifs",
      "Oublier de convertir une échelle en unités réelles",
      "Appliquer un produit en croix sans vérifier la proportionnalité",
      "Diviser par le coefficient au lieu de multiplier",
    ],
    faq: [
      { q: "Comment calculer une distance réelle à partir d'une échelle ?", a: "On mesure la distance sur le plan, puis on la divise par l'échelle : à l'échelle 1/200, 3 cm sur le plan représentent 3 ÷ (1/200) = 600 cm, soit 6 m." },
      { q: "Une hausse de 20 % puis une baisse de 20 % annulent-elles ?", a: "Non. Multiplier par 1,20 puis par 0,80 donne 0,96 : le prix a baissé de 4 % au total, pas de 0 %." },
      { q: "Comment reconnaître une situation non proportionnelle ?", a: "En testant les quotients : si les rapports changent d'une colonne à l'autre, il n'y a pas proportionnalité. Un exemple classique est l'âge et la taille." },
    ],
  },

  "2APIC|maths|Statistiques": {
    intro:
      "Le chapitre approfondit les statistiques : classes, effectifs cumulés et interprétation d'histogrammes. L'élève apprend aussi à repérer qu'une moyenne peut masquer une grande dispersion.",
    objectives: [
      "Regrouper des données en classes",
      "Calculer une moyenne pondérée",
      "Lire un histogramme",
      "Interpréter une série statistique",
    ],
    notions: [
      { title: "Les classes", body: "Quand les valeurs sont nombreuses, on les regroupe en classes, par exemple [10 ; 12[. Le centre de la classe sert au calcul de la moyenne, ce qui introduit une approximation qu'il faut savoir annoncer." },
      { title: "Effectifs cumulés", body: "L'effectif cumulé croissant d'une valeur est le nombre d'individus dont la valeur est inférieure ou égale. Il permet de répondre rapidement à des questions du type « combien d'élèves ont moins de 12 »." },
      { title: "Moyenne pondérée", body: "Chaque valeur est multipliée par son effectif, on additionne, puis on divise par l'effectif total. C'est la formule centrale du chapitre, valable pour les données groupées comme non groupées." },
      { title: "Moyenne et dispersion", body: "Deux séries peuvent avoir la même moyenne avec une dispersion très différente. Une moyenne de 10 peut cacher des notes entre 8 et 12, ou entre 2 et 18." },
    ],
    steps: [
      { n: 1, title: "Organiser les données", body: "Tableau, classes ou liste triée selon le volume de données." },
      { n: 2, title: "Calculer les effectifs", body: "On totalise, puis on cumule si nécessaire pour répondre à des questions de seuil." },
      { n: 3, title: "Calculer la moyenne", body: "Pondération par les effectifs, puis division par l'effectif total." },
      { n: 4, title: "Interpréter", body: "On commente la série en tenant compte de la dispersion, pas seulement de la moyenne." },
    ],
    pitfalls: [
      "Diviser par le nombre de classes au lieu de l'effectif total",
      "Prendre une borne de classe au lieu de son centre",
      "Confondre effectif et effectif cumulé",
      "Conclure sur une série uniquement à partir de sa moyenne",
    ],
    faq: [
      { q: "Qu'est-ce que le centre d'une classe ?", a: "C'est la moyenne arithmétique de ses deux bornes. Pour [10 ; 12[, le centre est 11. C'est cette valeur qui entre dans le calcul de la moyenne." },
      { q: "Pourquoi grouper en classes ?", a: "Parce que traiter 200 valeurs individuelles serait illisible. Le regroupement en classes rend la série compréhensible, au prix d'une légère perte de précision." },
      { q: "Deux séries de même moyenne sont-elles identiques ?", a: "Non. Elles peuvent avoir des dispersions très différentes. Il faut regarder l'étendue, les valeurs extrêmes et la répartition avant de conclure." },
    ],
  },

  "2APIC|maths|Prisme, pyramide et cône": {
    intro:
      "Le chapitre étend la géométrie dans l'espace aux solides non cubiques. Les formules de volume et de patrons y sont centrales, ainsi que la vision dans l'espace.",
    objectives: [
      "Calculer le volume d'un prisme, d'une pyramide et d'un cône",
      "Construire un patron",
      "Reconnaître un solide à partir de ses faces",
      "Utiliser les formules d'aire latérale",
    ],
    notions: [
      { title: "Le prisme droit", body: "Un prisme droit a deux bases parallèles identiques et des faces latérales rectangulaires. Son volume vaut aire de la base × hauteur, quelle que soit la forme de la base." },
      { title: "La pyramide", body: "Le volume d'une pyramide est le tiers du prisme de même base et de même hauteur : V = (aire de base × hauteur) ÷ 3. Le facteur 1/3 est la principale source d'oubli." },
      { title: "Le cône", body: "Le cône est la version circulaire de la pyramide : V = πr² × h ÷ 3. L'aire latérale fait intervenir la génératrice, qu'il ne faut pas confondre avec la hauteur." },
      { title: "Les patrons", body: "Un patron est le dessin à plat qui, une fois plié, reconstitue le solide. Construire un patron oblige à comprendre la nature de chaque face et leurs dimensions communes." },
    ],
    steps: [
      { n: 1, title: "Identifier le solide", body: "Prisme, pyramide ou cône : la formule de volume en découle." },
      { n: 2, title: "Calculer l'aire de la base", body: "Selon la forme de la base, on applique la formule d'aire correspondante." },
      { n: 3, title: "Repérer la hauteur", body: "La hauteur est toujours perpendiculaire à la base, jamais une arête oblique." },
      { n: 4, title: "Appliquer et conclure", body: "On applique la formule, on n'oublie pas le tiers le cas échéant, et on donne l'unité au cube." },
    ],
    pitfalls: [
      "Oublier le facteur 1/3 dans le volume d'une pyramide",
      "Confondre hauteur et génératrice pour un cône",
      "Utiliser une arête oblique comme hauteur",
      "Donner un volume en cm² au lieu de cm³",
    ],
    faq: [
      { q: "Pourquoi le volume d'une pyramide est-il le tiers de celui d'un prisme ?", a: "Parce qu'il faut exactement trois pyramides de même base et de même hauteur pour remplir le prisme correspondant. C'est un résultat démontrable, pas une convention." },
      { q: "Quelle différence entre la hauteur et la génératrice d'un cône ?", a: "La hauteur est perpendiculaire à la base et passe par le centre ; la génératrice est le segment qui relie le sommet à un point du cercle de base. Ce sont deux longueurs distinctes." },
      { q: "Comment vérifier qu'un patron est correct ?", a: "En comptant les faces et en vérifiant que les arêtes qui doivent se rejoindre ont la même longueur. Un patron incohérent ne se referme jamais correctement." },
    ],
  },

  "2APIC|maths|Théorème de Thalès": {
    intro:
      "Le théorème de Thalès permet de calculer des longueurs dans des configurations d'agrandissement-réduction. C'est l'outil de référence dès qu'il y a des droites parallèles.",
    objectives: [
      "Reconnaître une configuration de Thalès",
      "Calculer une longueur avec le théorème",
      "Démontrer que deux droites sont parallèles (réciproque)",
      "Utiliser le rapport de réduction",
    ],
    notions: [
      { title: "La configuration", body: "Deux droites sécantes en un point A, coupées par deux droites parallèles en M, N et B, C. On obtient AM/AB = AN/AC = MN/BC : c'est la configuration triangulaire de Thalès." },
      { title: "Le rapport de réduction", body: "Le rapport AM/AB mesure l'agrandissement ou la réduction. S'il vaut 1/3, toutes les longueurs du petit triangle valent le tiers de celles du grand." },
      { title: "La réciproque", body: "Si AM/AB = AN/AC et si M, N, B, C sont alignés dans le bon ordre, alors (MN) et (BC) sont parallèles. Elle sert à démontrer un parallélisme." },
      { title: "Ce qui ne se conserve pas", body: "Le théorème de Thalès conserve les angles et les rapports de longueurs, mais pas les aires : le rapport des aires est le carré du rapport de longueurs." },
    ],
    steps: [
      { n: 1, title: "Repérer la configuration", body: "Deux sécantes et deux parallèles : sans parallèles, Thalès ne s'applique pas." },
      { n: 2, title: "Écrire les rapports", body: "On écrit les rapports en partant toujours du même sommet, dans le même ordre." },
      { n: 3, title: "Remplacer par les valeurs", body: "On substitue les longueurs connues et on résout par produit en croix." },
      { n: 4, title: "Conclure avec l'unité", body: "On précise l'unité et on vérifie la vraisemblance du résultat." },
    ],
    pitfalls: [
      "Utiliser Thalès sans vérifier que les droites sont parallèles",
      "Écrire les rapports dans le désordre et obtenir un résultat faux",
      "Utiliser le rapport de longueurs pour les aires",
      "Oublier de préciser l'ordre d'alignement pour la réciproque",
    ],
    faq: [
      { q: "Comment savoir si je peux utiliser Thalès ?", a: "Il faut une configuration à deux droites sécantes coupées par deux parallèles. Sans parallélisme, ni le théorème ni sa réciproque ne s'appliquent." },
      { q: "Quelle est la différence entre Thalès et Pythagore ?", a: "Thalès utilise le parallélisme et des rapports de longueurs ; Pythagore utilise l'angle droit et des carrés. Ils ne s'appliquent jamais dans la même configuration." },
      { q: "Le rapport de réduction s'applique-t-il aux aires ?", a: "Non. Les aires varient avec le carré du rapport. Si les longueurs sont réduites de moitié, les aires sont divisées par quatre." },
    ],
  },

  /* ═══════════════════════════════════ 3APIC · MATHÉMATIQUES ═══════════════ */
  "3APIC|maths|Racines carrées": {
    intro:
      "Le chapitre qui prépare tout le lycée. La racine carrée n'est pas un calcul approximatif : c'est une écriture exacte qu'il faut savoir manipuler, simplifier et encadrer.",
    objectives: [
      "Simplifier une racine carrée",
      "Additionner et multiplier des racines",
      "Rationaliser un dénominateur",
      "Encadrer une racine carrée",
    ],
    notions: [
      { title: "Définition", body: "√a est le nombre positif dont le carré est a, défini uniquement pour a ≥ 0. Ainsi √25 = 5, et non −5, même si (−5)² = 25." },
      { title: "Règles de calcul", body: "√(ab) = √a × √b et √(a/b) = √a / √b. Attention : √(a + b) n'est jamais égal à √a + √b. Cette erreur est la plus fréquente du chapitre." },
      { title: "Simplifier", body: "On isole les carrés parfaits : √72 = √(36 × 2) = 6√2. Simplifier rend les calculs possibles et les résultats lisibles." },
      { title: "Rationaliser", body: "Écrire 1/√2 sous la forme √2/2 supprime la racine du dénominateur, ce qui facilite les calculs et est exigé à l'examen." },
    ],
    steps: [
      { n: 1, title: "Décomposer", body: "On cherche le plus grand carré parfait contenu dans le nombre sous la racine." },
      { n: 2, title: "Extraire", body: "On sépare le carré parfait et on sort sa racine devant le radical." },
      { n: 3, title: "Regrouper si possible", body: "On ne peut additionner que des racines semblables : 3√2 + 5√2 = 8√2." },
      { n: 4, title: "Vérifier par encadrement", body: "On situe le résultat entre deux entiers pour contrôler la vraisemblance." },
    ],
    pitfalls: [
      "Écrire √(a + b) = √a + √b",
      "Oublier que √a est toujours positif",
      "Additionner 3√2 et 5√3",
      "Laisser une racine au dénominateur dans un résultat final",
    ],
    faq: [
      { q: "√9 + √16 est-il égal à √25 ?", a: "Non. √9 + √16 = 3 + 4 = 7, alors que √25 = 5. La racine ne se distribue pas sur une addition, seulement sur un produit ou un quotient." },
      { q: "Pourquoi √a est-il toujours positif ?", a: "Par convention, le symbole √ désigne la racine carrée positive. L'équation x² = 9 a deux solutions, 3 et −3, mais √9 vaut seulement 3." },
      { q: "Comment simplifier √50 ?", a: "On cherche un carré parfait : 50 = 25 × 2, donc √50 = √25 × √2 = 5√2. On décompose toujours par un carré parfait le plus grand possible." },
    ],
  },

  "3APIC|maths|Identités remarquables et puissances": {
    intro:
      "Chapitre charnière de 3APIC : maîtrise des identités remarquables dans les deux sens et des règles de puissances, indispensables pour l'équation du second degré et pour toute la physique.",
    objectives: [
      "Développer et factoriser avec les identités remarquables",
      "Appliquer les règles de puissances",
      "Écrire un nombre en notation scientifique",
      "Résoudre une équation produit",
    ],
    notions: [
      { title: "Les trois identités", body: "(a+b)² = a² + 2ab + b², (a−b)² = a² − 2ab + b², (a+b)(a−b) = a² − b². Les connaître dans les deux sens est la clé : développer et factoriser." },
      { title: "Les règles de puissances", body: "aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, et a⁻ⁿ = 1/aⁿ. Attention : a⁰ = 1 pour tout a non nul, ce qui surprend souvent." },
      { title: "Notation scientifique", body: "Un nombre s'écrit sous la forme a × 10ⁿ avec 1 ≤ a < 10. C'est la notation imposée en sciences, notamment en physique où les ordres de grandeur comptent." },
      { title: "Équation produit", body: "Si A × B = 0, alors A = 0 ou B = 0. Cette propriété transforme une équation du second degré factorisée en deux équations du premier degré." },
    ],
    steps: [
      { n: 1, title: "Identifier la forme", body: "Carré d'une somme, d'une différence, différence de carrés, ou simple double distributivité." },
      { n: 2, title: "Développer sans se presser", body: "On écrit tous les termes avant de réduire, pour ne pas en perdre en route." },
      { n: 3, title: "Pour factoriser, reconnaître", body: "On compare l'expression aux identités : deux carrés séparés par un moins signent une différence de carrés." },
      { n: 4, title: "Résoudre avec le produit nul", body: "Après factorisation, chaque facteur donne une solution. On présente les solutions sous forme d'ensemble." },
    ],
    pitfalls: [
      "Écrire (a − b)² = a² − b²",
      "Confondre a² × a³ et a⁵ avec (a²)³",
      "Oublier que a⁰ = 1",
      "Diviser par une expression qui peut être nulle en résolvant",
    ],
    faq: [
      { q: "Comment choisir entre les trois identités remarquables ?", a: "On regarde la structure : un carré plus un double produit conduit à (a+b)², une différence de deux carrés à (a+b)(a−b), et un développement direct utilise les trois." },
      { q: "Pourquoi a⁰ vaut-il 1 ?", a: "Parce que aᵐ / aᵐ = aᵐ⁻ᵐ = a⁰, et qu'un nombre non nul divisé par lui-même vaut 1. La convention découle de la cohérence des règles de puissances." },
      { q: "À quoi sert la factorisation pour résoudre une équation ?", a: "La propriété du produit nul transforme une équation compliquée en deux équations simples. Résoudre x² − 5x + 6 = 0 devient trivial une fois écrit (x−2)(x−3) = 0." },
    ],
  },

  "3APIC|maths|Ordre et opérations": {
    intro:
      "Approfondissement de l'ordre en 3APIC : inéquations du premier degré, intervalles et systèmes d'inéquations. Le chapitre prépare directement la résolution d'inéquations du lycée.",
    objectives: [
      "Résoudre une inéquation du premier degré",
      "Représenter les solutions sur une droite graduée",
      "Utiliser la notation des intervalles",
      "Inverser le sens lors d'une multiplication par un négatif",
    ],
    notions: [
      { title: "Résoudre une inéquation", body: "On procède comme pour une équation, mais à chaque multiplication ou division par un nombre négatif, le sens de l'inégalité s'inverse. C'est la seule différence, et elle est décisive." },
      { title: "Notation des intervalles", body: "x > 3 s'écrit ]3 ; +∞[, et x ≥ 3 s'écrit [3 ; +∞[. Le crochet ouvert exclut la borne, le crochet fermé l'inclut : la confusion entre les deux coûte des points." },
      { title: "Intersection de solutions", body: "Un système d'inéquations impose plusieurs conditions à la fois : les solutions sont les valeurs qui satisfont toutes les conditions simultanément, donc l'intersection des intervalles." },
      { title: "Représentation graphique", body: "Sur une droite graduée, un crochet indique si la borne est prise ; une zone hachurée montre les solutions. Le graphique vérifie le calcul." },
    ],
    steps: [
      { n: 1, title: "Simplifier chaque membre", body: "Développer et réduire avant de transposer, comme pour une équation." },
      { n: 2, title: "Transposer les x", body: "Regrouper l'inconnue d'un côté, les constantes de l'autre." },
      { n: 3, title: "Diviser en surveillant le signe", body: "Si le coefficient est négatif, on inverse le sens de l'inégalité." },
      { n: 4, title: "Écrire l'ensemble solution", body: "Intervalle, puis représentation sur la droite graduée." },
    ],
    pitfalls: [
      "Oublier d'inverser le sens en divisant par un négatif",
      "Confondre crochet ouvert et crochet fermé",
      "Prendre l'union au lieu de l'intersection dans un système",
      "Oublier de représenter les solutions quand c'est demandé",
    ],
    faq: [
      { q: "Quand inverse-t-on le sens d'une inégalité ?", a: "Uniquement quand on multiplie ou divise les deux membres par un nombre strictement négatif. Ajouter ou soustraire ne change jamais le sens." },
      { q: "Comment écrire x < 5 en intervalle ?", a: "]−∞ ; 5[. Le crochet est ouvert devant 5 parce que la valeur est exclue, et devant −∞ par convention, l'infini n'étant jamais atteint." },
      { q: "Quelle différence entre une inéquation et un système ?", a: "Une inéquation donne un ensemble de solutions. Un système en combine plusieurs : il faut que toutes les conditions soient vraies en même temps, ce qui correspond à l'intersection." },
    ],
  },

  "3APIC|maths|Théorème de Thalès": {
    intro:
      "En 3APIC, Thalès est utilisé comme outil de démonstration et de calcul dans des configurations plus variées, y compris avec des agrandissements et des problèmes concrets.",
    objectives: [
      "Appliquer Thalès dans des configurations variées",
      "Démontrer un parallélisme par la réciproque",
      "Calculer un rapport d'agrandissement",
      "Résoudre un problème concret de mesure",
    ],
    notions: [
      { title: "Configuration triangulaire et papillon", body: "Le théorème s'applique aussi aux configurations « en papillon », où deux triangles partagent un sommet de part et d'autre. La rédaction doit alors préciser l'ordre des points." },
      { title: "Rapport et agrandissement", body: "Le rapport de Thalès est le coefficient d'agrandissement ou de réduction. Il relie toutes les longueurs homologues, ce qui permet de calculer une longueur inconnue parmi plusieurs." },
      { title: "La réciproque en pratique", body: "Pour démontrer que (MN) ∥ (BC), on calcule séparément AM/AB et AN/AC et on vérifie l'égalité, en précisant l'alignement dans le même ordre." },
      { title: "Application concrète", body: "Thalès permet de mesurer une hauteur inaccessible par une mesure d'ombre, ou une distance en mer par visée : c'est son intérêt historique et pratique." },
    ],
    steps: [
      { n: 1, title: "Repérer le parallélisme", body: "Sans parallèles, pas de Thalès. On commence toujours par cette vérification." },
      { n: 2, title: "Choisir le sommet commun", body: "Les rapports s'écrivent à partir du même sommet, en gardant le même ordre sur chaque droite." },
      { n: 3, title: "Écrire et résoudre", body: "On substitue les longueurs et on résout par produit en croix." },
      { n: 4, title: "Contrôler le résultat", body: "Une longueur obtenue doit être cohérente avec le rapport d'agrandissement." },
    ],
    pitfalls: [
      "Oublier de vérifier le parallélisme avant d'appliquer le théorème",
      "Écrire les rapports avec des points non homologues",
      "Utiliser le rapport de longueurs pour les aires",
      "Négliger l'ordre d'alignement dans la réciproque",
    ],
    faq: [
      { q: "Le théorème s'applique-t-il à la configuration en papillon ?", a: "Oui, à condition que les droites coupées soient parallèles et que les rapports soient écrits à partir du sommet commun, en respectant les points homologues." },
      { q: "Comment mesurer une hauteur inaccessible avec Thalès ?", a: "En utilisant l'ombre : le rapport entre la hauteur et l'ombre est le même pour tous les objets au même moment. On mesure l'ombre d'un bâton connu pour déduire la hauteur de l'arbre." },
      { q: "Que signifie un rapport de Thalès supérieur à 1 ?", a: "Que l'on passe d'une petite figure à une grande : c'est un agrandissement. Un rapport inférieur à 1 correspond à une réduction." },
    ],
  },

  "3APIC|maths|Triangle rectangle et trigonométrie": {
    intro:
      "Le chapitre installe cos, sin et tan, qui remplacent le seul cosinus de 2APIC. C'est l'outil indispensable pour résoudre complètement un triangle rectangle et pour toute la physique du lycée.",
    objectives: [
      "Utiliser cos, sin et tan dans un triangle rectangle",
      "Calculer une longueur ou un angle",
      "Choisir la bonne formule selon les données",
      "Résoudre un triangle rectangle complet",
    ],
    notions: [
      { title: "Les trois rapports", body: "cos = adjacent/hypoténuse, sin = opposé/hypoténuse, tan = opposé/adjacent. Le moyen mnémotechnique SOH-CAH-TOA aide à les retrouver sans se tromper." },
      { title: "Choisir la formule", body: "On regarde d'abord ce qui est connu et ce qui est cherché. Deux côtés : Pythagore ou trigonométrie. Un angle et un côté : trigonométrie obligatoire." },
      { title: "Valeurs remarquables", body: "sin30° = 0,5, cos60° = 0,5, tan45° = 1, sin45° = cos45° = √2/2. Ces valeurs doivent être connues, car elles permettent de calculer sans calculatrice." },
      { title: "Résoudre un triangle", body: "Résoudre un triangle rectangle, c'est trouver tous ses côtés et tous ses angles, en combinant Pythagore et trigonométrie." },
    ],
    steps: [
      { n: 1, title: "Nommer les côtés", body: "Pour l'angle utilisé : adjacent, opposé, hypoténuse. Cette étape conditionne la justesse du calcul." },
      { n: 2, title: "Choisir le rapport", body: "Selon les deux côtés mis en jeu, on choisit cos, sin ou tan." },
      { n: 3, title: "Écrire l'équation", body: "On pose la relation, on remplace par les valeurs, puis on résout." },
      { n: 4, title: "Contrôler", body: "Un sinus ou un cosinus doit être inférieur à 1 ; la tangente peut dépasser 1." },
    ],
    pitfalls: [
      "Confondre opposé et adjacent pour l'angle choisi",
      "Utiliser cos quand il faut tan",
      "Oublier de mettre la calculatrice en degrés",
      "Chercher un angle avec Pythagore, qui ne le permet pas",
    ],
    faq: [
      { q: "Comment retenir cos, sin et tan ?", a: "CAH-SOH-TOA : cosinus = adjacent sur hypoténuse, sinus = opposé sur hypoténuse, tangente = opposé sur adjacent. L'ordre des mots donne la formule." },
      { q: "Quand utiliser la trigonométrie plutôt que Pythagore ?", a: "Pythagore relie trois longueurs. La trigonométrie relie un angle à deux longueurs : dès qu'un angle entre dans le problème, c'est elle qu'il faut utiliser." },
      { q: "Pourquoi tan45° vaut-il 1 ?", a: "Dans un triangle rectangle isocèle, les deux côtés de l'angle droit sont égaux, donc opposé et adjacent ont la même longueur : leur rapport vaut 1." },
    ],
  },

  "3APIC|maths|Angles inscrits et angles au centre": {
    intro:
      "Chapitre de géométrie circulaire, souvent redouté et pourtant très réglé. Deux résultats suffisent à résoudre la majorité des exercices.",
    objectives: [
      "Utiliser la relation entre angle inscrit et angle au centre",
      "Reconnaître des angles interceptant le même arc",
      "Démontrer qu'un triangle est rectangle par son cercle",
      "Calculer un angle dans un cercle",
    ],
    notions: [
      { title: "Angle au centre, angle inscrit", body: "Un angle au centre a son sommet au centre du cercle ; un angle inscrit a son sommet sur le cercle. S'ils interceptent le même arc, l'angle au centre vaut le double de l'angle inscrit." },
      { title: "Angles interceptant le même arc", body: "Deux angles inscrits qui interceptent le même arc sont égaux. C'est une propriété d'une grande efficacité pour démontrer des égalités d'angles sans calcul." },
      { title: "Le cas du diamètre", body: "Si un côté d'un triangle inscrit est un diamètre, alors le triangle est rectangle. C'est la réciproque du théorème du cercle circonscrit, très utilisée pour démontrer un angle droit." },
      { title: "Angle inscrit et angle plat", body: "Un angle inscrit qui intercepte un demi-cercle mesure 90° : c'est le cas particulier du diamètre, qui découle directement de la relation de doublement." },
    ],
    steps: [
      { n: 1, title: "Repérer le sommet", body: "Centre du cercle ou point du cercle : c'est ce qui distingue angle au centre et angle inscrit." },
      { n: 2, title: "Identifier l'arc intercepté", body: "Deux angles ne se comparent que s'ils interceptent le même arc." },
      { n: 3, title: "Appliquer la relation", body: "Angle au centre = 2 × angle inscrit, ou l'inverse selon ce qui est cherché." },
      { n: 4, title: "Vérifier la cohérence", body: "Un angle inscrit dans un cercle ne peut pas dépasser 180°, ce qui élimine les erreurs grossières." },
    ],
    pitfalls: [
      "Comparer deux angles qui n'interceptent pas le même arc",
      "Confondre le doublement et la division par deux",
      "Oublier que le théorème du diamètre exige que le côté soit un diamètre",
      "Placer le sommet au mauvais endroit sur la figure",
    ],
    faq: [
      { q: "Pourquoi l'angle au centre vaut-il le double de l'angle inscrit ?", a: "Les deux interceptent le même arc, et l'angle au centre mesure l'arc entier alors que l'angle inscrit n'en mesure que la moitié. C'est une conséquence de la définition de la mesure d'un arc." },
      { q: "Comment démontrer qu'un triangle est rectangle dans un cercle ?", a: "Si l'un de ses côtés est un diamètre du cercle circonscrit, le triangle est rectangle en le point opposé à ce diamètre. C'est la propriété la plus rapide à mobiliser." },
      { q: "Deux angles inscrits peuvent-ils être supplémentaires ?", a: "Oui, s'ils interceptent deux arcs complémentaires, c'est-à-dire si leurs sommets sont opposés sur le cercle. Dans un quadrilatère cyclique, les angles opposés sont supplémentaires." },
    ],
  },

  "3APIC|maths|Triangles isométriques et semblables": {
    intro:
      "Deux chapitres réunis : reconnaître quand deux triangles sont superposables (isométriques) ou seulement de même forme (semblables), et exploiter ce que cela permet de conclure.",
    objectives: [
      "Reconnaître des triangles isométriques",
      "Reconnaître des triangles semblables",
      "Utiliser les rapports de similitude",
      "Démontrer avec les cas d'isométrie",
    ],
    notions: [
      { title: "Isométrie", body: "Deux triangles sont isométriques s'ils sont superposables : mêmes longueurs, mêmes angles. Trois conditions bien choisies suffisent : trois côtés, deux côtés et l'angle compris, un côté et deux angles adjacents." },
      { title: "Similitude", body: "Deux triangles sont semblables s'ils ont les mêmes angles, donc la même forme, mais pas nécessairement la même taille. Les longueurs homologues sont proportionnelles." },
      { title: "Rapport de similitude", body: "Le rapport k relie les longueurs homologues. Les aires sont multipliées par k², ce qui est une source fréquente d'erreur dans les exercices de calcul d'aire." },
      { title: "Conséquences pratiques", body: "L'isométrie permet de transporter des longueurs et des angles. La similitude permet de calculer des longueurs inaccessibles, par proportionnalité." },
    ],
    steps: [
      { n: 1, title: "Comparer les angles", body: "Si les angles sont égaux deux à deux, les triangles sont semblables : c'est le test le plus rapide." },
      { n: 2, title: "Identifier les côtés homologues", body: "On les repère grâce aux angles : le côté opposé au même angle est homologue." },
      { n: 3, title: "Calculer le rapport", body: "On divise une longueur par sa longueur homologue pour obtenir k." },
      { n: 4, title: "Conclure sur les aires", body: "Si l'on cherche une aire, on multiplie par k² et non par k." },
    ],
    pitfalls: [
      "Confondre isométrie et similitude",
      "Apparier des côtés qui ne sont pas homologues",
      "Multiplier l'aire par k au lieu de k²",
      "Utiliser un cas d'isométrie avec des éléments mal placés",
    ],
    faq: [
      { q: "Quelle différence entre triangles isométriques et semblables ?", a: "Les triangles isométriques sont superposables, donc de même taille. Les triangles semblables ont la même forme mais peuvent être agrandis ou réduits." },
      { q: "Pourquoi le rapport des aires est-il k² ?", a: "Parce que l'aire dépend de deux dimensions : si chaque longueur est multipliée par k, la surface est multipliée par k × k = k²." },
      { q: "Combien de conditions faut-il pour l'isométrie ?", a: "Trois, mais bien choisies. Trois longueurs suffisent ; deux longueurs et l'angle compris aussi ; un côté et deux angles adjacents également. Trois angles ne suffisent pas." },
    ],
  },

  "3APIC|maths|Équations et inéquations": {
    intro:
      "Le chapitre le plus important de 3APIC pour l'examen régional : équations du second degré par factorisation, inéquations, et mise en équation de problèmes.",
    objectives: [
      "Résoudre une équation produit",
      "Résoudre une équation du second degré par factorisation",
      "Résoudre une inéquation du premier degré",
      "Mettre un problème en équation ou en inéquation",
    ],
    notions: [
      { title: "Équation produit", body: "Un produit est nul si et seulement si l'un de ses facteurs est nul. C'est la propriété centrale, celle qui permet de résoudre les équations du second degré factorisables." },
      { title: "Factoriser puis résoudre", body: "x² − 5x + 6 = 0 devient (x − 2)(x − 3) = 0, donc x = 2 ou x = 3. La difficulté est la factorisation, pas la résolution." },
      { title: "Inéquation du premier degré", body: "Même méthode que l'équation, mais le sens s'inverse en multipliant ou divisant par un négatif. L'ensemble solution s'écrit en intervalle." },
      { title: "Mise en équation", body: "On nomme l'inconnue, on traduit l'énoncé, on résout, puis on vérifie que la solution a un sens dans le contexte du problème." },
    ],
    steps: [
      { n: 1, title: "Ramener à zéro", body: "Pour une équation du second degré, on regroupe tous les termes d'un côté avant de factoriser." },
      { n: 2, title: "Factoriser", body: "Facteur commun, identité remarquable ou trinôme factorisable : on cherche la forme produit." },
      { n: 3, title: "Appliquer le produit nul", body: "Chaque facteur égal à zéro donne une équation du premier degré." },
      { n: 4, title: "Vérifier et conclure", body: "On remplace chaque solution dans l'équation de départ et on rejette celles qui n'ont pas de sens." },
    ],
    pitfalls: [
      "Diviser par x et perdre la solution x = 0",
      "Oublier de ramener à zéro avant de factoriser",
      "Inverser le sens d'une inéquation au mauvais moment",
      "Accepter une solution négative pour une longueur",
    ],
    faq: [
      { q: "Comment résoudre x² = 9 ?", a: "L'équation a deux solutions : 3 et −3, car les deux nombres ont pour carré 9. On peut aussi écrire x² − 9 = 0, soit (x−3)(x+3) = 0." },
      { q: "Pourquoi ne peut-on pas diviser par x ?", a: "Parce que x peut être nul, et qu'on ne divise pas par zéro. On factorise par x à la place, ce qui fait apparaître la solution x = 0 sans la perdre." },
      { q: "Comment reconnaître une équation du second degré ?", a: "Elle contient un terme en x². Mais toutes ne se résolvent pas par factorisation : le discriminant, vu au lycée, est nécessaire quand la factorisation n'apparaît pas." },
    ],
  },

  "3APIC|maths|Vecteurs : translation et produit": {
    intro:
      "Approfondissement vectoriel : somme, produit par un réel, coordonnées. Le chapitre prépare la géométrie analytique et donne un outil puissant pour démontrer des alignements et des parallélismes.",
    objectives: [
      "Additionner des vecteurs et les multiplier par un réel",
      "Utiliser les coordonnées vectorielles",
      "Démontrer un alignement avec des vecteurs",
      "Utiliser la colinéarité",
    ],
    notions: [
      { title: "Somme de vecteurs", body: "La somme se construit bout à bout, ou par la règle du parallélogramme. La relation de Chasles, AB + BC = AC, reste l'outil de simplification principal." },
      { title: "Produit par un réel", body: "Multiplier un vecteur par k donne un vecteur de même direction ; le sens est conservé si k > 0, inversé si k < 0, et la longueur est multipliée par |k|." },
      { title: "Coordonnées", body: "Les coordonnées du vecteur AB sont (x_B − x_A ; y_B − y_A). C'est la formule la plus utilisée du chapitre, et la soustraction dans cet ordre est essentielle." },
      { title: "Colinéarité", body: "Deux vecteurs sont colinéaires si l'un est un multiple de l'autre. En coordonnées, cela se traduit par xy' − yx' = 0. La colinéarité sert à démontrer un parallélisme ou un alignement." },
    ],
    steps: [
      { n: 1, title: "Calculer les coordonnées", body: "Extrémité moins origine, coordonnée par coordonnée." },
      { n: 2, title: "Tester la colinéarité", body: "On calcule le déterminant xy' − yx' et on regarde s'il est nul." },
      { n: 3, title: "Conclure", body: "Colinéaires et de même origine signifient alignement ; sans origine commune, parallélisme." },
      { n: 4, title: "Rédiger", body: "On énonce la propriété utilisée et la conclusion, sans sauter d'étape." },
    ],
    pitfalls: [
      "Inverser origine et extrémité dans les coordonnées",
      "Confondre colinéarité et égalité",
      "Oublier que le déterminant nul signifie colinéaire, pas nul",
      "Croire que deux vecteurs colinéaires ont forcément le même sens",
    ],
    faq: [
      { q: "Comment démontrer que trois points sont alignés ?", a: "On calcule les coordonnées de deux vecteurs issus du même point, puis on vérifie que leur déterminant est nul : cela prouve la colinéarité, donc l'alignement." },
      { q: "Deux vecteurs colinéaires sont-ils égaux ?", a: "Non. Deux vecteurs colinéaires ont la même direction, mais pas nécessairement la même longueur ni le même sens. L'égalité exige les trois." },
      { q: "Quelle différence entre colinéarité et parallélisme ?", a: "Deux vecteurs colinéaires ont des supports parallèles. Si les vecteurs partagent un point, le parallélisme devient un alignement." },
    ],
  },

  "3APIC|maths|Géométrie analytique": {
    intro:
      "Passer de la géométrie de la figure à celle des coordonnées : distance, milieu, équation de droite. Le chapitre donne une méthode de calcul là où la géométrie classique demandait de l'intuition.",
    objectives: [
      "Calculer une distance entre deux points",
      "Déterminer les coordonnées du milieu",
      "Trouver l'équation d'une droite",
      "Utiliser le coefficient directeur",
    ],
    notions: [
      { title: "Distance entre deux points", body: "AB = √((x_B − x_A)² + (y_B − y_A)²). Cette formule est l'application directe de Pythagore dans un repère orthonormé, ce qui mérite d'être compris plutôt que récité." },
      { title: "Milieu d'un segment", body: "Le milieu I de [AB] a pour coordonnées la moyenne des coordonnées de A et de B. C'est la formule la plus simple du chapitre, souvent mal appliquée par précipitation." },
      { title: "Équation de droite", body: "Une droite non verticale a une équation de la forme y = mx + p, où m est le coefficient directeur et p l'ordonnée à l'origine. Une droite verticale s'écrit x = c." },
      { title: "Coefficient directeur", body: "m = (y_B − y_A)/(x_B − x_A) mesure l'inclinaison. Deux droites sont parallèles si et seulement si leurs coefficients directeurs sont égaux." },
    ],
    steps: [
      { n: 1, title: "Lire les coordonnées", body: "On repère les points dans le repère, en vérifiant l'unité de chaque axe." },
      { n: 2, title: "Choisir la formule", body: "Distance, milieu ou équation de droite : chaque question correspond à une formule précise." },
      { n: 3, title: "Calculer sans arrondi intermédiaire", body: "On garde les valeurs exactes jusqu'au résultat final, pour éviter les accumulations d'erreurs." },
      { n: 4, title: "Interpréter", body: "Une distance négative est impossible ; un coefficient directeur permet de décrire l'inclinaison en mots." },
    ],
    pitfalls: [
      "Oublier les carrés dans la formule de distance",
      "Se tromper d'ordre dans la soustraction des coordonnées",
      "Inverser x et y dans le coefficient directeur",
      "Oublier le cas des droites verticales",
    ],
    faq: [
      { q: "Pourquoi la formule de distance utilise-t-elle Pythagore ?", a: "Parce que le déplacement horizontal et le déplacement vertical forment les deux côtés de l'angle droit d'un triangle rectangle, dont la distance cherchée est l'hypoténuse." },
      { q: "Comment trouver l'équation d'une droite passant par deux points ?", a: "On calcule le coefficient directeur m, puis on utilise l'une des deux points pour trouver p. On vérifie ensuite avec l'autre point." },
      { q: "Deux droites parallèles ont-elles la même équation ?", a: "Non, elles ont le même coefficient directeur mais des ordonnées à l'origine différentes. Leurs équations sont de la forme y = mx + p et y = mx + p' avec p ≠ p'." },
    ],
  },

  "3APIC|maths|Systèmes d'équations": {
    intro:
      "Résoudre deux équations à deux inconnues simultanément. Le chapitre installe la substitution et la combinaison linéaire, deux méthodes qui restent utiles jusqu'au supérieur.",
    objectives: [
      "Résoudre un système par substitution",
      "Résoudre un système par combinaison",
      "Modéliser un problème à deux inconnues",
      "Interpréter graphiquement une solution",
    ],
    notions: [
      { title: "La substitution", body: "On exprime une inconnue en fonction de l'autre dans une équation, puis on remplace dans la seconde. La méthode est systématique et convient quand un coefficient vaut ±1." },
      { title: "La combinaison linéaire", body: "On multiplie les équations pour faire apparaître des coefficients opposés sur une inconnue, puis on additionne pour l'éliminer. C'est la méthode la plus rapide quand les coefficients sont bien choisis." },
      { title: "Interprétation graphique", body: "Chaque équation représente une droite ; la solution du système est le point d'intersection. Un système sans solution correspond à deux droites parallèles." },
      { title: "Problèmes à deux inconnues", body: "Deux informations indépendantes donnent deux équations. Nommer clairement les inconnues évite la plupart des erreurs de traduction." },
    ],
    steps: [
      { n: 1, title: "Choisir la méthode", body: "Substitution si un coefficient est ±1, combinaison si les coefficients s'équilibrent facilement." },
      { n: 2, title: "Éliminer une inconnue", body: "On obtient une équation à une seule inconnue, donc résoluble." },
      { n: 3, title: "Trouver la seconde", body: "On reporte la valeur trouvée dans l'une des équations d'origine." },
      { n: 4, title: "Vérifier dans les deux équations", body: "Un système exige que la solution satisfasse les deux : on contrôle les deux, pas une seule." },
    ],
    pitfalls: [
      "Vérifier la solution dans une seule équation",
      "Oublier de multiplier l'ensemble de l'équation par le même facteur",
      "Se tromper de signe en additionnant les équations",
      "Confondre le nombre de solutions : aucune, une, ou une infinité",
    ],
    faq: [
      { q: "Quand utiliser la substitution plutôt que la combinaison ?", a: "La substitution est plus simple quand une inconnue a un coefficient de 1 ou −1. Sinon, la combinaison est généralement plus rapide et moins sujette aux erreurs." },
      { q: "Que signifie un système sans solution ?", a: "Que les deux équations sont incompatibles : graphiquement, les droites sont parallèles et ne se coupent jamais. Le système n'admet aucun couple solution." },
      { q: "Comment vérifier un système ?", a: "En remplaçant le couple trouvé dans les deux équations d'origine. Si l'une des deux n'est pas vérifiée, la solution est fausse." },
    ],
  },

  "3APIC|maths|Fonctions linéaires et affines": {
    intro:
      "Première rencontre sérieuse avec la notion de fonction. Le chapitre distingue linéaire et affine, et relie expression algébrique, tableau et représentation graphique.",
    objectives: [
      "Reconnaître une fonction linéaire ou affine",
      "Calculer des images et des antécédents",
      "Tracer une droite à partir de son expression",
      "Interpréter le coefficient directeur",
    ],
    notions: [
      { title: "Linéaire ou affine", body: "Une fonction linéaire s'écrit f(x) = ax et traduit une proportionnalité : sa droite passe par l'origine. Une fonction affine s'écrit f(x) = ax + b et sa droite ne passe pas nécessairement par l'origine." },
      { title: "Image et antécédent", body: "L'image se calcule en remplaçant x par sa valeur. L'antécédent exige de résoudre une équation : c'est l'opération inverse, et c'est là que les élèves se trompent le plus." },
      { title: "Le coefficient directeur", body: "a mesure la pente : positif, la droite monte ; négatif, elle descend. Plus |a| est grand, plus la pente est raide." },
      { title: "L'ordonnée à l'origine", body: "b est la valeur de f(0) : c'est le point où la droite coupe l'axe des ordonnées. En contexte concret, c'est souvent l'abonnement ou le coût fixe." },
    ],
    steps: [
      { n: 1, title: "Identifier le type", body: "Un terme constant en plus du terme en x ? Alors la fonction est affine, pas linéaire." },
      { n: 2, title: "Pour une image : remplacer", body: "On substitue la valeur de x dans l'expression, puis on calcule." },
      { n: 3, title: "Pour un antécédent : résoudre", body: "On pose l'équation f(x) = valeur et on résout, exactement comme une équation classique." },
      { n: 4, title: "Tracer avec deux points", body: "Deux points suffisent pour une droite. On choisit des valeurs de x qui donnent des calculs simples." },
    ],
    pitfalls: [
      "Confondre image et antécédent",
      "Appeler linéaire une fonction affine",
      "Oublier que la droite d'une fonction linéaire passe par l'origine",
      "Tracer une droite avec un seul point",
    ],
    faq: [
      { q: "Quelle différence entre fonction linéaire et affine ?", a: "La linéaire traduit une proportionnalité, sa droite passe par l'origine. L'affine ajoute une constante : sa droite est décalée, comme un abonnement auquel s'ajoute un prix proportionnel." },
      { q: "Comment calculer un antécédent ?", a: "On résout l'équation f(x) = y. Par exemple, pour f(x) = 3x + 2 et y = 11 : 3x + 2 = 11, donc x = 3. L'antécédent de 11 est 3." },
      { q: "Que représente le coefficient directeur concrètement ?", a: "Le taux de variation : de combien augmente le résultat quand x augmente de 1. Un tarif de 2 DH par cahier correspond à un coefficient directeur de 2." },
    ],
  },

  "3APIC|maths|Statistiques et probabilités": {
    intro:
      "Le chapitre mêle statistiques descriptives et première approche des probabilités. L'élève apprend à quantifier l'incertain, ce qui devient central au lycée.",
    objectives: [
      "Calculer moyenne, médiane et étendue",
      "Interpréter une série statistique complète",
      "Calculer une probabilité simple",
      "Utiliser un arbre de probabilités",
    ],
    notions: [
      { title: "Moyenne, médiane, étendue", body: "La moyenne résume par le calcul, la médiane coupe la série en deux, l'étendue mesure la dispersion. Ces trois indicateurs se complètent et ne se remplacent pas." },
      { title: "La médiane", body: "La médiane est la valeur qui partage la série en deux groupes de même effectif. Elle est plus robuste que la moyenne face aux valeurs extrêmes, ce qui la rend souvent plus parlante." },
      { title: "Probabilité", body: "La probabilité d'un événement est le rapport entre le nombre de cas favorables et le nombre de cas possibles, quand tous les cas sont équiprobables. Le résultat est toujours entre 0 et 1." },
      { title: "Arbre de probabilités", body: "L'arbre décompose une expérience en étapes successives. La probabilité d'un chemin est le produit des probabilités rencontrées, ce qui prépare la notion d'indépendance." },
    ],
    steps: [
      { n: 1, title: "Trier les valeurs", body: "Pour la médiane, la série doit être ordonnée. C'est l'étape oubliée le plus souvent." },
      { n: 2, title: "Calculer les indicateurs", body: "Moyenne pondérée, médiane par position, étendue par différence entre maximum et minimum." },
      { n: 3, title: "Pour une probabilité : compter", body: "On dénombre les cas favorables et le total des cas possibles, en vérifiant l'équiprobabilité." },
      { n: 4, title: "Interpréter", body: "On conclut par une phrase qui donne du sens aux nombres obtenus." },
    ],
    pitfalls: [
      "Calculer une médiane sur une série non triée",
      "Confondre probabilités et statistiques",
      "Annoncer une probabilité supérieure à 1",
      "Additionner les probabilités de chemins successifs au lieu de les multiplier",
    ],
    faq: [
      { q: "Quelle différence entre moyenne et médiane ?", a: "La moyenne tient compte de toutes les valeurs, y compris les extrêmes. La médiane partage la série en deux moitiés d'effectif égal et résiste mieux aux valeurs aberrantes." },
      { q: "Une probabilité peut-elle être supérieure à 1 ?", a: "Non. Une probabilité est toujours comprise entre 0 et 1. Un résultat supérieur à 1 signale une erreur de comptage, pas un événement exceptionnel." },
      { q: "Pourquoi multiplier les probabilités dans un arbre ?", a: "Parce que les étapes sont successives : on calcule la probabilité que la première étape ait lieu puis la seconde. La probabilité d'un chemin est le produit de ses branches." },
    ],
  },

  "3APIC|maths|Géométrie dans l'espace": {
    intro:
      "Solides de référence, sections planes et calculs de volumes : le chapitre consolide la vision dans l'espace et prépare la géométrie vectorielle du lycée.",
    objectives: [
      "Calculer le volume des solides usuels",
      "Reconnaître une section plane",
      "Construire et utiliser un patron",
      "Calculer l'aire et le volume d'une sphère",
    ],
    notions: [
      { title: "Les solides de référence", body: "Pavé droit, cylindre, prisme, pyramide, cône et sphère. Chacun a ses formules de volume, et le facteur 1/3 distingue les solides pointus des solides à bases parallèles." },
      { title: "Sections planes", body: "La section d'un solide par un plan est l'intersection : un rectangle pour un pavé coupé parallèlement à une face, un disque pour une sphère. Savoir décrire cette section est un attendu de l'examen." },
      { title: "Aire et volume de la sphère", body: "L'aire d'une sphère vaut 4πr² et son volume 4/3 πr³. Ces deux formules sont à connaître par cœur et se confondent facilement : la puissance distingue l'aire du volume." },
      { title: "Agrandissement d'un solide", body: "Si les dimensions sont multipliées par k, les aires le sont par k² et les volumes par k³. C'est la conséquence directe de la dimension d'un volume." },
    ],
    steps: [
      { n: 1, title: "Identifier le solide", body: "De la forme dépendent les formules. Un schéma annoté évite les confusions." },
      { n: 2, title: "Repérer les dimensions", body: "Rayon, hauteur, arête : on vérifie à quoi correspond chaque valeur dans la figure." },
      { n: 3, title: "Appliquer la formule", body: "On n'oublie ni le ÷ 3 ni le carré ou le cube du rayon." },
      { n: 4, title: "Conclure avec l'unité", body: "cm² pour une aire, cm³ pour un volume : l'unité valide le calcul." },
    ],
    pitfalls: [
      "Confondre l'aire et le volume de la sphère",
      "Oublier le facteur 1/3 pour la pyramide et le cône",
      "Utiliser le diamètre au lieu du rayon",
      "Mélanger les unités dans un même calcul",
    ],
    faq: [
      { q: "Quelle est la formule du volume d'une sphère ?", a: "V = 4/3 πr³. L'aire, elle, vaut 4πr². La présence du cube dans le volume et du carré dans l'aire permet de ne pas les confondre." },
      { q: "Comment reconnaître la section d'un cylindre par un plan parallèle à sa base ?", a: "C'est un disque de même rayon que la base. Si le plan est parallèle à l'axe, la section est un rectangle." },
      { q: "Que devient le volume si je double toutes les dimensions ?", a: "Il est multiplié par 8, car 2³ = 8. Les aires, elles, sont multipliées par 4. C'est l'effet d'un agrandissement de rapport 2." },
    ],
  },
};

/* ════════════════════════════════════════ 1APIC · PHYSIQUE-CHIMIE ═════════ */
Object.assign(CONTENT, {
  "1APIC|physique|L’eau dans notre environnement": {
    intro:
      "Premier chapitre de physique-chimie : l'élève apprend à observer, décrire et mesurer. L'eau sert de fil conducteur pour introduire les états de la matière et les changements d'état.",
    objectives: [
      "Distinguer les trois états de l'eau",
      "Décrire le cycle de l'eau",
      "Reconnaître une transformation physique",
      "Utiliser un vocabulaire scientifique précis",
    ],
    notions: [
      { title: "Les trois états", body: "L'eau existe à l'état solide (glace), liquide et gazeux (vapeur d'eau). Le passage d'un état à un autre est un changement d'état, qui ne modifie pas la nature chimique de l'eau." },
      { title: "Le cycle de l'eau", body: "Évaporation sous l'effet du soleil, condensation en nuages, précipitations, ruissellement et infiltration. Chaque étape du cycle correspond à un changement d'état." },
      { title: "Vapeur invisible", body: "La vapeur d'eau est invisible. Ce que l'on voit au-dessus d'une casserole, ce sont des gouttelettes d'eau liquide en suspension, et non de la vapeur." },
      { title: "L'eau dans l'environnement", body: "L'eau est présente dans l'air, le sol, les êtres vivants. La mesurer et la caractériser permet d'introduire les notions de masse, de volume et de masse volumique." },
    ],
    steps: [
      { n: 1, title: "Observer", body: "On décrit ce que l'on voit, sans interpréter : état, couleur, forme." },
      { n: 2, title: "Nommer l'état", body: "Solide, liquide ou gazeux, en s'appuyant sur des critères précis : forme propre ou non, volume propre ou non." },
      { n: 3, title: "Identifier la transformation", body: "On nomme le changement d'état : fusion, solidification, vaporisation ou condensation." },
      { n: 4, title: "Conclure", body: "On distingue ce qui relève de l'observation de ce qui relève de l'interprétation." },
    ],
    pitfalls: [
      "Confondre vapeur d'eau et fines gouttelettes",
      "Appeler « fonte » le passage de l'état solide à liquide en sciences",
      "Croire qu'un changement d'état crée une nouvelle substance",
      "Décrire une interprétation comme une observation",
    ],
    faq: [
      { q: "La vapeur d'eau est-elle visible ?", a: "Non. Elle est totalement invisible. Le nuage blanc au-dessus d'une casserole est constitué de minuscules gouttelettes liquides issues de la condensation de la vapeur au contact de l'air froid." },
      { q: "Que se passe-t-il quand l'eau gèle ?", a: "L'eau passe de l'état liquide à l'état solide : c'est la solidification. Les molécules s'immobilisent et s'organisent en un réseau, mais restent des molécules d'eau." },
      { q: "Pourquoi dit-on qu'un changement d'état est une transformation physique ?", a: "Parce que la substance reste la même : seule son organisation change. Une transformation chimique, elle, produirait une nouvelle substance." },
    ],
  },

  "1APIC|physique|Les états physiques de la matière": {
    intro:
      "Le chapitre explique la matière par le modèle particulaire : des molécules en mouvement dont l'agitation explique les trois états et leurs propriétés.",
    objectives: [
      "Décrire les trois états par le modèle particulaire",
      "Relier agitation et température",
      "Expliquer les propriétés des états",
      "Interpréter un changement d'état au niveau moléculaire",
    ],
    notions: [
      { title: "Le modèle particulaire", body: "Toute matière est constituée de particules très petites, en mouvement permanent. Leur agitation augmente avec la température, ce qui explique les propriétés macroscopiques." },
      { title: "Solide, liquide, gazeux", body: "Solide : particules serrées et ordonnées, vibrations. Liquide : particules serrées mais désordonnées, glissement. Gaz : particules éloignées et très agitées, expansion." },
      { title: "Forme et volume propres", body: "Un solide a une forme et un volume propres. Un liquide a un volume propre mais prend la forme du récipient. Un gaz n'a ni forme ni volume propres : il occupe tout l'espace disponible." },
      { title: "Interprétation des changements d'état", body: "Chauffer augmente l'agitation et permet aux particules de se libérer : fusion ou vaporisation. Refroidir réduit l'agitation et les rapproche : solidification ou condensation." },
    ],
    steps: [
      { n: 1, title: "Observer les propriétés", body: "Forme propre ? Volume propre ? Ces deux critères suffisent à identifier l'état." },
      { n: 2, title: "Décrire au niveau microscopique", body: "On décrit la disposition et le mouvement des particules, pas la matière elle-même." },
      { n: 3, title: "Relier les deux niveaux", body: "On explique la propriété observée par une propriété des particules : l'agitation explique l'expansion d'un gaz." },
      { n: 4, title: "Conclure", body: "On distingue clairement la description macroscopique de l'interprétation microscopique." },
    ],
    pitfalls: [
      "Décrire les molécules comme « plus grosses » dans un solide",
      "Confondre agitation et quantité de matière",
      "Oublier que les particules d'un gaz sont très éloignées",
      "Croire que les particules sont immobiles dans un solide",
    ],
    faq: [
      { q: "Pourquoi un gaz n'a-t-il pas de forme propre ?", a: "Parce que ses particules sont très éloignées et animées d'un mouvement rapide : elles occupent tout le volume disponible, contrairement aux particules d'un liquide ou d'un solide." },
      { q: "Que devient l'agitation des particules quand on refroidit ?", a: "Elle diminue. Les particules se rapprochent et se bloquent progressivement : c'est ce qui explique la condensation puis la solidification." },
      { q: "Les particules changent-elles lors d'un changement d'état ?", a: "Non. Ce sont les mêmes molécules : leur répartition et leur mouvement changent, mais leur nature reste identique. C'est précisément la définition d'une transformation physique." },
    ],
  },

  "1APIC|physique|Masse et volume": {
    intro:
      "Mesurer une masse et un volume, avec le bon instrument et la bonne précision. Ce chapitre technique est indispensable à toute la physique du collège.",
    objectives: [
      "Mesurer une masse avec une balance",
      "Mesurer un volume avec une éprouvette",
      "Lire une mesure avec le bon nombre de chiffres",
      "Calculer un volume par déplacement d'eau",
    ],
    notions: [
      { title: "Masse et volume", body: "La masse mesure la quantité de matière, en kilogrammes. Le volume mesure l'espace occupé, en mètres cubes ou en litres. Ce sont deux grandeurs indépendantes : 1 kg de plomb occupe bien moins de place que 1 kg de plumes." },
      { title: "La lecture d'une mesure", body: "On lit au bas du ménisque, à hauteur des yeux, en estimant au dixième de la plus petite graduation. Toute mesure comporte une incertitude, qu'il faut savoir annoncer." },
      { title: "Volume par déplacement", body: "Pour un solide irrégulier, on mesure le volume d'eau avant et après immersion. La différence donne le volume du solide. Cette méthode repose sur le fait qu'un solide déplace son propre volume." },
      { title: "Les unités", body: "1 L = 1 dm³ = 1000 cm³ et 1 mL = 1 cm³. Ces conversions sont quotidiennes au laboratoire et doivent être automatiques." },
    ],
    steps: [
      { n: 1, title: "Choisir l'instrument", body: "Balance pour une masse, éprouvette graduée pour un volume de liquide." },
      { n: 2, title: "Faire le zéro ou tarer", body: "Une balance doit être à zéro avant toute pesée, sinon la mesure est décalée." },
      { n: 3, title: "Lire correctement", body: "Ménisque au niveau des yeux, estimation au dixième de graduation." },
      { n: 4, title: "Écrire la mesure avec son unité", body: "Un nombre sans unité n'a aucun sens physique." },
    ],
    pitfalls: [
      "Lire l'éprouvette en plongeant le regard",
      "Oublier de tarer la balance",
      "Écrire une mesure sans unité",
      "Confondre masse et volume pour un même objet",
    ],
    faq: [
      { q: "Comment mesurer le volume d'un solide irrégulier ?", a: "Par déplacement d'eau : on relève le volume avant immersion, puis après. La différence correspond au volume du solide, à condition qu'il soit immergé en totalité et qu'il ne flotte pas." },
      { q: "Combien vaut 1 mL en cm³ ?", a: "1 mL = 1 cm³. De même, 1 L = 1 dm³ = 1000 cm³. Ces équivalences découlent de la définition du litre comme un décimètre cube." },
      { q: "Pourquoi lire au bas du ménisque ?", a: "Parce que l'eau remonte sur les bords du récipient en formant une courbe. Le bas du ménisque correspond au niveau réel de la surface libre." },
    ],
  },

  "1APIC|physique|La masse volumique": {
    intro:
      "La masse volumique relie masse et volume et permet d'identifier un matériau. C'est la première grandeur « composite » du collège et la porte d'entrée de la chimie quantitative.",
    objectives: [
      "Calculer une masse volumique",
      "Identifier un matériau à partir de sa masse volumique",
      "Utiliser ρ = m/V dans les trois sens",
      "Prévoir si un corps flotte ou coule",
    ],
    notions: [
      { title: "Définition", body: "La masse volumique ρ = m/V mesure la masse par unité de volume. Elle s'exprime en g/cm³ ou en kg/m³. C'est une propriété caractéristique du matériau, indépendante de la taille de l'objet." },
      { title: "Les trois usages de la formule", body: "Connaissant deux des trois grandeurs, on calcule la troisième : ρ = m/V, m = ρ × V, V = m/ρ. Savoir permuter la formule évite d'apprendre trois relations séparées." },
      { title: "Identifier un matériau", body: "Chaque métal a sa masse volumique : 2,7 g/cm³ pour l'aluminium, 7,8 pour le fer, 8,9 pour le cuivre. Mesurer ρ permet donc d'identifier un métal inconnu." },
      { title: "Flottaison", body: "Un corps flotte sur l'eau si sa masse volumique est inférieure à 1 g/cm³, celle de l'eau. Le bois flotte, le fer coule. C'est une application directe et parlante." },
    ],
    steps: [
      { n: 1, title: "Identifier les grandeurs", body: "Quelle masse ? quel volume ? dans quelles unités ?" },
      { n: 2, title: "Convertir si nécessaire", body: "g et cm³ vont ensemble, kg et m³ aussi. On n'utilise jamais un mélange." },
      { n: 3, title: "Appliquer la relation", body: "On choisit la forme de la formule qui isole la grandeur cherchée." },
      { n: 4, title: "Vérifier l'ordre de grandeur", body: "L'eau vaut 1 g/cm³ : tout résultat très éloigné mérite un contrôle." },
    ],
    pitfalls: [
      "Mélanger g et m³ dans un même calcul",
      "Croire que la masse volumique dépend de la taille de l'objet",
      "Inverser masse et volume dans le rapport",
      "Oublier de préciser l'unité du résultat",
    ],
    faq: [
      { q: "La masse volumique change-t-elle si l'objet est plus gros ?", a: "Non. C'est une propriété caractéristique du matériau : un petit clou et une poutre en fer ont la même masse volumique. Seul le matériau compte, pas la quantité." },
      { q: "Comment savoir si un objet flotte ?", a: "On compare sa masse volumique à celle de l'eau, 1 g/cm³. Inférieure : il flotte. Supérieure : il coule. C'est le principe d'Archimède simplifié." },
      { q: "Pourquoi parle-t-on de propriété caractéristique ?", a: "Parce qu'elle permet d'identifier le matériau. Deux échantillons du même métal, de tailles différentes, auront exactement la même masse volumique." },
    ],
  },

  "1APIC|physique|La pression atmosphérique": {
    intro:
      "Une force invisible qui s'exerce sur tout. Le chapitre explique la pression atmosphérique, sa mesure et ses effets, avec des applications concrètes.",
    objectives: [
      "Définir la pression atmosphérique",
      "Mesurer une pression avec un baromètre",
      "Expliquer des phénomènes courants",
      "Comprendre l'effet de l'altitude",
    ],
    notions: [
      { title: "Définition", body: "La pression atmosphérique est la force exercée par l'air sur une surface, par unité de surface. Elle se mesure en pascals (Pa) ou en hectopascals (hPa). Au niveau de la mer, elle vaut environ 1013 hPa." },
      { title: "Effet de l'altitude", body: "La pression diminue quand l'altitude augmente, car il y a moins d'air au-dessus. C'est pourquoi les alpinistes ont besoin de bouteilles d'oxygène en haute montagne." },
      { title: "Mesure", body: "Le baromètre mesure la pression atmosphérique. En météorologie, une pression élevée annonce souvent du beau temps, une pression basse du mauvais temps." },
      { title: "Phénomènes expliqués", body: "Aspirer avec une paille, coller une ventouse, faire monter l'eau dans une seringue bouchée : tous ces phénomènes s'expliquent par la pression atmosphérique qui pousse." },
    ],
    steps: [
      { n: 1, title: "Identifier la surface", body: "La pression s'exerce toujours sur une surface : sans surface, pas de pression." },
      { n: 2, title: "Mesurer avec l'instrument adapté", body: "Baromètre pour la pression atmosphérique, manomètre pour un gaz enfermé." },
      { n: 3, title: "Comparer à la référence", body: "On compare à 1013 hPa pour situer la mesure." },
      { n: 4, title: "Interpréter", body: "On relie la mesure à un phénomène concret, en distinguant cause et effet." },
    ],
    pitfalls: [
      "Confondre pression et force",
      "Croire que l'air n'exerce aucune pression",
      "Oublier l'unité hPa",
      "Confondre pression atmosphérique et pression d'un gaz enfermé",
    ],
    faq: [
      { q: "Pourquoi peut-on boire avec une paille ?", a: "Ce n'est pas l'aspiration qui fait monter le liquide, mais la pression atmosphérique qui pousse le liquide vers le haut quand on fait baisser la pression dans la paille." },
      { q: "La pression atmosphérique est-elle la même partout ?", a: "Non. Elle diminue avec l'altitude et varie avec la météo. Elle est maximale au niveau de la mer et nulle dans l'espace." },
      { q: "Quelle est la valeur normale de la pression atmosphérique ?", a: "Environ 1013 hPa au niveau de la mer, soit 101 300 Pa. C'est la pression atmosphérique standard, utilisée comme référence." },
    ],
  },

  "1APIC|physique|La chaleur et les changements d’état": {
    intro:
      "Le chapitre distingue température et chaleur, deux notions souvent confondues, et explique pourquoi la température reste stable pendant un changement d'état.",
    objectives: [
      "Distinguer chaleur et température",
      "Interpréter un palier de changement d'état",
      "Lire un graphique température-temps",
      "Comprendre le rôle de l'énergie",
    ],
    notions: [
      { title: "Température et chaleur", body: "La température mesure l'agitation des particules ; la chaleur est l'énergie transférée d'un corps chaud vers un corps froid. Deux corps peuvent avoir la même température et recevoir des quantités de chaleur différentes." },
      { title: "Le palier de changement d'état", body: "Pendant une fusion ou une ébullition, la température reste constante. L'énergie reçue sert à rompre les liaisons entre molécules, et non à élever la température." },
      { title: "Le graphique température-temps", body: "Il montre une montée, puis un palier, puis une nouvelle montée. Le palier identifie le changement d'état, et sa durée dépend de la quantité de matière." },
      { title: "Transformation physique", body: "Un changement d'état ne modifie pas la nature de la substance : c'est une transformation physique, réversible dans les deux sens." },
    ],
    steps: [
      { n: 1, title: "Chauffer progressivement", body: "On chauffe lentement pour que la lecture du thermomètre suive l'évolution réelle." },
      { n: 2, title: "Noter les couples temps-température", body: "Un relevé régulier permet de tracer un graphique exploitable." },
      { n: 3, title: "Tracer le graphique", body: "Temps en abscisse, température en ordonnée, points reliés par une courbe. Le palier apparaît immédiatement." },
      { n: 4, title: "Interpréter le palier", body: "Un palier signale un changement d'état : nommer lequel et justifier." },
    ],
    pitfalls: [
      "Confondre chaleur et température",
      "Croire que la température continue de monter pendant l'ébullition",
      "Confondre fusion et solidification",
      "Oublier de préciser la pression lors de l'ébullition",
    ],
    faq: [
      { q: "Pourquoi l'eau bout-elle à 100 °C ?", a: "À pression atmosphérique normale, l'ébullition de l'eau pure se produit à 100 °C. Cette température dépend de la pression : en altitude, l'eau bout à une température plus basse." },
      { q: "Quelle différence entre chaleur et température ?", a: "La température est une mesure de l'agitation des particules. La chaleur est l'énergie qui passe d'un corps à un autre. On peut chauffer longtemps de l'eau sans que sa température change, pendant l'ébullition." },
      { q: "Combien d'énergie faut-il pour faire fondre de la glace ?", a: "Une quantité d'énergie qui dépend de la masse de glace, et non de la température. Pendant toute la fusion, le mélange reste à 0 °C : l'énergie sert à faire fondre, pas à chauffer." },
    ],
  },

  "1APIC|physique|Les mélanges et la dissolution": {
    intro:
      "Distinguer mélange homogène et hétérogène, puis comprendre la dissolution et la concentration. Le chapitre introduit aussi la séparation des mélanges.",
    objectives: [
      "Distinguer mélange homogène et hétérogène",
      "Expliquer la dissolution au niveau particulaire",
      "Calculer une concentration massique",
      "Choisir une technique de séparation",
    ],
    notions: [
      { title: "Homogène ou hétérogène", body: "Un mélange homogène ne présente qu'une seule phase visible : l'eau salée. Un mélange hétérogène en présente plusieurs : l'eau et l'huile. On distingue à l'œil, sans instrument." },
      { title: "Dissolution", body: "Dissoudre un solide dans un liquide disperse ses particules parmi celles du solvant. La solution obtenue est homogène. Le solide n'a pas disparu : la masse totale est conservée." },
      { title: "Concentration massique", body: "t = m/V, avec m en grammes et V en litres. Une solution à 25 g/L contient 25 g de soluté par litre de solution. L'unité g/L est plus parlante que g/cm³ pour les solutions." },
      { title: "Séparation des mélanges", body: "Filtration pour un solide insoluble, décantation pour des liquides non miscibles, distillation pour un soluté dissous. Chaque technique exploite une différence de propriété." },
    ],
    steps: [
      { n: 1, title: "Observer le mélange", body: "Une seule phase ou plusieurs ? On secoue, on laisse reposer, on regarde à nouveau." },
      { n: 2, title: "Identifier soluté et solvant", body: "Le solvant est le liquide majoritaire, le soluté la substance dissoute." },
      { n: 3, title: "Pour une concentration : mesurer", body: "Masse de soluté et volume de solution, en g et en litres." },
      { n: 4, title: "Appliquer la formule", body: "t = m/V, en vérifiant les conversions avant le calcul." },
    ],
    pitfalls: [
      "Croire que le sel « disparaît » quand il est dissous",
      "Confondre g/L et g/dL",
      "Utiliser le volume de solvant au lieu du volume de solution",
      "Choisir une filtration pour un soluté dissous",
    ],
    faq: [
      { q: "Comment distinguer un mélange homogène d'un hétérogène ?", a: "En observant : un mélange homogène présente un seul aspect uniforme, un mélange hétérogène laisse voir des phases distinctes. L'observation visuelle suffit dans la plupart des cas." },
      { q: "Le sel disparaît-il quand on le dissout ?", a: "Non. Il n'est plus visible, mais il est toujours présent : en évaporant l'eau, on le récupère intact. La dissolution disperse les particules, elle ne détruit pas le soluté." },
      { q: "Comment séparer le sel de l'eau ?", a: "Par évaporation ou distillation. La filtration ne fonctionne pas, car le sel est dissous : il passe à travers le filtre avec l'eau." },
    ],
  },

  "1APIC|physique|Le circuit électrique": {
    intro:
      "Premier contact avec l'électricité : un générateur, un récepteur, des fils et un interrupteur. Le chapitre insiste sur les montages et sur la sécurité.",
    objectives: [
      "Réaliser un circuit série",
      "Distinguer circuit ouvert et fermé",
      "Reconnaître les symboles normalisés",
      "Respecter les règles de sécurité électrique",
    ],
    notions: [
      { title: "Le circuit fermé", body: "Un circuit fonctionne seulement s'il forme une boucle fermée continue. Un interrupteur ouvert interrompt la boucle : plus aucun courant ne circule, la lampe s'éteint." },
      { title: "Générateur et récepteur", body: "Le générateur (pile) fournit l'énergie, le récepteur (lampe, moteur) la consomme. L'interrupteur contrôle le passage du courant." },
      { title: "Les symboles", body: "Chaque composant a son symbole normalisé dans un schéma. Le schéma est un langage universel : il doit être lisible par n'importe quel technicien." },
      { title: "Sécurité", body: "On ne touche jamais un circuit sous tension, on ne relie pas directement les bornes d'une pile (court-circuit), et on coupe l'alimentation avant toute manipulation." },
    ],
    steps: [
      { n: 1, title: "Identifier les composants", body: "Générateur, récepteur, interrupteur, fils : on les nomme avant de monter." },
      { n: 2, title: "Réaliser le montage", body: "On commence par le générateur, puis on relie les composants en boucle." },
      { n: 3, title: "Tester", body: "On ferme l'interrupteur : la lampe doit s'allumer. Sinon, on cherche la rupture de la boucle." },
      { n: 4, title: "Schématiser", body: "On traduit le montage en schéma avec les symboles normalisés." },
    ],
    pitfalls: [
      "Croire qu'un circuit ouvert laisse passer le courant",
      "Confondre schéma et dessin réaliste",
      "Réaliser un court-circuit en reliant directement les bornes",
      "Oublier l'interrupteur dans le schéma",
    ],
    faq: [
      { q: "Pourquoi la lampe ne s'allume-t-elle pas avec un interrupteur ouvert ?", a: "Parce que le circuit n'est plus fermé : le courant ne peut pas circuler. Un circuit doit former une boucle continue de matériau conducteur." },
      { q: "Que se passe-t-il en cas de court-circuit ?", a: "Le courant emprunte un chemin de très faible résistance, devient très intense, et la pile s'échauffe. C'est dangereux : la pile peut fuir ou exploser." },
      { q: "Quelle différence entre un schéma et un dessin ?", a: "Un dessin représente les objets tels qu'ils paraissent ; un schéma utilise des symboles normalisés. Le schéma est un langage universel, le dessin reste une illustration." },
    ],
  },

  "1APIC|physique|Loi des nœuds et tensions": {
    intro:
      "Les premières lois quantitatives de l'électricité. Le chapitre distingue série et dérivation et donne les relations entre intensités et tensions.",
    objectives: [
      "Distinguer montage série et dérivation",
      "Appliquer la loi des nœuds",
      "Appliquer la loi des tensions",
      "Mesurer intensité et tension",
    ],
    notions: [
      { title: "Montage en série", body: "Les composants forment une seule boucle. L'intensité est la même partout, et la tension du générateur se partage entre les récepteurs : U = U₁ + U₂." },
      { title: "Montage en dérivation", body: "Les branches sont parallèles. La tension est la même aux bornes de chaque branche, mais l'intensité se répartit : I = I₁ + I₂. C'est le montage utilisé dans une maison." },
      { title: "Loi des nœuds", body: "La somme des intensités des courants qui arrivent à un nœud est égale à la somme des intensités des courants qui en repartent. C'est la conservation du courant." },
      { title: "Mesure", body: "L'ampèremètre se branche en série, le voltmètre en dérivation. Un ampèremètre branché en dérivation provoque un court-circuit." },
    ],
    steps: [
      { n: 1, title: "Identifier le type de montage", body: "Une boucle ou plusieurs branches ? Tout en découle." },
      { n: 2, title: "Choisir la loi adaptée", body: "Loi des nœuds pour les intensités, loi des tensions pour les tensions." },
      { n: 3, title: "Vérifier le branchement des appareils", body: "Ampèremètre en série, voltmètre en dérivation." },
      { n: 4, title: "Calculer et contrôler", body: "Une intensité négative ou une tension supérieure à celle du générateur signale une erreur." },
    ],
    pitfalls: [
      "Brancher un ampèremètre en dérivation",
      "Appliquer la loi des nœuds dans un montage en série",
      "Confondre les lois des tensions et des intensités",
      "Oublier que la tension d'une branche dépend du montage",
    ],
    faq: [
      { q: "Pourquoi branche-t-on une maison en dérivation ?", a: "Pour que chaque appareil reçoive la même tension et puisse fonctionner indépendamment. En série, éteindre un appareil couperait tout le circuit." },
      { q: "Que mesure un ampèremètre et comment le branche-t-on ?", a: "Il mesure l'intensité du courant et se branche en série, car le courant doit le traverser. Branché en dérivation, il court-circuite le circuit." },
      { q: "La tension s'additionne-t-elle en dérivation ?", a: "Non. En dérivation, la tension est la même aux bornes de chaque branche. C'est l'intensité qui s'additionne selon la loi des nœuds." },
    ],
  },

  "1APIC|physique|La résistance et la sécurité": {
    intro:
      "La résistance freine le courant et échauffe les conducteurs. Le chapitre relie cette grandeur aux risques électriques et aux dispositifs de protection.",
    objectives: [
      "Définir la résistance et la mesurer",
      "Utiliser la loi d'Ohm de façon qualitative",
      "Comprendre l'effet Joule",
      "Identifier les dispositifs de protection",
    ],
    notions: [
      { title: "La résistance", body: "La résistance mesure l'opposition au passage du courant. Elle s'exprime en ohms (Ω) et se mesure avec un ohmmètre, hors tension. Plus la résistance est grande, plus le courant est faible." },
      { title: "Branchement de l'ohmmètre", body: "L'ohmmètre se branche en dérivation aux bornes du composant, impérativement hors tension. Mesurer une résistance sous tension fausse le résultat et peut endommager l'appareil." },
      { title: "L'effet Joule", body: "Le courant qui traverse une résistance la fait chauffer : c'est l'effet Joule. C'est ce qui fait fonctionner un radiateur, mais aussi ce qui peut enflammer une installation mal dimensionnée." },
      { title: "Les protections", body: "Fusible et disjoncteur coupent le circuit en cas de surintensité. Le disjoncteur est réarmable, le fusible doit être remplacé. Les deux protègent contre l'échauffement des fils." },
    ],
    steps: [
      { n: 1, title: "Mettre hors tension", body: "Toute mesure de résistance se fait circuit ouvert et alimentation coupée." },
      { n: 2, title: "Brancher l'ohmmètre", body: "En dérivation aux bornes du composant, dans le bon calibre." },
      { n: 3, title: "Lire et noter", body: "On note la valeur avec son unité, en tenant compte du calibre sélectionné." },
      { n: 4, title: "Relier à la sécurité", body: "Une résistance trop faible dans un circuit provoque une surintensité, d'où l'utilité des protections." },
    ],
    pitfalls: [
      "Mesurer une résistance sous tension",
      "Confondre résistance et tension",
      "Oublier l'unité ohm",
      "Croire qu'un fusible réarmable est identique à un disjoncteur",
    ],
    faq: [
      { q: "Peut-on mesurer une résistance dans un circuit alimenté ?", a: "Non. L'ohmmètre envoie lui-même un faible courant pour mesurer ; la présence d'une tension fausse la mesure et peut endommager l'appareil. On mesure toujours hors tension." },
      { q: "Quelle différence entre un fusible et un disjoncteur ?", a: "Le fusible contient un filament qui fond en cas de surintensité et doit être remplacé. Le disjoncteur s'ouvre mécaniquement et se réarme d'une simple pression." },
      { q: "Pourquoi les fils électriques chauffent-ils ?", a: "Par effet Joule : le passage du courant dans un conducteur de résistance non nulle dissipe de l'énergie sous forme de chaleur. Plus l'intensité est élevée, plus l'échauffement est important." },
    ],
  },
});

module.exports = { CONTENT };
