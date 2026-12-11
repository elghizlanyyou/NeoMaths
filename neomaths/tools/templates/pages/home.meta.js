module.exports = {
  path: "/",
  nav: "home",
  meta: {
    title: "NeoMaths — Cours de maths et physique collège Maroc",
    description:
      "Cours de maths et de physique-chimie pour les collégiens marocains (1APIC, 2APIC, 3APIC) : exercices corrigés, examens régionaux et fiches à télécharger.",
    ogTitle: "NeoMaths — Comprendre, apprendre et réussir.",
    keywords:
      "cours maths collège Maroc, 1APIC, 2APIC, 3APIC, physique chimie, exercices corrigés, examens régionaux, soutien scolaire",
  },
  schema: (function () {
    const site = require("../../site.json").site;
    return {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "NeoMaths",
      slogan: "Comprendre, apprendre et réussir.",
      url: site.url,
      logo: site.url + "/assets/img/logo-emblem.svg",
      email: site.email,
      telephone: "+" + site.phoneE164,
      founder: {
        "@type": "Person",
        name: site.founder,
        jobTitle: site.founderRole,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: site.addressLocality,
        addressCountry: site.countryCode,
      },
      areaServed: { "@type": "Country", name: "Maroc" },
      sameAs: [
        "https://www.facebook.com/neomaths",
        "https://www.instagram.com/neomaths",
        "https://www.youtube.com/@neomaths",
      ],
    };
  })(),
};
