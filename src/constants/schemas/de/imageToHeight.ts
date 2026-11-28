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
      "@id": "https://heightcomparisoncalculator.com/de/image-to-height#webpage",
      "url": "https://heightcomparisoncalculator.com/de/image-to-height",
      "name": "Körpergröße messen ohne Maßband: per Foto berechnen",
      "description": "Körpergröße ohne Maßband messen: Foto mit Referenzobjekt hochladen und die Größe auf 1–2 cm genau berechnen. Kostenlos im Browser.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de/image-to-height#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de/image-to-height#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/de/image-to-height#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de/image-to-height#breadcrumb",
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
          "name": "Körpergröße per Foto messen, ganz ohne Maßband"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/de/image-to-height#tool",
      "name": "Körpergröße per Foto messen, ganz ohne Maßband",
      "url": "https://heightcomparisoncalculator.com/de/image-to-height",
      "description": "Körpergröße ohne Maßband messen: Foto mit Referenzobjekt hochladen und die Größe auf 1–2 cm genau berechnen. Kostenlos im Browser.",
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
      "@id": "https://heightcomparisoncalculator.com/de/image-to-height#faq",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Wie genau ist die Höhenmessung anhand eines Fotos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das hängt von der Aufnahme ab. In unserem Test mit 14 gerenderten Szenen maß ein waagerechtes Handy bei einer Person an der Wand neben der Tür die Größe exakt. Eine Neigung von 10° bis 20° führte zu 2 bis 6 cm Abweichung, und 30 cm vor der Tür zu stehen ergab 16 cm Verfälschung. Auf einem Smartphone-Display führt bereits ein verfehltes Pixel an der Türkante zu etwa 1 cm Fehler. Bei guten Bedingungen liegen die Werte verlässlich innerhalb von 1 bis 2 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Welches Objekt eignet sich am besten zur Kalibrierung?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ein DIN-A4-Blatt (29,7 cm lang) oder eine Standard-Kreditkarte (8,56 cm breit) funktionieren weltweit, da internationale ISO-Normen ihre Maße festlegen. Eine Zimmertür (oft 200–203 cm) ist ideal für Ganzkörperaufnahmen, sollte jedoch vorab einmal nachgemessen werden. Je größer das Referenzobjekt, desto unempfindlicher ist die Messung gegen Antippfehler."
          }
        },
        {
          "@type": "Question",
          "name": "Wird mein Foto hochgeladen oder gespeichert?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Das Tool arbeitet vollständig clientseitig in deinem Browser. Dein Foto verlässt dein Endgerät zu keinem Zeitpunkt."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich die Größe einer anderen Person auf einem Foto messen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Lade einfach ein Foto hoch, auf dem die Person neben einem Objekt bekannter Größe steht, kalibriere das Objekt, ziehe die Linie und lies das Ergebnis ab. Die Person muss nicht anwesend sein."
          }
        },
        {
          "@type": "Question",
          "name": "Funktioniert das auch bei Prominenten?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja, sofern das Foto sie neben einer Tür oder einem bekannten Referenzobjekt zeigt. Fotos aus ungewöhnlichen Winkeln liefern jedoch ungenauere Schätzungen."
          }
        },
        {
          "@type": "Question",
          "name": "Warum bin ich morgens größer als abends?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die Bandscheiben der Wirbelsäule werden über den Tag durch das Körpergewicht zusammengedrückt. Dieser Effekt reduziert die Körpergröße zwischen morgens und abends um bis zu einen Zentimeter."
          }
        },
        {
          "@type": "Question",
          "name": "Brauche ich ein Benutzerkonto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Das Tool ist komplett kostenfrei, erfordert keine Anmeldung und funktioniert auf jedem internetfähigen Gerät."
          }
        }
      ]
    }
  ]
};
