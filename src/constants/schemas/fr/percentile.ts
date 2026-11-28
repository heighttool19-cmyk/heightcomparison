export const PERCENTILE_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator",
      "name": "Courbe de croissance : percentile de taille et poids enfant",
      "description": "Calculez le percentile de taille et de poids des bébés, enfants et adultes selon les courbes de croissance de l'OMS et des CDC.",
      "inLanguage": "fr",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator#breadcrumb",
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
          "name": "Courbe de croissance et percentile de taille et de poids"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator#tool",
      "name": "Courbe de croissance et percentile de taille et de poids",
      "url": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator",
      "description": "Calculez le percentile de taille et de poids des bébés, enfants et adultes selon les courbes de croissance de l'OMS et des CDC.",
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
      "@id": "https://heightcomparisoncalculator.com/fr/height-weight-percentile-calculator#faq",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Que signifie être au 50e percentile ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Être au 50e percentile signifie que votre mesure se situe exactement sur la médiane de la population de référence. Exactement la moitié des personnes de même âge et sexe sont plus grandes ou plus lourdes, et l'autre moitié plus petites ou légères."
          }
        },
        {
          "@type": "Question",
          "name": "Est-ce un problème d'avoir un percentile bas (par exemple le 10e percentile) ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pas nécessairement. La variabilité génétique normale fait que certaines personnes sont naturellement plus petites. Si un enfant suit régulièrement le couloir du 10e percentile et que ses parents sont de petite taille, c'est généralement une croissance tout à fait harmonieuse (petite taille constitutionnelle)."
          }
        },
        {
          "@type": "Question",
          "name": "Quand faut-il s'inquiéter de la courbe de croissance d'un enfant ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Il est recommandé de consulter si l'enfant change brusquement de couloir centile (par exemple en passant du 65e au 20e percentile en quelques mois), si sa taille stagne sous le 3e percentile ou s'il existe une discordance majeure entre la courbe de taille et celle de poids."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle différence y a-t-il entre les courbes de l'OMS et celles des CDC ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Les normes de l'OMS (2006) décrivent la croissance optimale dans des conditions de vie favorables et constituent la référence pour les enfants de 0 à 2 ans. Les tables des CDC (2000) décrivent la population américaine et sont le standard d'usage pour les 2 à 20 ans."
          }
        },
        {
          "@type": "Question",
          "name": "Le percentile d'un enfant peut-il évoluer avec l'âge ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui, en particulier au cours de la petite enfance et lors de la puberté. Les enfants n'entament pas leur puberté au même âge : les pubertés précoces connaissent leur poussée plus tôt, tandis que les enfants à maturation plus tardive rattrapent leur retard par la suite."
          }
        }
      ]
    }
  ]
};
