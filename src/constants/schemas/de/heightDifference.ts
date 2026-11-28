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
      "@id": "https://heightcomparisoncalculator.com/de/height-difference-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/de/height-difference-calculator",
      "name": "Größenunterschied berechnen: Rechner für Paare & Tabelle",
      "description": "Größenunterschied zwischen zwei Personen in cm, Zoll und Prozent berechnen. Mit Rechner für Paare und Tabelle typischer Größenunterschiede.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de/height-difference-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de/height-difference-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/de/height-difference-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de/height-difference-calculator#breadcrumb",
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
          "name": "Größenunterschied-Rechner"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/de/height-difference-calculator#tool",
      "name": "Größenunterschied-Rechner",
      "url": "https://heightcomparisoncalculator.com/de/height-difference-calculator",
      "description": "Größenunterschied zwischen zwei Personen in cm, Zoll und Prozent berechnen. Mit Rechner für Paare und Tabelle typischer Größenunterschiede.",
      "inLanguage": "de",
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
      "@id": "https://heightcomparisoncalculator.com/de/height-difference-calculator#faq",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Was ist ein normaler Größenunterschied zwischen Paaren?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Es gibt keinen festen Standardwert. In einer groß angelegten britischen Studie mit 12.502 Paaren war der Mann im Durchschnitt 14,1 cm (5,6 Zoll) größer. Rund 42 % der Paare wiesen einen Abstand zwischen 10 und 20 cm auf. Der Paar-Rechner visualisiert jede beliebige Kombination."
          }
        },
        {
          "@type": "Question",
          "name": "Wie berechnet man den Größenunterschied?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Subtrahieren Sie die kleinere von der größeren Körpergröße: Unterschied = Größere Person − Kleinere Person. Bei 180 cm und 165 cm beträgt die Differenz 15 cm. Für den Prozentsatz teilt man 15 durch 180 und multipliziert mit 100 (8,3 %)."
          }
        },
        {
          "@type": "Question",
          "name": "Zeigt der Rechner auch die prozentuale Differenz an?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Der Rechner gibt sowohl die Spanne in cm/Zoll als auch den prozentualen Unterschied bezogen auf die größere Person an und aktualisiert beide Angaben in Echtzeit."
          }
        },
        {
          "@type": "Question",
          "name": "Ist \"Prozent größer\" identisch mit \"Prozent kleiner\"?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. \"Prozent kleiner\" teilt die Differenz durch die größere Körpergröße (15 ÷ 180 = 8,3 %). \"Prozent größer\" teilt durch die kleinere Körpergröße (15 ÷ 165 = 9,1 %). Beide Zahlen beschreiben denselben Abstand von 15 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Maßeinheiten können verwendet werden?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Der Rechner verarbeitet Zentimeter sowie Fuß und Zoll. Ein Umschalten der Einheit rechnet sowohl die Eingaben als auch die Ausgabe nahtlos um."
          }
        }
      ]
    }
  ]
};
