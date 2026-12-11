module.exports = (function () {
  // Les coordonnées du schéma viennent de tools/site.json : une seule
  // source de vérité, donc aucun risque de divergence avec la page.
  const site = require("../../site.json").site;
  return {
    path: "/contact.html",
    nav: "contact",
    meta: {
      title: "Contact & réservation — NeoMaths",
      description: "Contactez NeoMaths par WhatsApp, téléphone ou e-mail, ou réservez votre séance découverte gratuite de 30 minutes. Réponse sous 24 h ouvrées.",
      keywords: "contact NeoMaths, réserver cours maths Marrakech, WhatsApp soutien scolaire, professeur maths physique Marrakech",
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contacter NeoMaths",
      url: site.url + "/contact.html",
      inLanguage: "fr-MA",
      mainEntity: {
        "@type": "EducationalOrganization",
        name: "NeoMaths",
        url: site.url,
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
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+" + site.phoneE164,
          contactType: "customer support",
          areaServed: "MA",
          availableLanguage: ["fr", "ar"],
        },
      },
    },
  };
})();
