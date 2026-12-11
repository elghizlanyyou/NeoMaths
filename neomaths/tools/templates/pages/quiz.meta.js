module.exports = {
  path: "/quiz.html",
  nav: "quiz",
  meta: {
    title: "Quiz de maths et de physique — corrigé instantané | NeoMaths",
    description:
      "Quiz de maths et physique pour le collège marocain (1APIC, 2APIC, 3APIC) : 5 à 20 questions corrigées instantanément, avec explications et bilan par chapitre.",
    keywords:
      "quiz maths collège, QCM mathématiques, quiz physique chimie, 1APIC, 2APIC, 3APIC, révision, auto-évaluation, exercices corrigés",
    ogTitle: "Quiz NeoMaths — testez votre niveau en 10 questions",
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: "Quiz de mathématiques et de physique-chimie — collège marocain",
    description:
      "Quiz à choix multiple avec correction automatique, explications pédagogiques et bilan par chapitre pour les niveaux 1APIC, 2APIC et 3APIC.",
    url: "https://neomaths.ma/quiz.html",
    educationalLevel: ["1APIC", "2APIC", "3APIC"],
    about: [
      { "@type": "Thing", name: "Mathématiques" },
      { "@type": "Thing", name: "Physique-Chimie" },
    ],
    provider: {
      "@type": "EducationalOrganization",
      name: "NeoMaths",
      url: "https://neomaths.ma",
    },
    inLanguage: "fr-MA",
  },
  extraJs: ["/assets/js/quiz-data.js", "/assets/js/quiz.js"],
};
