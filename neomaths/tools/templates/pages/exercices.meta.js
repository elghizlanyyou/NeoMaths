module.exports = {
  path: "/exercices.html",
  nav: "exercices",
  meta: {
    title: "Exercices corrigés et examens — Maths & Physique | NeoMaths",
    description: "Exercices corrigés, devoirs surveillés et examens régionaux de maths et physique pour le collège marocain : filtrez par niveau (1APIC, 2APIC, 3APIC), en PDF.",
    keywords: "exercices corrigés maths, examens régionaux 3APIC, devoirs surveillés physique, bibliothèque scolaire, PDF",
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Bibliothèque d'exercices et d'examens",
    description: "Ressources pédagogiques filtrables : cours, exercices corrigés, devoirs et examens pour le collège marocain.",
    url: "https://neomaths.ma/exercices.html",
  },
  extraJs: ["/assets/js/library.js"],
};
