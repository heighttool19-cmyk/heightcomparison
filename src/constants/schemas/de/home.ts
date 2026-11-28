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
      "@id": "https://heightcomparisoncalculator.com/de#webpage",
      "url": "https://heightcomparisoncalculator.com/de",
      "name": "Größenvergleich: Körpergröße online vergleichen & Diagramm",
      "description": "Größenvergleich online: Körpergrößen von Personen, Stars, Anime-Figuren und Objekten maßstabsgetreu nebeneinander vergleichen. Kostenlos, ohne Anmeldung.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de#tool"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://heightcomparisoncalculator.com/height-comparison-chart-example.png",
        "width": 1200,
        "height": 630
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/de#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Startseite",
          "item": "https://heightcomparisoncalculator.com/de"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/de#tool",
      "name": "Height Comparison Calculator",
      "url": "https://heightcomparisoncalculator.com/de",
      "description": "Größenvergleich online: Körpergrößen von Personen, Stars, Anime-Figuren und Objekten maßstabsgetreu nebeneinander vergleichen. Kostenlos, ohne Anmeldung.",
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
      "@id": "https://heightcomparisoncalculator.com/de#faq",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Wie vergleiche ich die Größe zweier Personen nebeneinander?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Klicke auf Person hinzufügen, gib Namen und Größe in cm oder ft/in ein und wähle eine Farbe. Füge eine zweite Person genauso hinzu. Das Größendiagramm wird sofort im exakten Maßstab aktualisiert. Du kannst auch die Promi-Datenbank oder fiktive Charaktere nach vorbereiteten Größen durchsuchen."
          }
        },
        {
          "@type": "Question",
          "name": "Wie berechnet das Diagramm die Proportionen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das Diagramm verwendet eine mathematische Verhältnis-Engine. Wenn Person A 170 cm und Person B 185 cm groß ist, wird der zweite Balken exakt mit dem 1,09-Fachen des ersten gezeichnet. Die Balken basieren exakt auf deinen Eingaben ohne Rundungsverfälschung."
          }
        },
        {
          "@type": "Question",
          "name": "Wie viele Personen kann ich zu einem Vergleich hinzufügen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Es gibt keine Begrenzung. Füge so viele Personen, Prominente, fiktive Figuren und reale Objekte hinzu, wie du möchtest. Alle teilen sich ein gemeinsames proportionales Diagramm, das sich automatisch anpasst."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist der Unterschied zwischen diesem Tool und dem Größenunterschied-Rechner?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dieses Größenvergleichstool erstellt ein visuelles Diagramm im echten Maßstab für alle Subjekte. Der Größenunterschied-Rechner ermittelt die exakte Differenz zweier Größen in cm, Zoll und Prozent."
          }
        },
        {
          "@type": "Question",
          "name": "Wer ist die größte Person der Welt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die größte lebende Person ist Sultan Kösen aus der Türkei mit 251 cm (8 ft 2,8 in), gemessen von Guinness World Records im Jahr 2011. Die größte jemals gemessene Person war Robert Wadlow aus den USA mit 272 cm (8 ft 11,1 in)."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist die durchschnittliche Größe nach Alter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Wichtige US-Richtwerte aus CDC-Daten: 4-jähriger Junge: ca. 103 cm (3 ft 4 in). 10-jähriger Junge: ca. 138 cm (4 ft 6 in). 10-jähriges Mädchen: ca. 138 cm (4 ft 6 in). Erwachsene Männer (US, ab 20, 2021 bis 2023): 175,0 cm (5 ft 8,9 in). Erwachsene Frauen (US, ab 20, 2021 bis 2023): 161,3 cm (5 ft 3,5 in). Weitere Tabellen findest du im Größen-Gewichts-Perzentilen-Rechner."
          }
        },
        {
          "@type": "Question",
          "name": "Sind 2 Zoll ein großer Größenunterschied?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Zwei Zoll entsprechen 5,1 cm, etwa 3 % der durchschnittlichen Größe eines US-Mannes von 5'9\" (175,3 cm). Nebeneinander liegt die Augenlinie der größeren Person etwa 2 Zoll höher – ungefähr die kurze Kante einer Kreditkarte."
          }
        },
        {
          "@type": "Question",
          "name": "Wie viel größer ist 5'10\" als 5'7\"?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "5'10\" ist 3 Zoll (7,6 cm) größer als 5'7\", was einem Unterschied von 4,5 % entspricht. In Zentimetern sind das 177,8 cm im Vergleich zu 170,2 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Wie rechne ich cm in Fuß und Zoll um?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Teile Zentimeter durch 2,54 für Zoll und teile dann durch 12 für Fuß. 169 cm sind 66,5 Zoll oder 5 ft 6,5 in. Umgekehrt multiplizierst du Gesamtzoll mit 2,54: 5'1\" sind 61 Zoll oder 154,9 cm."
          }
        }
      ]
    }
  ]
};
