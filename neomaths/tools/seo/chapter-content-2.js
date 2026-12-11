"use strict";
/**
 * Contenu éditorial — deuxième partie : 2APIC et 3APIC en physique-chimie,
 * et les chapitres de physique 2APIC.
 *
 * Même exigence que pour la première partie : chaque texte parle du chapitre
 * concerné, jamais d'un chapitre générique. La structure est plus resserrée
 * (3 notions, 3 pièges, 2 questions) pour rester lisible et vérifiable.
 */

const CONTENT2 = {
  /* ═══════════════════════════════════ 2APIC · PHYSIQUE-CHIMIE ════════════ */
  "2APIC|physique|L’air qui nous entoure": {
    intro:
      "L'air n'est pas un corps pur : c'est un mélange de gaz dont la composition est désormais connue avec précision. Le chapitre apprend à le caractériser et à distinguer mélange et corps pur.",
    objectives: [
      "Connaître la composition de l'air",
      "Distinguer mélange et corps pur",
      "Mettre en évidence le dioxygène et le dioxyde de carbone",
    ],
    notions: [
      { title: "Composition de l'air", body: "L'air sec contient environ 78 % de diazote, 21 % de dioxygène et 1 % d'autres gaz (argon, dioxyde de carbone, vapeur d'eau). Ces proportions sont exprimées en volume." },
      { title: "Mélange, pas corps pur", body: "Un corps pur ne contient qu'une seule espèce chimique. L'air en contient plusieurs : c'est un mélange homogène, même s'il paraît uniforme à l'œil nu." },
      { title: "Tests caractéristiques", body: "Le dioxygène ravive une flamme ; le dioxyde de carbone trouble l'eau de chaux. Ces deux tests suffisent à identifier les gaz du programme." },
    ],
    steps: [
      { n: 1, title: "Observer sans conclure", body: "L'air est invisible et homogène : l'observation seule ne permet pas de savoir s'il est pur." },
      { n: 2, title: "Réaliser les tests", body: "On utilise l'eau de chaux et la flamme pour identifier les gaz présents." },
      { n: 3, title: "Interpréter", body: "Deux gaz identifiés dans un même volume prouvent qu'il s'agit d'un mélange." },
    ],
    pitfalls: [
      "Affirmer que l'air est un corps pur parce qu'il est homogène",
      "Confondre dioxyde de carbone et monoxyde de carbone",
      "Oublier que les pourcentages sont volumiques",
    ],
    faq: [
      { q: "L'air est-il un corps pur ?", a: "Non, c'est un mélange homogène d'au moins deux gaz, principalement le diazote et le dioxygène. Son aspect uniforme ne prouve pas sa pureté." },
      { q: "Quel gaz ravive une flamme ?", a: "Le dioxygène. Une bûchette incandescente s'enflamme à nouveau dans un gaz riche en dioxygène, ce qui permet de l'identifier." },
    ],
  },

  "2APIC|physique|Atomes, molécules et ions": {
    intro:
      "Le chapitre introduit la description microscopique de la matière : atomes, molécules et ions. C'est la base de toute la chimie des années suivantes.",
    objectives: [
      "Lire une formule chimique",
      "Distinguer atome, molécule et ion",
      "Compter les atomes dans une molécule",
    ],
    notions: [
      { title: "Atome et molécule", body: "Un atome est la plus petite particule d'un élément. Une molécule est un assemblage d'atomes liés entre eux : H₂O contient deux atomes d'hydrogène et un atome d'oxygène." },
      { title: "Les ions", body: "Un ion est un atome ou un groupe d'atomes qui a perdu ou gagné des électrons. Na⁺ a perdu un électron, Cl⁻ en a gagné un : ils sont chargés, contrairement aux atomes." },
      { title: "Lire une formule", body: "L'indice en bas à droite indique le nombre d'atomes de l'élément qui le précède. Il ne s'applique qu'à cet élément : dans C₆H₁₂O₆, il y a 6 C, 12 H et 6 O." },
    ],
    steps: [
      { n: 1, title: "Repérer les symboles", body: "Chaque symbole correspond à un élément chimique, avec une majuscule obligatoire." },
      { n: 2, title: "Lire les indices", body: "L'indice multiplie uniquement l'atome qui le précède." },
      { n: 3, title: "Compter", body: "On additionne les atomes de tous les éléments présents pour obtenir le total." },
    ],
    pitfalls: [
      "Appliquer un indice à toute la molécule au lieu de l'atome qui le précède",
      "Confondre atome et ion",
      "Oublier les majuscules des symboles chimiques",
    ],
    faq: [
      { q: "Quelle différence entre un atome et un ion ?", a: "Un atome est électriquement neutre ; un ion est un atome qui a perdu ou gagné des électrons, donc chargé. La différence est un ou plusieurs électrons." },
      { q: "Combien d'atomes dans une molécule de glucose C₆H₁₂O₆ ?", a: "24 : 6 atomes de carbone, 12 d'hydrogène et 6 d'oxygène. L'indice indique le nombre d'atomes de l'élément qui le précède." },
    ],
  },

  "2APIC|physique|Les combustions": {
    intro:
      "Une combustion est une transformation chimique qui produit de l'énergie. Le chapitre distingue combustion complète et incomplète, et introduit le danger du monoxyde de carbone.",
    objectives: [
      "Décrire les produits d'une combustion",
      "Distinguer combustion complète et incomplète",
      "Identifier les risques du monoxyde de carbone",
    ],
    notions: [
      { title: "Le triangle du feu", body: "Trois éléments sont nécessaires : un combustible, un comburant (le dioxygène) et une source de chaleur. Retirer l'un des trois éteint le feu, ce qui est le principe de tout extincteur." },
      { title: "Combustion complète", body: "Avec suffisamment de dioxygène, la combustion du méthane produit du dioxyde de carbone et de l'eau. La flamme est bleue, sans suie." },
      { title: "Combustion incomplète", body: "Manque de dioxygène : il se forme du monoxyde de carbone et du carbone (suie). Le monoxyde de carbone est inodore et mortel, ce qui rend le défaut d'aération particulièrement dangereux." },
    ],
    steps: [
      { n: 1, title: "Identifier le combustible", body: "Bois, gaz naturel, essence : ce qui brûle." },
      { n: 2, title: "Vérifier l'apport de dioxygène", body: "Une flamme jaune et de la suie signent une combustion incomplète." },
      { n: 3, title: "Écrire les produits", body: "Complète : dioxyde de carbone et eau. Incomplète : monoxyde de carbone et carbone." },
    ],
    pitfalls: [
      "Confondre dioxyde et monoxyde de carbone",
      "Croire qu'une flamme jaune est plus chaude qu'une flamme bleue",
      "Oublier que le dioxygène est le comburant, pas le combustible",
    ],
    faq: [
      { q: "Pourquoi une combustion incomplète est-elle dangereuse ?", a: "Parce qu'elle produit du monoxyde de carbone, un gaz inodore et toxique qui se fixe sur l'hémoglobine et empêche le transport de l'oxygène dans le sang." },
      { q: "Que produit la combustion complète du méthane ?", a: "Uniquement du dioxyde de carbone et de la vapeur d'eau, si le dioxygène est en quantité suffisante. La flamme est alors bleue et il ne se forme pas de suie." },
    ],
  },

  "2APIC|physique|La réaction chimique": {
    intro:
      "Écrire et équilibrer une équation de réaction : le chapitre passe de la description à la formalisation. La conservation des atomes y joue le rôle central.",
    objectives: [
      "Écrire une équation de réaction",
      "Équilibrer les nombres stœchiométriques",
      "Appliquer la conservation des atomes",
    ],
    notions: [
      { title: "Réactifs et produits", body: "Les réactifs sont consommés, les produits sont formés. On écrit réactifs → produits, avec une flèche qui indique le sens de la transformation." },
      { title: "Conservation des atomes", body: "Aucun atome ne disparaît ni n'apparaît : le nombre de chaque élément doit être identique de part et d'autre. C'est ce qui permet d'équilibrer l'équation." },
      { title: "Équilibrer", body: "On ajuste les coefficients devant les formules, jamais les indices à l'intérieur des formules. CH₄ + 2 O₂ → CO₂ + 2 H₂O : les coefficients 2 sont les nombres stœchiométriques." },
    ],
    steps: [
      { n: 1, title: "Écrire les formules correctes", body: "On part des corps réellement présents, avec leurs formules exactes." },
      { n: 2, title: "Compter chaque élément", body: "Un tableau de comptage évite les erreurs d'inattention." },
      { n: 3, title: "Ajuster les coefficients", body: "On modifie uniquement les nombres devant les formules, jusqu'à équilibre." },
    ],
    pitfalls: [
      "Modifier les indices au lieu des coefficients",
      "Oublier de recompter après ajustement",
      "Écrire un signe = au lieu de la flèche →",
    ],
    faq: [
      { q: "Pourquoi ne peut-on pas modifier les formules chimiques pour équilibrer ?", a: "Parce qu'une formule décrit une substance réelle. Changer H₂O en H₂O₂ ne décrit plus la même molécule. Seuls les coefficients indiquent les proportions." },
      { q: "Que représente le coefficient devant une formule ?", a: "Le nombre de molécules (ou de moles) qui participent à la réaction. Dans 2 H₂O, il y a deux molécules d'eau, soit 4 atomes d'hydrogène et 2 d'oxygène." },
    ],
  },

  "2APIC|physique|La lumière : sources et récepteurs": {
    intro:
      "Le chapitre distingue les sources lumineuses et les objets éclairés, et introduit la propagation rectiligne de la lumière.",
    objectives: [
      "Distinguer source primaire et objet éclairé",
      "Expliquer la propagation rectiligne",
      "Interpréter une ombre",
    ],
    notions: [
      { title: "Sources et récepteurs", body: "Une source primaire produit sa propre lumière (Soleil, lampe allumée). Un objet éclairé diffuse la lumière qu'il reçoit (Lune, mur). L'œil est un récepteur." },
      { title: "Propagation rectiligne", body: "Dans un milieu homogène transparent, la lumière se propage en ligne droite. C'est ce qui explique les ombres et les éclipses." },
      { title: "Ombres", body: "Une ombre propre se forme sur l'objet non éclairé, une ombre portée sur l'écran derrière lui. Leur forme dépend de la position de la source." },
    ],
    steps: [
      { n: 1, title: "Identifier la source", body: "Produit-elle sa propre lumière ou la diffuse-t-elle ?" },
      { n: 2, title: "Tracer les rayons", body: "On représente la lumière par des droites avec une flèche de sens." },
      { n: 3, title: "Conclure sur l'ombre", body: "La zone non atteinte par les rayons est l'ombre portée." },
    ],
    pitfalls: [
      "Appeler la Lune une source primaire",
      "Tracer des rayons courbes",
      "Confondre ombre propre et ombre portée",
    ],
    faq: [
      { q: "La Lune est-elle une source de lumière ?", a: "Non, c'est un objet éclairé : elle diffuse la lumière du Soleil. Une source primaire produit elle-même la lumière qu'elle émet." },
      { q: "Pourquoi la lumière se propage-t-elle en ligne droite ?", a: "Dans un milieu homogène et transparent, l'indice est constant et le trajet le plus court est la ligne droite. Ce n'est plus vrai dans un milieu hétérogène ou lors d'un changement de milieu." },
    ],
  },

  "2APIC|physique|Dispersion et couleurs": {
    intro:
      "La lumière blanche contient toutes les couleurs. Le chapitre explique comment un prisme ou une goutte d'eau les sépare.",
    objectives: [
      "Décomposer la lumière blanche",
      "Reconnaître les couleurs du spectre",
      "Expliquer l'arc-en-ciel",
    ],
    notions: [
      { title: "Le spectre", body: "La lumière blanche décomposée donne un spectre continu du violet au rouge. Chaque couleur correspond à une radiation de longueur d'onde différente." },
      { title: "La dispersion", body: "Le prisme dévie chaque couleur différemment : le violet est le plus dévié, le rouge le moins. C'est cette inégalité qui étale la lumière en spectre." },
      { title: "L'arc-en-ciel", body: "Les gouttes d'eau jouent le rôle de prismes : la lumière du Soleil est réfractée et décomposée, puis réfléchie vers l'observateur." },
    ],
    steps: [
      { n: 1, title: "Envoyer un faisceau fin", body: "Un faisceau étroit rend le spectre lisible." },
      { n: 2, title: "Observer l'étalement", body: "On repère l'ordre des couleurs et leur position." },
      { n: 3, title: "Interpréter", body: "Cet étalement prouve que la lumière blanche est un mélange de radiations." },
    ],
    pitfalls: [
      "Croire que le prisme colore la lumière",
      "Inverser l'ordre du spectre",
      "Confondre diffusion et dispersion",
    ],
    faq: [
      { q: "Le prisme ajoute-t-il des couleurs à la lumière blanche ?", a: "Non. Il ne fait que séparer des radiations déjà présentes. La lumière blanche est elle-même un mélange de toutes les couleurs du spectre." },
      { q: "Quelle couleur est la plus déviée par un prisme ?", a: "Le violet, qui subit la plus forte réfraction. Le rouge est la couleur la moins déviée, ce qui explique l'ordre du spectre." },
    ],
  },

  "2APIC|physique|Les lentilles minces": {
    intro:
      "Les lentilles convergente et divergente, la distance focale et la formation des images : le chapitre donne les bases de l'optique instrumentale.",
    objectives: [
      "Distinguer lentille convergente et divergente",
      "Déterminer la distance focale",
      "Construire une image",
    ],
    notions: [
      { title: "Convergente ou divergente", body: "Une lentille convergente est plus épaisse au centre : elle fait converger les rayons parallèles vers le foyer. Une lentille divergente est plus épaisse sur les bords." },
      { title: "La distance focale", body: "La distance focale f est la distance entre le centre optique et le foyer. Plus f est petite, plus la lentille est convergente. Sa vergence s'exprime en dioptries." },
      { title: "Formation de l'image", body: "Trois rayons particuliers suffisent à construire l'image d'un objet : le rayon parallèle à l'axe passe par le foyer, le rayon passant par le centre n'est pas dévié, et le rayon passant par le foyer ressort parallèle." },
    ],
    steps: [
      { n: 1, title: "Identifier la lentille", body: "Épaisseur au centre ou sur les bords : cela détermine le type." },
      { n: 2, title: "Tracer les rayons", body: "Deux rayons particuliers suffisent pour trouver l'image." },
      { n: 3, title: "Conclure", body: "On précise la nature de l'image : réelle ou virtuelle, droite ou renversée, agrandie ou réduite." },
    ],
    pitfalls: [
      "Confondre distance focale et distance objet-lentille",
      "Inverser convergente et divergente",
      "Oublier qu'une image réelle se forme sur un écran",
    ],
    faq: [
      { q: "Comment reconnaître une lentille convergente ?", a: "Elle est plus épaisse au centre qu'aux bords, et elle fait converger un faisceau de rayons parallèles vers un point : le foyer." },
      { q: "Quand une image est-elle réelle ?", a: "Quand elle peut être recueillie sur un écran, ce qui n'est possible que si elle se forme effectivement derrière la lentille. Une image virtuelle ne peut pas être captée sur un écran." },
    ],
  },

  "2APIC|physique|Tension et courant alternatifs": {
    intro:
      "Le secteur ne fournit pas un courant continu mais alternatif. Le chapitre explique cette différence et ses conséquences pratiques.",
    objectives: [
      "Distinguer courant continu et alternatif",
      "Connaître les valeurs du secteur",
      "Lire un oscillogramme",
    ],
    notions: [
      { title: "Continu et alternatif", body: "Un courant continu garde toujours le même sens ; un courant alternatif change de sens périodiquement. Une pile fournit du continu, le secteur de l'alternatif." },
      { title: "Fréquence et période", body: "Le secteur marocain a une fréquence de 50 Hz, soit une période de 20 ms. Cela signifie que le courant change de sens 100 fois par seconde." },
      { title: "Valeur efficace", body: "La tension du secteur est de 220 V en valeur efficace : c'est la valeur qui produit le même effet thermique qu'une tension continue de 220 V. La valeur maximale est plus élevée." },
    ],
    steps: [
      { n: 1, title: "Lire l'oscillogramme", body: "On repère la période horizontale et l'amplitude verticale." },
      { n: 2, title: "Déterminer la fréquence", body: "f = 1/T, avec T exprimée en secondes." },
      { n: 3, title: "Comparer au secteur", body: "Une fréquence de 50 Hz et une tension efficace de 220 V caractérisent le réseau marocain." },
    ],
    pitfalls: [
      "Confondre valeur maximale et valeur efficace",
      "Oublier de convertir la période en secondes",
      "Croire que le secteur fournit du courant continu",
    ],
    faq: [
      { q: "Pourquoi le secteur est-il en courant alternatif ?", a: "Parce qu'un alternateur produit naturellement du courant alternatif, et qu'il est bien plus simple d'élever la tension pour le transport puis de l'abaisser, ce qui limite les pertes en ligne." },
      { q: "Que valent les 220 V du secteur ?", a: "Ce sont 220 V en valeur efficace. La tension instantanée oscille autour de zéro et atteint une valeur maximale supérieure, voisine de 311 V." },
    ],
  },

  "2APIC|physique|Le montage électrique domestique": {
    intro:
      "Le chapitre applique les lois de l'électricité à l'installation d'une habitation : dérivation, protections et sécurité des personnes.",
    objectives: [
      "Décrire un montage domestique",
      "Comprendre le rôle du disjoncteur et de la terre",
      "Identifier les risques électriques",
    ],
    notions: [
      { title: "Tout en dérivation", body: "Les prises et les appareils sont branchés en dérivation, ce qui leur garantit la même tension de 220 V et un fonctionnement indépendant." },
      { title: "Les protections", body: "Le disjoncteur général et les fusibles protègent l'installation contre les surintensités. Le disjoncteur différentiel protège les personnes en détectant une fuite de courant." },
      { title: "Le fil de terre", body: "Il relie les carcasses métalliques à la terre. En cas de défaut, le courant s'écoule vers la terre et le différentiel se déclenche, évitant l'électrocution." },
    ],
    steps: [
      { n: 1, title: "Repérer l'arrivée", body: "Compteur, disjoncteur général, puis tableau de répartition." },
      { n: 2, title: "Identifier les circuits", body: "Chaque circuit alimente un ensemble de prises ou un appareil, avec sa propre protection." },
      { n: 3, title: "Vérifier la terre", body: "La présence du fil de terre est indispensable sur tous les appareils à carcasse métallique." },
    ],
    pitfalls: [
      "Croire que la terre empêche l'appareil de fonctionner",
      "Brancher trop d'appareils sur une même prise multiple",
      "Confondre disjoncteur de branchement et différentiel",
    ],
    faq: [
      { q: "À quoi sert le fil de terre ?", a: "À évacuer un courant de défaut vers le sol. Sans lui, une carcasse métallique sous tension pourrait électriser quiconque la touche." },
      { q: "Pourquoi ne faut-il pas brancher trop d'appareils sur une multiprise ?", a: "Parce que l'intensité totale s'additionne : au-delà de ce que supporte le circuit, les fils chauffent et le risque d'incendie augmente." },
    ],
  },

  "2APIC|physique|Matériaux et recyclage": {
    intro:
      "Le chapitre relie les propriétés des matériaux à leurs usages, et pose la question du cycle de vie et du recyclage.",
    objectives: [
      "Relier propriété et usage",
      "Distinguer matériaux naturels et synthétiques",
      "Comprendre l'intérêt du recyclage",
    ],
    notions: [
      { title: "Propriété et usage", body: "On choisit un matériau pour ses propriétés : conductivité pour un fil électrique, isolation pour un manche de casserole, résistance mécanique pour une charpente." },
      { title: "Origine des matériaux", body: "Les matériaux naturels (bois, laine) viennent du vivant ou du sol ; les matériaux synthétiques (plastiques) sont fabriqués par l'industrie à partir de pétrole ou de minerais." },
      { title: "Recyclage", body: "Recycler l'aluminium consomme une faible fraction de l'énergie nécessaire pour l'extraire de la bauxite. Le recyclage économise donc des ressources et de l'énergie." },
    ],
    steps: [
      { n: 1, title: "Lister les contraintes", body: "Que doit supporter l'objet ? conductivité, solidité, légèreté, isolation ?" },
      { n: 2, title: "Associer les propriétés", body: "On choisit le matériau dont les propriétés couvrent les contraintes." },
      { n: 3, title: "Considérer le cycle de vie", body: "Extraction, fabrication, usage, fin de vie : chaque étape a un coût énergétique." },
    ],
    pitfalls: [
      "Choisir un métal pour ses seules qualités esthétiques",
      "Croire que tout matériau est recyclable à l'infini",
      "Négliger l'énergie grise de fabrication",
    ],
    faq: [
      { q: "Pourquoi protéger les câbles électriques par du plastique ?", a: "Parce que le plastique est isolant : il empêche le courant de passer vers l'extérieur. Le cuivre à l'intérieur est, lui, conducteur, ce qui permet le transport du courant." },
      { q: "Pourquoi recycler l'aluminium plutôt que l'extraire ?", a: "Parce que l'extraction de la bauxite puis l'électrolyse exigent énormément d'énergie. Le recyclage n'en consomme qu'une faible partie." },
    ],
  },

  /* ═══════════════════════════════════ 3APIC · PHYSIQUE-CHIMIE ════════════ */
  "3APIC|physique|Matériaux et électricité": {
    intro:
      "Le chapitre classe les matériaux selon leur conductivité et relie cette propriété à leur structure microscopique.",
    objectives: [
      "Distinguer conducteurs et isolants",
      "Expliquer la conduction par les électrons libres",
      "Choisir un matériau pour une application électrique",
    ],
    notions: [
      { title: "Conducteurs et isolants", body: "Un conducteur laisse passer le courant (métaux, graphite, solutions salines) ; un isolant ne le laisse pas passer (plastique, verre, air sec)." },
      { title: "Électrons libres", body: "Dans un métal, certains électrons ne sont pas liés à un atome et peuvent se déplacer : ce sont les électrons libres, responsables de la conduction." },
      { title: "Applications", body: "Le cuivre conduit, le plastique isole : un câble associe les deux. Aucun matériau n'est choisi au hasard dans une installation." },
    ],
    steps: [
      { n: 1, title: "Tester la conduction", body: "On insère le matériau dans un circuit avec une lampe : elle s'allume ou non." },
      { n: 2, title: "Expliquer", body: "On relie le résultat à la présence ou à l'absence d'électrons libres." },
      { n: 3, title: "Choisir", body: "On sélectionne le matériau selon la fonction : transporter ou isoler." },
    ],
    pitfalls: [
      "Croire que tous les métaux conduisent autant",
      "Oublier que l'eau salée conduit alors que l'eau pure conduit très peu",
      "Confondre isolant thermique et isolant électrique",
    ],
    faq: [
      { q: "Pourquoi le cuivre est-il utilisé dans les câbles ?", a: "Parce qu'il conduit très bien le courant et reste ductile, ce qui permet de le câbler facilement. L'aluminium le remplace parfois pour les lignes à haute tension, plus léger." },
      { q: "L'eau conduit-elle le courant ?", a: "L'eau pure conduit très peu. Ce sont les ions dissous, comme le sel, qui la rendent conductrice : l'eau salée est un bien meilleur conducteur que l'eau distillée." },
    ],
  },

  "3APIC|physique|Oxydation et réactions avec l’air": {
    intro:
      "La corrosion et la combustion sont deux formes d'oxydation. Le chapitre explique la rouille et les moyens de la prévenir.",
    objectives: [
      "Décrire l'oxydation du fer",
      "Identifier les conditions de la rouille",
      "Proposer des moyens de protection",
    ],
    notions: [
      { title: "L'oxydation", body: "Un métal s'oxyde en se combinant avec le dioxygène. Pour le fer, l'oxydation produit de la rouille, un oxyde de fer hydrate." },
      { title: "Deux conditions", body: "La rouille exige à la fois du dioxygène et de l'eau. Retirer l'un des deux suffit à arrêter le phénomène, ce qui est le principe de toutes les protections." },
      { title: "Protection", body: "Peinture, graisse, galvanisation ou alliage inoxydable : tous ces procédés isolent le fer de l'air ou de l'eau." },
    ],
    steps: [
      { n: 1, title: "Observer les conditions", body: "On compare un clou à l'air sec, un clou dans l'eau bouillie et un clou à l'air humide." },
      { n: 2, title: "Écrire la réaction", body: "Fer + dioxygène + eau → rouille." },
      { n: 3, title: "Conclure sur la protection", body: "On isole le métal de l'un des réactifs." },
    ],
    pitfalls: [
      "Croire que le fer rouille dans l'air sec",
      "Confondre oxydation et combustion",
      "Penser qu'une peinture abîmée protège encore",
    ],
    faq: [
      { q: "Pourquoi un objet en fer rouille-t-il plus vite près de la mer ?", a: "Parce que l'air marin est à la fois humide et chargé d'ions, ce qui accélère la réaction d'oxydation. Les deux réactifs, eau et dioxygène, sont abondants." },
      { q: "La rouille est-elle une combustion ?", a: "C'est une oxydation lente, sans flamme, mais qui dégage aussi de la chaleur. La combustion est une oxydation rapide, avec flamme et forte libération d'énergie." },
    ],
  },

  "3APIC|physique|Réactions avec les solutions": {
    intro:
      "Les tests d'identification des ions et les réactions de précipitation : le chapitre apprend à reconnaître une espèce chimique en solution.",
    objectives: [
      "Réaliser un test d'identification d'ion",
      "Décrire un précipité",
      "Distinguer les ions par leur couleur",
    ],
    notions: [
      { title: "Tests d'ions", body: "On ajoute un réactif qui forme un précipité coloré caractéristique. La couleur et la présence du précipité identifient l'ion présent." },
      { title: "Principaux tests", body: "Soude : précipité bleu pour Cu²⁺, vert pour Fe²⁺, rouille pour Fe³⁺. Nitrate d'argent : précipité blanc qui noircit à la lumière pour Cl⁻." },
      { title: "Précipitation", body: "Un précipité est un solide insoluble qui se forme dans la solution. Il traduit une transformation chimique entre les ions présents." },
    ],
    steps: [
      { n: 1, title: "Prélever un échantillon", body: "Quelques millilitres suffisent dans un tube à essais propre." },
      { n: 2, title: "Ajouter quelques gouttes", body: "On ajoute le réactif goutte à goutte et on observe." },
      { n: 3, title: "Conclure", body: "Couleur et présence du précipité déterminent l'ion identifié." },
    ],
    pitfalls: [
      "Confondre le précipité vert du Fe²⁺ et le bleu du Cu²⁺",
      "Ajouter trop de réactif et masquer la couleur",
      "Oublier de rincer le tube entre deux tests",
    ],
    faq: [
      { q: "Quel réactif identifie les ions cuivre ?", a: "La soude : elle forme un précipité bleu caractéristique de l'ion Cu²⁺. La couleur du précipité est le critère d'identification." },
      { q: "Qu'est-ce qu'un précipité ?", a: "Un solide insoluble qui apparaît dans une solution à la suite d'une réaction chimique entre ions. Il se dépose au fond du tube ou reste en suspension." },
    ],
  },

  "3APIC|physique|La loi d’Ohm": {
    intro:
      "La relation fondamentale de l'électricité : la tension aux bornes d'un conducteur ohmique est proportionnelle à l'intensité qui le traverse.",
    objectives: [
      "Énoncer et appliquer la loi d'Ohm",
      "Tracer et exploiter une caractéristique",
      "Déterminer une résistance",
    ],
    notions: [
      { title: "La loi d'Ohm", body: "U = R × I, avec U en volts, R en ohms et I en ampères. La tension et l'intensité sont proportionnelles pour un conducteur ohmique." },
      { title: "La caractéristique", body: "Le graphique U en fonction de I est une droite qui passe par l'origine. Son coefficient directeur est la résistance : plus la droite est pentue, plus R est grande." },
      { title: "Les trois formes", body: "U = RI, I = U/R, R = U/I. Savoir passer d'une forme à l'autre évite d'apprendre trois formules distinctes." },
    ],
    steps: [
      { n: 1, title: "Vérifier le conducteur", body: "La loi d'Ohm ne s'applique qu'aux conducteurs ohmiques, pas aux lampes à incandescence dont la résistance varie." },
      { n: 2, title: "Identifier les grandeurs connues", body: "Deux suffisent pour trouver la troisième." },
      { n: 3, title: "Appliquer et convertir", body: "On vérifie les unités : mA doivent être convertis en A avant le calcul." },
    ],
    pitfalls: [
      "Utiliser la loi d'Ohm pour une lampe à filament",
      "Oublier de convertir les milliampères",
      "Confondre U = RI et I = RU",
    ],
    faq: [
      { q: "Qu'est-ce qu'un conducteur ohmique ?", a: "Un composant dont la résistance ne dépend pas de la tension appliquée : sa caractéristique est une droite passant par l'origine. Une résistance en est l'exemple typique." },
      { q: "Comment trouver R à partir du graphique ?", a: "On prend un point de la droite, puis on divise sa tension par son intensité : R = U/I. C'est le coefficient directeur de la droite." },
    ],
  },

  "3APIC|physique|La puissance électrique": {
    intro:
      "La puissance mesure l'énergie consommée par seconde. Le chapitre relie puissance, tension et intensité, et introduit le calcul de la consommation.",
    objectives: [
      "Calculer une puissance électrique",
      "Relier puissance, tension et intensité",
      "Calculer une énergie consommée et son coût",
    ],
    notions: [
      { title: "P = U × I", body: "La puissance en watts est le produit de la tension en volts par l'intensité en ampères. Un appareil de 2200 W sous 220 V consomme 10 A." },
      { title: "Énergie et durée", body: "L'énergie E = P × t, en kilowattheures si P est en kW et t en heures. La facture d'électricité est calculée sur des kWh, pas des W." },
      { title: "Effet de la puissance", body: "Plus un appareil est puissant, plus il consomme pour une même durée, et plus l'intensité qu'il demande est élevée, ce qui impose un circuit adapté." },
    ],
    steps: [
      { n: 1, title: "Lire la plaque signalétique", body: "La puissance et la tension y figurent : elles suffisent à retrouver l'intensité." },
      { n: 2, title: "Convertir en kW", body: "1200 W = 1,2 kW : la conversion précède le calcul de l'énergie." },
      { n: 3, title: "Calculer l'énergie", body: "E = P × t, avec t en heures pour obtenir des kWh." },
    ],
    pitfalls: [
      "Oublier de passer les watts en kilowatts",
      "Confondre puissance et énergie",
      "Utiliser la durée en minutes sans conversion",
    ],
    faq: [
      { q: "Quelle différence entre puissance et énergie ?", a: "La puissance est un débit instantané, en watts. L'énergie est la quantité consommée sur une durée, en joules ou en kilowattheures. Une ampoule de 10 W allumée 100 h consomme autant qu'une de 1000 W allumée 1 h." },
      { q: "Comment calculer le coût d'une consommation ?", a: "On convertit la puissance en kW, on multiplie par la durée en heures pour obtenir des kWh, puis on multiplie par le prix du kWh." },
    ],
  },

  "3APIC|physique|Dangers du courant et sécurité": {
    intro:
      "Le chapitre traite des risques concrets de l'électricité et des dispositifs qui protègent les personnes, pas seulement les appareils.",
    objectives: [
      "Identifier les dangers du courant",
      "Distinguer protection des personnes et des biens",
      "Adopter les bons gestes de sécurité",
    ],
    notions: [
      { title: "Les dangers", body: "Électrisation, électrocution, brûlures et incendie. La gravité dépend de l'intensité qui traverse le corps, pas seulement de la tension." },
      { title: "Seuil de danger", body: "Un courant de quelques dizaines de milliampères peut être mortel. C'est pourquoi les protections différentielles se déclenchent à 30 mA." },
      { title: "Les protections", body: "Le disjoncteur coupe les surintensités, le différentiel protège les personnes, la mise à la terre évacue le courant de défaut." },
    ],
    steps: [
      { n: 1, title: "Couper avant d'intervenir", body: "On ouvre le disjoncteur, puis on vérifie l'absence de tension." },
      { n: 2, title: "Identifier le circuit", body: "Chaque circuit a sa protection ; on ne travaille jamais sur un circuit incertain." },
      { n: 3, title: "Contrôler la terre", body: "Une installation sans terre présente un risque même si tout semble fonctionner." },
    ],
    pitfalls: [
      "Croire qu'une tension faible est inoffensive",
      "Intervenir sur un circuit sous tension",
      "Confondre disjoncteur et interrupteur différentiel",
    ],
    faq: [
      { q: "Quelle intensité est dangereuse pour l'homme ?", a: "Au-delà de quelques milliampères, le courant devient perceptible et dangereux ; à 30 mA, le seuil de déclenchement des différentiels domestiques, il peut déjà provoquer une paralysie respiratoire." },
      { q: "Pourquoi le disjoncteur différentiel protège-t-il les personnes ?", a: "Il compare l'intensité qui entre et celle qui sort : toute différence signale une fuite, probablement par le corps humain. Il coupe alors le circuit en quelques millisecondes." },
    ],
  },

  "3APIC|physique|Mouvement et vitesse": {
    intro:
      "Décrire un mouvement, calculer une vitesse, lire un graphique : le chapitre introduit la cinématique et la notion de référentiel.",
    objectives: [
      "Choisir un référentiel",
      "Calculer une vitesse moyenne",
      "Interpréter un graphique de mouvement",
    ],
    notions: [
      { title: "Le référentiel", body: "Un mouvement n'a de sens que par rapport à un référentiel. Un passager est immobile par rapport au train, mais en mouvement par rapport au quai." },
      { title: "Vitesse moyenne", body: "v = d/t. Elle ne renseigne pas sur la vitesse à chaque instant : entre deux arrêts, un bus peut avoir une vitesse moyenne de 15 km/h et rouler à 50 km/h." },
      { title: "Graphiques", body: "La distance en fonction du temps donne une droite si le mouvement est uniforme. La pente de cette droite est la vitesse." },
    ],
    steps: [
      { n: 1, title: "Préciser le référentiel", body: "« Par rapport à quoi ? » est la première question à se poser." },
      { n: 2, title: "Convertir les unités", body: "km/h vers m/s : diviser par 3,6. m/s vers km/h : multiplier par 3,6." },
      { n: 3, title: "Calculer puis contrôler", body: "Une vitesse de 30 m/s correspond à 108 km/h : l'ordre de grandeur permet de repérer une erreur de conversion." },
    ],
    pitfalls: [
      "Utiliser 1 h 30 comme 1,3 h au lieu de 1,5 h",
      "Oublier le référentiel",
      "Confondre vitesse moyenne et vitesse instantanée",
    ],
    faq: [
      { q: "Comment convertir des km/h en m/s ?", a: "On divise par 3,6. À l'inverse, on multiplie par 3,6 pour passer des m/s aux km/h. 90 km/h correspondent à 25 m/s." },
      { q: "Un mouvement existe-t-il sans référentiel ?", a: "Non. Tout mouvement est relatif : décrire un mouvement sans préciser par rapport à quoi est incomplet. C'est une exigence de rédaction, pas un détail." },
    ],
  },

  "3APIC|physique|Forces et équilibre": {
    intro:
      "Modéliser une action mécanique par une force et reconnaître les situations d'équilibre : le chapitre introduit la statique.",
    objectives: [
      "Représenter une force par un vecteur",
      "Énoncer les conditions d'équilibre",
      "Identifier les forces qui s'exercent sur un objet",
    ],
    notions: [
      { title: "La force", body: "Une force modélise une action mécanique. Elle se caractérise par un point d'application, une direction, un sens et une valeur en newtons." },
      { title: "Équilibre", body: "Un objet immobile soumis à deux forces est en équilibre si elles ont même valeur, même direction et des sens opposés." },
      { title: "Poids", body: "Le poids est la force d'attraction de la Terre : P = m × g, avec g ≈ 10 N/kg au Maroc. Il ne faut pas confondre poids et masse." },
    ],
    steps: [
      { n: 1, title: "Lister les forces", body: "On identifie chaque action extérieure s'exerçant sur l'objet." },
      { n: 2, title: "Représenter les vecteurs", body: "Point d'application, direction, sens, longueur proportionnelle à la valeur." },
      { n: 3, title: "Appliquer l'équilibre", body: "On écrit l'égalité des forces et on résout." },
    ],
    pitfalls: [
      "Confondre masse en kg et poids en N",
      "Oublier la réaction du support",
      "Négliger l'échelle de représentation des vecteurs",
    ],
    faq: [
      { q: "Quelle différence entre masse et poids ?", a: "La masse est une quantité de matière, en kilogrammes, invariable. Le poids est une force, en newtons, qui dépend du lieu : un objet pèse moins sur la Lune qu'en Terre, mais sa masse ne change pas." },
      { q: "Un objet immobile subit-il des forces ?", a: "Oui, mais elles se compensent. L'immobilité implique l'équilibre, pas l'absence de forces : la gravité et la réaction du support s'annulent." },
    ],
  },

  "3APIC|physique|Travail et énergie": {
    intro:
      "Quantifier l'effort mécanique et l'énergie : le chapitre relie force, déplacement et énergie, et introduit la conservation.",
    objectives: [
      "Calculer un travail mécanique",
      "Relier travail et énergie",
      "Distinguer énergie cinétique et potentielle",
    ],
    notions: [
      { title: "Le travail", body: "W = F × d, lorsque la force agit dans le sens du déplacement. Le travail s'exprime en joules. Une force perpendiculaire au déplacement ne fournit aucun travail." },
      { title: "Énergie cinétique", body: "Ec = ½ m v². Doubler la vitesse multiplie l'énergie cinétique par quatre, ce qui explique pourquoi la distance de freinage augmente si vite." },
      { title: "Énergie potentielle", body: "Ep = m g h pour l'énergie de pesanteur. Elle se convertit en énergie cinétique lors d'une chute, ce qui permet de retrouver la vitesse par conservation." },
    ],
    steps: [
      { n: 1, title: "Identifier la force", body: "On repère la force dont on cherche le travail et sa direction." },
      { n: 2, title: "Vérifier la direction", body: "Une force perpendiculaire au déplacement ne travaille pas : le poids n'a aucun effet sur un chariot qui roule à l'horizontale." },
      { n: 3, title: "Calculer en unités SI", body: "Newtons et mètres donnent des joules ; toute conversion doit précéder le calcul." },
    ],
    pitfalls: [
      "Oublier le carré de la vitesse dans l'énergie cinétique",
      "Calculer le travail d'une force perpendiculaire",
      "Mélanger grammes et kilogrammes",
    ],
    faq: [
      { q: "Pourquoi doubler la vitesse multiplie-t-il la distance de freinage par quatre ?", a: "Parce que l'énergie cinétique varie comme le carré de la vitesse. Pour l'arrêter, il faut dissiper quatre fois plus d'énergie, ce qui exige une distance bien plus longue." },
      { q: "Une force peut-elle travailler sans déplacement ?", a: "Non. Sans déplacement, le travail est nul, même si la force est très grande. C'est pourquoi pousser un mur pendant une heure ne fournit aucun travail mécanique." },
    ],
  },

  "3APIC|physique|Dangers des matériaux": {
    intro:
      "Certains matériaux présentent des risques pour la santé ou l'environnement. Le chapitre apprend à les identifier et à les remplacer.",
    objectives: [
      "Identifier un matériau dangereux",
      "Comprendre les risques du plomb et de l'amiante",
      "Proposer une alternative",
    ],
    notions: [
      { title: "Toxicité", body: "Le plomb s'accumule dans l'organisme et attaque le système nerveux. L'amiante provoque des maladies respiratoires graves, avec un effet différé de plusieurs décennies." },
      { title: "Effet différé", body: "Contrairement à une brûlure, l'effet d'un toxique peut n'apparaître que des années après l'exposition, ce qui rend la prévention d'autant plus importante." },
      { title: "Substitution", body: "On remplace le plomb par le cuivre dans les canalisations, l'amiante par des fibres minérales inertes. La substitution est une démarche d'ingénierie, pas seulement une interdiction." },
    ],
    steps: [
      { n: 1, title: "Identifier le matériau", body: "Étiquette, fiche technique ou analyse : on ne devine jamais." },
      { n: 2, title: "Évaluer le risque", body: "Voie d'exposition, durée, concentration : ce sont les trois paramètres du risque." },
      { n: 3, title: "Substituer ou protéger", body: "On remplace le matériau ou l'on met en place une protection adaptée." },
    ],
    pitfalls: [
      "Croire qu'un matériau naturel est forcément sans danger",
      "Sous-estimer les risques liés à une exposition ancienne",
      "Confondre danger et risque",
    ],
    faq: [
      { q: "Pourquoi le plomb a-t-il été interdit dans les canalisations ?", a: "Parce qu'il est toxique et s'accumule dans l'organisme. L'eau qui le traverse se charge lentement en plomb, ce qui expose durablement les habitants." },
      { q: "Quelle différence entre danger et risque ?", a: "Le danger est la propriété intrinsèque d'un produit à causer un dommage. Le risque est la probabilité que ce dommage survienne dans une situation donnée." },
    ],
  },
};

module.exports = { CONTENT2 };
