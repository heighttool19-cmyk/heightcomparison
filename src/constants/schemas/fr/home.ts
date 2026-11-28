export const HOME_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/fr#webpage",
      "url": "https://heightcomparisoncalculator.com/fr",
      "name": "Comparateur de taille : comparer la taille de personnes",
      "description": "Comparez la taille de personnes, célébrités, personnages et objets à l'échelle réelle, côte à côte. Comparateur de taille gratuit, sans inscription.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/fr#tool"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://heightcomparisoncalculator.com/height-comparison-chart-example.png",
        "width": 1200,
        "height": 630
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/fr#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Accueil",
          "item": "https://heightcomparisoncalculator.com/fr"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/fr#tool",
      "name": "Height Comparison Calculator",
      "url": "https://heightcomparisoncalculator.com/fr",
      "description": "Comparez la taille de personnes, célébrités, personnages et objets à l'échelle réelle, côte à côte. Comparateur de taille gratuit, sans inscription.",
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
      "@id": "https://heightcomparisoncalculator.com/fr#faq",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Comment comparer la taille de deux personnes côte à côte ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cliquez sur Ajouter une personne, saisissez le nom et la taille en cm ou en ft/in, et choisissez une couleur. Procédez de la même façon pour la deuxième personne. Le graphique se met à jour immédiatement avec un ratio proportionnel exact. Vous pouvez également rechercher dans la base de célébrités."
          }
        },
        {
          "@type": "Question",
          "name": "Comment le graphique calcule-t-il les proportions ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Le graphique utilise un moteur de ratios visuels précis. Si la personne A mesure 170 cm et la personne B 185 cm, la deuxième barre s'affiche exactement à 1,09 fois la hauteur de la première, sans distorsion ni arrondi approximatif."
          }
        },
        {
          "@type": "Question",
          "name": "Combien de personnes puis-je ajouter à une comparaison ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Il n'y a aucune limite. Ajoutez autant de personnes, célébrités, personnages fictifs et objets réels que vous le souhaitez. Tous partagent le même repère proportionnel."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la différence entre cet outil et le Calculateur de Différence de Taille ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cet outil génère un graphique visuel à échelle réelle pour comparer plusieurs sujets. Le Calculateur de Différence de Taille fournit l'écart précis entre deux hauteurs en centimètres, pouces et pourcentage."
          }
        },
        {
          "@type": "Question",
          "name": "Qui est la personne la plus grande du monde ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "L'homme vivant le plus grand est Sultan Kösen (Turquie) à 251 cm (8 ft 2,8 in), homologué par le Guinness World Records en 2011. La personne la plus grande jamais mesurée était Robert Wadlow (États-Unis) à 272 cm (8 ft 11,1 in)."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la taille moyenne par âge ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Repères clés des données CDC : garçon de 4 ans : env. 103 cm (3 ft 4 in). Garçon de 10 ans : env. 138 cm (4 ft 6 in). Fille de 10 ans : env. 138 cm (4 ft 6 in). Hommes adultes (États-Unis, 20 ans et +, 2021-2023) : 175,0 cm (5 ft 8,9 in). Femmes adultes : 161,3 cm (5 ft 3,5 in). Retrouvez l'ensemble des données dans le Calculateur de Percentiles Taille/Poids."
          }
        },
        {
          "@type": "Question",
          "name": "Un écart de 2 pouces (5 cm) est-il important ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Deux pouces correspondent à 5,1 cm, soit environ 3 % de la taille d'un homme américain moyen de 5'9\" (175,3 cm). Côte à côte, la ligne des yeux de la personne la plus grande se situe environ 2 pouces plus haut, soit la largeur d'une carte bancaire."
          }
        },
        {
          "@type": "Question",
          "name": "De combien 5'10\" est-il plus grand que 5'7\" ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "5'10\" dépasse 5'7\" de 3 pouces (7,6 cm), soit 4,5 % de plus. En centimètres, cela représente 177,8 cm contre 170,2 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Comment convertir des cm en pieds et pouces ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Divisez les centimètres par 2,54 pour obtenir les pouces, puis divisez par 12 pour les pieds. 169 cm font 66,5 pouces, soit 5 ft 6,5 in. Dans l'autre sens, multipliez le total de pouces par 2,54 : 5'1\" correspond à 61 pouces, soit 154,9 cm."
          }
        }
      ]
    }
  ]
};
