module.exports = {
  path: "/tarifs.html",
  nav: "tarifs",
  meta: {
    title: "Tarifs — Cours particuliers maths et physique | NeoMaths",
    description: "Séance 350 MAD, carnet de 5 séances à 330 MAD, carnet de 10 à 300 MAD. Cours particuliers de maths et physique, en ligne au Maroc ou à Marrakech.",
    keywords: "tarif cours particuliers maths Maroc, prix soutien scolaire collège, carnet de séances",
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Formules NeoMaths",
    url: "https://neomaths.ma/tarifs.html",
    itemListElement: [
      { "@type": "Offer", name: "Séance ponctuelle de 1h30", price: "350", priceCurrency: "MAD" },
      { "@type": "Offer", name: "Carnet 5 séances", price: "1650", priceCurrency: "MAD" },
      { "@type": "Offer", name: "Carnet 10 séances", price: "3000", priceCurrency: "MAD" },
    ],
  },
};
