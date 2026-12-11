"use strict";
/**
 * Contenu des pages d'atterrissage par niveau et par matière × niveau.
 *
 * Ces pages répondent aux requêtes réelles des élèves et des parents
 * marocains : « cours maths 3APIC », « exercices corrigés 2APIC »,
 * « programme 1APIC Maroc ». Le texte est propre à chaque niveau, jamais
 * dupliqué d'une page à l'autre : c'est la condition pour ne pas créer de
 * contenu identique, que Google traite comme du duplicate.
 */

const LEVELS = {
  "1APIC": {
    intro:
      "La 1ʳᵉ année du collège (1APIC) est une année de transition : on consolide le calcul et on installe des automatismes qui serviront jusqu'au baccalauréat. Les élèves arrivent du primaire avec des réflexes de calcul mental ; l'année sert à les rendre fiables et à introduire le raisonnement.",
    focus:
      "Priorité de l'année : le calcul sans calculatrice et la rigueur de rédaction. Un élève de 1APIC qui maîtrise les priorités opératoires, les fractions et les nombres relatifs aborde sereinement la 2ᵉ année. À l'inverse, les lacunes de calcul se paient ensuite pendant tout le collège.",
    advice: [
      "Travailler les fractions et les relatifs par petites séries quotidiennes plutôt que par longues séances.",
      "Exiger une rédaction complète dès la première année : la méthode se prend tôt ou ne se prend pas.",
      "Faire refaire les exercices déjà corrigés une semaine plus tard, sans regarder la correction.",
    ],
    advicePhysique: [
      "Faire le croquis du montage avant de le réaliser : l'erreur de branchement vient presque toujours d'un schéma flou.",
      "Écrire chaque mesure avec son unité, sans exception : c'est le premier point perdu en devoir.",
      "Refaire l'expérience à la maison avec du matériel simple quand c'est possible, plutôt que d'apprendre le résultat.",
    ],
    exam: "En 1APIC, l'évaluation prend la forme de devoirs surveillés de deux heures. Le programme ne comporte pas d'examen régional.",
    mathsPitch:
      "Dix chapitres couvrent le programme officiel, du calcul numérique à la géométrie de base. L'objectif n'est pas d'accumuler des formules, mais de construire des automatismes fiables : priorités opératoires, fractions, relatifs, proportionnalité.",
    physiquePitch:
      "La physique-chimie de 1APIC part de l'observation : l'eau, les états de la matière, les mélanges, puis l'électricité. Les élèves y apprennent à mesurer, à décrire et à distinguer une observation d'une interprétation.",
  },
  "2APIC": {
    intro:
      "La 2ᵉ année du collège (2APIC) marque un saut de difficulté net. Le calcul littéral remplace le calcul numérique, le théorème de Pythagore devient un outil quotidien, et les premières démonstrations structurées apparaissent. C'est l'année où se décide souvent la trajectoire du collégien.",
    focus:
      "Priorité de l'année : apprendre à démontrer. Les élèves savent encore calculer mais ne savent pas rédiger un raisonnement : « on sait que…, or…, donc… ». C'est cette rigueur qui fait la différence en 3APIC et à l'examen régional.",
    advice: [
      "Rédiger chaque démonstration en trois temps : données, propriété, conclusion.",
      "Ne jamais apprendre une formule de géométrie sans savoir dans quelle configuration elle s'applique.",
      "Refaire un chapitre complet plutôt que d'en survoler trois la veille d'un devoir.",
    ],
    advicePhysique: [
      "Équilibrer une équation chimique en comptant les atomes dans un tableau, jamais de tête.",
      "Toujours préciser le sens du courant et la borne du voltmètre sur un schéma.",
      "Relier chaque notion à une observation de la vie quotidienne : c'est ainsi que la physique se retient.",
    ],
    exam: "En 2APIC, les devoirs surveillés de deux heures se multiplient et portent souvent sur deux chapitres à la fois.",
    mathsPitch:
      "Le programme de mathématiques de 2APIC introduit le calcul littéral, les identités remarquables, Pythagore, Thalès, les vecteurs et la trigonométrie naissante. Chaque chapitre prépare directement un chapitre de 3APIC.",
    physiquePitch:
      "La physique-chimie de 2APIC quitte la description pour la modélisation : atomes et molécules, réactions chimiques, lumière et lentilles, montages électriques domestiques. Les élèves y manipulent pour la première fois des équations de réaction.",
  },
  "3APIC": {
    intro:
      "La 3ᵉ année du collège (3APIC) est l'année de l'examen régional. Le programme est dense et s'appuie sur tout ce qui précède : les élèves qui arrivent avec des bases fragiles le ressentent dès le premier devoir. C'est aussi l'année où l'on décide de son orientation au lycée.",
    focus:
      "Priorité de l'année : la préparation à l'examen. Les deux tiers des points se perdent sur la rédaction et les erreurs de calcul, pas sur la difficulté mathématique. Un travail régulier par chapitre vaut mieux qu'un bachotage de fin d'année.",
    advice: [
      "Travailler les annales de l'examen régional dès le deuxième trimestre, pas en juin.",
      "Chronométrer les exercices : la gestion du temps est une compétence à entraîner.",
      "Tenir un carnet des erreurs personnelles et le relire avant chaque devoir.",
    ],
    advicePhysique: [
      "Écrire la formule, puis remplacer par les valeurs avec leurs unités, avant tout calcul.",
      "Vérifier l'homogénéité du résultat : une vitesse en m/s, une énergie en joules.",
      "Réviser les montages et les protocoles de sécurité, évalués à l'examen régional.",
    ],
    exam: "Le 3APIC se conclut par l'examen régional, qui porte sur l'ensemble du programme de mathématiques et de physique-chimie du collège.",
    mathsPitch:
      "Le programme de mathématiques de 3APIC est le plus dense du collège : racines carrées, identités remarquables, équations et inéquations, systèmes, fonctions, trigonométrie, vecteurs et probabilités. Il prépare directement l'entrée au lycée.",
    physiquePitch:
      "La physique-chimie de 3APIC couvre l'électricité (loi d'Ohm, puissance, sécurité), la mécanique (mouvement, forces, énergie) et la chimie des solutions. C'est le programme évalué à l'examen régional.",
  },
};

module.exports = { LEVELS };
