export const CONTACT_SCHEMA = {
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
      "email": "contact@heightcomparisoncalculator.com",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "email": "contact@heightcomparisoncalculator.com",
        "url": "https://heightcomparisoncalculator.com/fr/contact",
        "availableLanguage": [
          "English",
          "German",
          "Spanish",
          "French",
          "Portuguese",
          "Dutch",
          "Arabic",
          "Italian",
          "Swedish",
          "Polish"
        ]
      }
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
      "@type": "ContactPage",
      "@id": "https://heightcomparisoncalculator.com/fr/contact#webpage",
      "url": "https://heightcomparisoncalculator.com/fr/contact",
      "name": "Contact | Height Comparison Calculator",
      "description": "Contactez l'équipe de Height Comparison Calculator pour signaler une taille incorrecte, un bogue ou exercer vos droits de confidentialité.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr/contact#breadcrumb"
      },
      "about": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr/contact#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Accueil",
          "item": "https://heightcomparisoncalculator.com/fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Contactez-nous"
        }
      ]
    }
  ]
};
