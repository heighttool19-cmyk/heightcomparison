export const HEIGHT_DIFFERENCE_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/fr/height-difference-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/fr/height-difference-calculator",
      "name": "Différence de taille : calculateur pour couple et tableau",
      "description": "Calculez la différence de taille entre deux personnes en cm, pouces et pourcentage, avec comparaison de couple et tableau visuel.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-difference-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-difference-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-difference-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr/height-difference-calculator#breadcrumb",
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
          "name": "Calculateur de différence de taille"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/fr/height-difference-calculator#tool",
      "name": "Calculateur de différence de taille",
      "url": "https://heightcomparisoncalculator.com/fr/height-difference-calculator",
      "description": "Calculez la différence de taille entre deux personnes en cm, pouces et pourcentage, avec comparaison de couple et tableau visuel.",
      "inLanguage": "fr",
      "applicationCategory": "UtilitiesApplication",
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
      "@id": "https://heightcomparisoncalculator.com/fr/height-difference-calculator#faq",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Quelle est la différence de taille normale dans un couple ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Il n'y a pas de norme unique. Dans une grande étude britannique portant sur 12 502 couples, l'homme mesurait en moyenne 14,1 cm (5,6 pouces) de plus. Environ 42% des couples présentaient un écart de 10 à 20 cm. Notre outil vous permet de visualiser n'importe quel écart."
          }
        },
        {
          "@type": "Question",
          "name": "Comment calcule-t-on la différence de taille ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Soustrayez la plus petite taille de la plus grande : Différence = Plus Grande Taille − Plus Petite Taille. Pour 180 cm et 165 cm, l'écart est de 15 cm. Pour obtenir le pourcentage, divisez 15 par 180 et multipliez par 100 (8,3%)."
          }
        },
        {
          "@type": "Question",
          "name": "Le calculateur indique-t-il la différence en pourcentage ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Il affiche l'écart en cm et pouces ainsi que le pourcentage par rapport à la personne la plus grande, actualisé en temps réel."
          }
        },
        {
          "@type": "Question",
          "name": "Le « pourcentage plus grand » est-il identique au « pourcentage plus petit » ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. « Pourcentage plus petit » divise l'écart par la plus grande taille (15 ÷ 180 = 8,3%). « Pourcentage plus grand » divise par la plus petite taille (15 ÷ 165 = 9,1%). Les deux décrivent le même écart de 15 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Quelles unités de mesure peut-on utiliser ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Le calculateur accepte les centimètres ainsi que les pieds et pouces. Changer d'unité convertit instantanément les saisies et le résultat."
          }
        }
      ]
    }
  ]
};
