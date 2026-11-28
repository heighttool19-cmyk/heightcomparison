export const IMAGE_TO_HEIGHT_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/fr/image-to-height#webpage",
      "url": "https://heightcomparisoncalculator.com/fr/image-to-height",
      "name": "Mesurer sa taille sans mètre ruban, à partir d'une photo",
      "description": "Envie de savoir combien vous mesurez ? Mesurez votre taille à partir d'une photo, sans mètre ruban, avec un objet de référence.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr/image-to-height#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/fr/image-to-height#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/fr/image-to-height#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr/image-to-height#breadcrumb",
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
          "name": "Mesurez votre taille à partir d'une photo, sans mètre ruban"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/fr/image-to-height#tool",
      "name": "Mesurez votre taille à partir d'une photo, sans mètre ruban",
      "url": "https://heightcomparisoncalculator.com/fr/image-to-height",
      "description": "Envie de savoir combien vous mesurez ? Mesurez votre taille à partir d'une photo, sans mètre ruban, avec un objet de référence.",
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
      "@id": "https://heightcomparisoncalculator.com/fr/image-to-height#faq",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Quelle est la précision de la mesure de taille d'après photo ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tout dépend de la prise de vue. Lors de nos essais sur 14 scènes calibrées, un smartphone tenu à niveau face à une personne au mur a mesuré la taille exacte. Une inclinaison de 10° à 20° a induit un écart de 2 à 6 cm, et s'avancer de 30 cm par rapport à la porte a ajouté 16 cm fictifs. Dans de bonnes conditions, les résultats restent régulièrement compris entre 1 et 2 cm de marge."
          }
        },
        {
          "@type": "Question",
          "name": "Quel est le meilleur objet pour calibrer ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Une feuille A4 (29,7 cm de long) ou une carte bancaire (8,56 cm de large) conviennent partout dans le monde grâce aux normes ISO. Une porte intérieure (souvent 203 cm) est idéale pour les photos en pied, en vérifiant sa hauteur une première fois."
          }
        },
        {
          "@type": "Question",
          "name": "Ma photo est-elle enregistrée ou envoyée sur un serveur ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. L'outil s'exécute entièrement dans votre navigateur. Votre cliché ne quitte jamais votre appareil."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je mesurer la taille d'une autre personne sur une photo ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Importez n'importe quelle photo où la personne pose à côté d'un objet de taille connue, étalonnez et tracez la ligne pour lire le résultat sans qu'elle soit présente."
          }
        },
        {
          "@type": "Question",
          "name": "Est-ce que cela fonctionne pour les célébrités ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui, dès lors que la photo montre la star à côté d'une porte ou d'un repère identifiable, sur une vue de face sans perspective déformée."
          }
        },
        {
          "@type": "Question",
          "name": "Pourquoi est-on plus grand le matin ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Les disques intervertébraux se tassent au cours de la journée sous le poids du corps. Ce tassement réduit la stature debout jusqu'à 1 centimètre entre le réveil et le coucher."
          }
        },
        {
          "@type": "Question",
          "name": "Faut-il créer un compte ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. L'outil est totalement gratuit, sans inscription et fonctionne sur n'importe quel appareil."
          }
        }
      ]
    }
  ]
};
