export const ABOUT_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://heightcomparisoncalculator.com/#organization",
      "name": "Height Comparison Calculator",
      "url": "https://heightcomparisoncalculator.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://heightcomparisoncalculator.com/logo.png",
        "width": 512,
        "height": 512
      },
      "email": "contact@heightcomparisoncalculator.com"
    },
    {
      "@type": "WebSite",
      "@id": "https://heightcomparisoncalculator.com/#website",
      "url": "https://heightcomparisoncalculator.com/",
      "name": "Height Comparison Calculator",
      "publisher": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      },
      "inLanguage": [
        "en",
        "de",
        "es",
        "fr",
        "pt-BR",
        "nl",
        "ar",
        "it",
        "sv",
        "pl"
      ]
    },
    {
      "@type": "AboutPage",
      "@id": "https://heightcomparisoncalculator.com/es/about#webpage",
      "url": "https://heightcomparisoncalculator.com/es/about",
      "name": "Sobre nosotros | Height Comparison Calculator",
      "description": "Conoce Height Comparison Calculator: comparación de altura a escala real, calculadoras, fuentes de datos y estándares de precisión.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es/about#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es/about#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://heightcomparisoncalculator.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Sobre Height Comparison Calculator"
        }
      ]
    }
  ]
};
