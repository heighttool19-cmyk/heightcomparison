export const HEIGHT_PREDICTOR_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/fr/height-predictor#webpage",
      "url": "https://heightcomparisoncalculator.com/fr/height-predictor",
      "name": "Calcul taille adulte : calculateur de taille pour enfant",
      "description": "Estimez la taille adulte de votre enfant avec la méthode Khamis-Roche et la taille cible parentale. Calculateur de taille gratuit et sans inscription.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-predictor#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-predictor#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-predictor#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr/height-predictor#breadcrumb",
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
          "name": "Calcul de la taille adulte de votre enfant"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/fr/height-predictor#tool",
      "name": "Calcul de la taille adulte de votre enfant",
      "url": "https://heightcomparisoncalculator.com/fr/height-predictor",
      "description": "Estimez la taille adulte de votre enfant avec la méthode Khamis-Roche et la taille cible parentale. Calculateur de taille gratuit et sans inscription.",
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
      "@id": "https://heightcomparisoncalculator.com/fr/height-predictor#faq",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Quelle sera ma taille ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Votre taille adulte dépend principalement de la taille de vos parents et de votre rythme de croissance. Utilisez le calculateur ci-dessus en entrant votre âge, taille, poids et la taille de vos parents pour obtenir une fourchette basée sur le modèle Khamis-Roche. Si vous avez 18 ans ou plus, vos cartilages de conjugaison sont soudés et votre taille est fixée."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle sera la taille de mon fils ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Entrez l'âge, la taille et le poids actuels de votre fils, ainsi que la taille des deux parents dans le calculateur Khamis-Roche ci-dessus. La plupart des garçons cessent de grandir entre 16 et 18 ans. La formule mid-parentale offre également une estimation approximative : (Taille père + Taille mère + 13 cm ou 5 pouces) ÷ 2."
          }
        },
        {
          "@type": "Question",
          "name": "Un calculateur de taille est-il précis ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La méthode Khamis-Roche (utilisée dans ce calculateur) est l'un des prédicteurs non cliniques les plus précis disponibles. Dans l'étude original, 9 prédictions sur 10 se situaient à moins de 2,1 pouces pour les garçons et 1,7 pouce pour les filles. La précision augmente au-delà de 4 ans avec des mesures exactes. Les résultats indiquent toujours une fourchette, pas une certitude absolue."
          }
        },
        {
          "@type": "Question",
          "name": "Existe-t-il un prédicteur de taille précis à 100 % ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. Chaque prédicteur donne une fourchette probable, car les gènes, la puberté et la santé influencent le résultat. Khamis-Roche est la méthode sans radiographie la plus précise (9 sur 10 dans les 2,1 po pour les garçons et 1,7 po pour les filles). Une radiographie de l'âge osseux est plus précise et prescrite par les médecins en cas de suspicion d'anomalie."
          }
        },
        {
          "@type": "Question",
          "name": "La taille des parents permet-elle de prédire ma taille ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Les gènes hérités expliquent environ 80 % des écarts de taille entre individus, et la taille des parents en est le meilleur indicateur pratique. La formule mid-parentale fournit une estimation approximative avec ces seules données. Combiner la taille des parents avec les mesures actuelles de l'enfant (âge, taille, poids) via le modèle Khamis-Roche donne des résultats nettement plus précis."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je prédire la taille de mon bébé ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pour les nourrissons et bébés, utilisez le calculateur de formule mid-parentale ci-dessus. Il ne nécessite que la taille de la mère et du père. Notez que la précision est moindre pour les bébés car aucune donnée de croissance actuelle n'est encore prise en compte. Dès l'âge de 2 ans, la règle du doublement offre une seconde vérification rapide."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle taille mon enfant devrait-il mesurer à son âge ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consultez la section des courbes de croissance ci-dessus pour observer la taille moyenne selon l'âge pour les garçons et les filles. Le 50e percentile correspond à la médiane. Les enfants en bonne santé se situent habituellement entre le 3e et le 97e percentile. Si votre enfant s'écarte durablement de cette plage, consultez son pédiatre."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la méthode de prédiction de taille la plus précise ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La méthode globale la plus précise est la détermination de l'âge osseux (radiographie du poignet), utilisée en clinique par les médecins. Pour une prédiction non clinique, la méthode Khamis-Roche est la plus précise : elle s'appuie sur l'âge, la taille, le poids et la taille parentale, avec 9 prédictions sur 10 dans les 2,1 pouces (garçons) et 1,7 pouce (filles)."
          }
        }
      ]
    }
  ]
};
