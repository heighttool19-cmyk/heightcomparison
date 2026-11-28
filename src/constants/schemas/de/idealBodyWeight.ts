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
      "@id": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator",
      "name": "Idealgewicht berechnen: Rechner für Männer & Frauen",
      "description": "Idealgewicht in kg berechnen nach Devine, Robinson, Miller und Hamwi. Inklusive angepasstem Körpergewicht für Männer und Frauen.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator#breadcrumb",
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
          "name": "Idealgewicht-Rechner"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator#tool",
      "name": "Idealgewicht-Rechner",
      "url": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator",
      "description": "Idealgewicht in kg berechnen nach Devine, Robinson, Miller und Hamwi. Inklusive angepasstem Körpergewicht für Männer und Frauen.",
      "inLanguage": "de",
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
      "@id": "https://heightcomparisoncalculator.com/de/ideal-body-weight-calculator#faq",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Wie lautet die Definition des Idealgewichts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Idealgewicht (IBW) ist eine klinische Schätzung des Gewichtsbereichs, der mit dem geringsten Risiko chronischer Erkrankungen und den besten allgemeinen Gesundheitsergebnissen für eine bestimmte Körpergröße und ein bestimmtes Geschlecht verbunden ist. Es wurde ursprünglich zur Standardisierung der Medikamentendosierung entwickelt, wird heute jedoch breiter im Gesundheits- und Fitnessbereich eingesetzt."
          }
        },
        {
          "@type": "Question",
          "name": "Wie genau sind Formeln zur Berechnung des Idealgewichts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sie sind nützliche statistische Schätzungen, haben aber deutliche Einschränkungen. IBW-Formeln unterscheiden nicht zwischen Muskelmasse und Körperfett. Ein sehr muskulöser Athlet könnte mehr wiegen als sein „ideales“ Gewicht und dabei äußerst gesund sein. Sie sollten als einer von vielen Gesundheitsindikatoren betrachtet werden, nicht als abschließendes Urteil über Ihren Gesundheitszustand."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist der Unterschied zwischen den Formeln von Devine, Robinson und Hamwi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die Devine-Formel ist im medizinischen Bereich am weitesten verbreitet. Robinson entwickelte ein etwas schlankeres Modell speziell für größere Personen. Hamwi ist eine traditionellere Formel, die häufig in der Ernährungsberatung verwendet wird. Die meisten Menschen finden das beste Ergebnis, indem sie sich den Durchschnittsbereich aller drei Formeln ansehen."
          }
        },
        {
          "@type": "Question",
          "name": "Ist die Berechnung des Idealgewichts besser als der BMI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Keine der beiden Methoden ist perfekt. Der BMI liefert eine Kategorie (Untergewicht, normal usw.), während das IBW ein konkretes Zielgewicht liefert. Das IBW ist für Einzelpersonen oft intuitiver, kann aber wie der BMI die Körperzusammensetzung (Verhältnis von Muskeln zu Fett) nicht berücksichtigen."
          }
        }
      ]
    }
  ]
};
