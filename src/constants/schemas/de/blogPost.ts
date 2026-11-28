export const TALLEST_PEOPLE_BLOG_SCHEMA = {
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
      "@type": "WebPage",
      "@id": "https://heightcomparisoncalculator.com/de/blog/10-tallest-people-ever-recorded#webpage",
      "url": "https://heightcomparisoncalculator.com/de/blog/10-tallest-people-ever-recorded",
      "name": "Größter Mensch der Welt: Die 10 größten Menschen (272 cm)",
      "description": "Die 10 größten Menschen der Geschichte, von Robert Wadlow (272 cm) bis zu heutigen Rekordhaltern. Verifizierte Größen im direkten Vergleich.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de/blog/10-tallest-people-ever-recorded#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de/blog/10-tallest-people-ever-recorded#article"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de/blog/10-tallest-people-ever-recorded#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Startseite",
          "item": "https://heightcomparisoncalculator.com/de"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://heightcomparisoncalculator.com/de/blogs"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Die 10 größten Menschen der Welt (272 cm Rekordhalter)"
        }
      ]
    },
    {
      "@type": "BlogPosting",
      "@id": "https://heightcomparisoncalculator.com/de/blog/10-tallest-people-ever-recorded#article",
      "headline": "Größter Mensch der Welt: Die 10 größten Menschen (272 cm)",
      "description": "Die 10 größten Menschen der Geschichte, von Robert Wadlow (272 cm) bis zu heutigen Rekordhaltern. Verifizierte Größen im direkten Vergleich.",
      "image": "https://cdn.sanity.io/images/qpcz9rb9/production/c54da6f2282bc6befb59d6773bfa93cbcc81ad8c-1376x768.jpg",
      "datePublished": "2026-04-16T14:51:14.885Z",
      "dateModified": "2026-04-16T14:51:14.885Z",
      "inLanguage": "de",
      "mainEntityOfPage": {
        "@id": "https://heightcomparisoncalculator.com/de/blog/10-tallest-people-ever-recorded#webpage"
      },
      "author": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      },
      "publisher": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      },
      "isAccessibleForFree": true
    }
  ]
};
