export const IDEAL_BODY_WEIGHT_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator",
      "name": "Calcul du poids idéal : calculateur homme et femme",
      "description": "Calculez votre poids idéal en kg grâce aux formules de Devine, Robinson, Miller et Hamwi. Comprend le calcul du poids corporel ajusté.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator#breadcrumb",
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
          "name": "Calculateur de poids idéal"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator#tool",
      "name": "Calculateur de poids idéal",
      "url": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator",
      "description": "Calculez votre poids idéal en kg grâce aux formules de Devine, Robinson, Miller et Hamwi. Comprend le calcul du poids corporel ajusté.",
      "inLanguage": "fr",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Web",
      "isAccessibleForFree": true,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      },
      "publisher": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://heightcomparisoncalculator.com/fr/ideal-body-weight-calculator#faq",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Quelle est la définition du poids corporel idéal ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Le Poids Corporel Idéal (IBW) est une estimation clinique de la zone de poids associée au risque le plus faible de pathologies chroniques et aux meilleurs indicateurs de santé pour une taille et un sexe donnés. Élaboré à l'origine pour standardiser les dosages médicamenteux, il est aujourd'hui couramment utilisé dans le domaine de la santé et du bien-être."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la précision des formules de poids idéal ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ce sont des repères statistiques précieux, mais ils comportent des limites notables. Les formules d'IBW ne distinguent pas la masse musculaire de la masse adipeuse. Un sportif très musclé peut peser plus que son poids \"idéal\" tout en étant en parfaite santé. Elles doivent être interprétées comme un indicateur parmi d'autres."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la différence entre les formules de Devine, Robinson et Hamwi ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La formule de Devine est la plus répandue en milieu hospitalier. Robinson a conçu une équation légèrement plus basse, adaptée aux personnes de grande taille. Hamwi est une formule classique fréquemment utilisée en consultation diététique. La majorité des utilisateurs trouvent l'estimation la plus juste en observant la fourchette moyenne des trois."
          }
        },
        {
          "@type": "Question",
          "name": "Le calcul du poids idéal est-il plus fiable que l'IMC ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Aucun n'est parfait. L'IMC indique une tranche descriptive (normal, surpoids, etc.), tandis que l'IBW propose un chiffre de poids précis. L'IBW est souvent plus intuitif pour l'utilisateur, mais comme l'IMC, il ne mesure pas la composition corporelle (proportion muscle/graisse)."
          }
        }
      ]
    }
  ]
};
