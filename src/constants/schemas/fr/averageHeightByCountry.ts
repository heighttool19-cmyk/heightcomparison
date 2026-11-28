export const AVERAGE_HEIGHT_BY_COUNTRY_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/fr/average-height-by-country#webpage",
      "url": "https://heightcomparisoncalculator.com/fr/average-height-by-country",
      "name": "Taille moyenne homme et femme : France et par pays",
      "description": "Taille moyenne des hommes et des femmes en France et dans 45 autres pays : tableau interactif, classement mondial et sources.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr/average-height-by-country#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/fr/average-height-by-country#dataset"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/fr/average-height-by-country#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr/average-height-by-country#breadcrumb",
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
          "name": "Taille moyenne des hommes et des femmes par pays"
        }
      ]
    },
    {
      "@type": "Dataset",
      "@id": "https://heightcomparisoncalculator.com/fr/average-height-by-country#dataset",
      "name": "Taille moyenne des hommes et des femmes par pays",
      "description": "Taille moyenne des hommes et des femmes en France et dans 45 autres pays : tableau interactif, classement mondial et sources.",
      "url": "https://heightcomparisoncalculator.com/fr/average-height-by-country",
      "inLanguage": "fr",
      "variableMeasured": [
        "Taille moyenne des hommes",
        "Taille moyenne des femmes"
      ],
      "measurementTechnique": "Population height survey",
      "isAccessibleForFree": true,
      "creator": [
        {
          "@type": "Organization",
          "name": "NCD Risk Factor Collaboration",
          "alternateName": "NCD-RisC",
          "url": "https://www.ncdrisc.org/"
        }
      ],
      "publisher": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://heightcomparisoncalculator.com/fr/average-height-by-country#faq",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Quel est le pays avec la taille moyenne la plus grande au monde ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Les Pays-Bas possèdent la population la plus grande du monde. Les hommes néerlandais mesurent en moyenne 183,8 cm (6'0,4\") et les femmes néerlandaises 170,4 cm (5'7\")."
          }
        },
        {
          "@type": "Question",
          "name": "Quel est le pays avec la taille moyenne la plus petite au monde ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Le Timor oriental enregistre la moyenne masculine la plus basse avec environ 159,8 cm, tandis que le Guatemala affiche la moyenne féminine la plus basse avec environ 149,4 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la taille moyenne mondiale pour les hommes et les femmes ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "À l'échelle planétaire, la taille moyenne est d'environ 171 cm (5'7,5\") pour les hommes adultes et d'environ 159 cm (5'2,5\") pour les femmes adultes."
          }
        },
        {
          "@type": "Question",
          "name": "À quel âge s'arrête la croissance chez l'être humain ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La plupart des femmes atteignent leur taille adulte finale entre 15 et 17 ans, tandis que les hommes continuent généralement de grandir jusqu'à 18 ou 20 ans, moment où les cartilages de conjugaison se soudent définitivement."
          }
        },
        {
          "@type": "Question",
          "name": "Pourquoi les êtres humains sont-ils plus grands aujourd'hui qu'il y a un siècle ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La hausse spectaculaire de la stature humaine au cours du siècle écoulé est principalement due à l'amélioration de la nutrition infantile (davantage de protéines et de produits laitiers), à l'assainissement de l'eau, à la vaccination et au recul des maladies infantiles."
          }
        }
      ]
    }
  ]
};
