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
      "@id": "https://heightcomparisoncalculator.com/de/height-predictor#webpage",
      "url": "https://heightcomparisoncalculator.com/de/height-predictor",
      "name": "Größenrechner Kind: Wie groß wird mein Kind?",
      "description": "Voraussichtliche Endgröße eines Kindes berechnen: mit der Khamis-Roche-Methode und der Zielgröße aus den Elterngrößen. Kostenlos und ohne Anmeldung.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de/height-predictor#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de/height-predictor#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/de/height-predictor#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de/height-predictor#breadcrumb",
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
          "name": "Größenrechner: Endgröße eines Kindes berechnen"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/de/height-predictor#tool",
      "name": "Größenrechner: Endgröße eines Kindes berechnen",
      "url": "https://heightcomparisoncalculator.com/de/height-predictor",
      "description": "Voraussichtliche Endgröße eines Kindes berechnen: mit der Khamis-Roche-Methode und der Zielgröße aus den Elterngrößen. Kostenlos und ohne Anmeldung.",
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
      "@id": "https://heightcomparisoncalculator.com/de/height-predictor#faq",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Wie groß werde ich?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ihre Erwachsenengröße hängt hauptsächlich von der Größe Ihrer Eltern und Ihrem Wachstumsverlauf ab. Nutzen Sie den obigen Größenrechner. Geben Sie Ihr aktuelles Alter, Ihre Größe, Ihr Gewicht und die Größe Ihrer Eltern ein, um eine vorhergesagte Größenspanne basierend auf dem Khamis-Roche-Wachstumsmodell zu erhalten. Wenn Sie bereits 18 Jahre oder älter sind, haben sich Ihre Wachstumsfugen geschlossen und Ihre Erwachsenengröße steht fest."
          }
        },
        {
          "@type": "Question",
          "name": "Wie groß wird mein Sohn?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Geben Sie Alter, aktuelle Größe, Gewicht und die Größe beider Elternteile Ihres Sohnes in den obigen Khamis-Roche-Rechner ein. Die meisten Jungen hören zwischen 16 und 18 Jahren auf zu wachsen. Die Mid-Parental Height Formula bietet ebenfalls eine grobe Schätzung: (Größe des Vaters + Größe der Mutter + 13 cm bzw. 5 Zoll) ÷ 2."
          }
        },
        {
          "@type": "Question",
          "name": "Ist ein Größenrechner genau?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die Khamis-Roche-Methode (die in diesem Rechner verwendet wird) ist einer der genauesten nicht-klinischen Größenprädiktoren überhaupt. In der Originalstudie lagen 9 von 10 Vorhersagen innerhalb von 2,1 Zoll (5,3 cm) bei Jungen und 1,7 Zoll (4,3 cm) bei Mädchen. Die Genauigkeit steigt, wenn das Kind älter als 4 Jahre ist, die Messungen präzise sind und die Angaben zur Elterngröße korrekt sind. Die Ergebnisse stellen immer einen Bereich dar, keinen garantierten Wert."
          }
        },
        {
          "@type": "Question",
          "name": "Ist ein Größenrechner zu 100 % genau?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Jede Größenvorhersage liefert einen wahrscheinlichen Bereich, da Gene, Pubertätszeitpunkt und Gesundheit das Ergebnis beeinflussen. Khamis-Roche ist die genaueste Methode ohne Röntgenaufnahme, bei der 9 von 10 Vorhersagen innerhalb von 2,1 Zoll bei Jungen und 1,7 Zoll bei Mädchen liegen. Ein Knochenalter-Röntgenbild ist genauer und wird von Ärzten bei Verdacht auf Wachstumsstörungen angeordnet."
          }
        },
        {
          "@type": "Question",
          "name": "Kann die Größe der Eltern meine Größe vorhersagen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Ererbte Gene erklären etwa 80 % der Größenunterschiede zwischen Menschen, und die Größe der Eltern ist der beste alltägliche Maßstab für diese Gene. Die Mid-Parental-Formel liefert eine grobe Schätzung allein anhand dieser Daten. Die Kombination der Elterngröße mit den aktuellen Körpermaßen des Kindes (Alter, Größe, Gewicht) über das Khamis-Roche-Modell führt jedoch zu deutlich genaueren Ergebnissen."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich die Größe meines Babys vorhersagen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Verwenden Sie für Babys und Kleinkinder den obigen Rechner für die mittlere Elternhöhe. Er benötigt lediglich die Größe von Mutter und Vater. Dies liefert eine grobe Schätzung der Größenreichweite. Beachten Sie, dass die Genauigkeit bei Babys geringer ist als bei älteren Kindern, da noch keine aktuellen Wachstumsdaten einfließen. Sobald Ihr Kind 2 Jahre alt wird, bietet die 2-Jahres-Verdopplungsregel einen zweiten schnellen Check."
          }
        },
        {
          "@type": "Question",
          "name": "Wie groß sollte mein Kind in seinem Alter sein?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nutzen Sie den obigen Bereich mit den Wachstumskurven, um den durchschnittlichen Größenbereich nach Alter für Jungen und Mädchen einzusehen. Die 50. Perzentile stellt die mittlere Körpergröße dar. Gesunde Kinder liegen typischerweise zwischen der 3. und 97. Perzentile. Wenn Ihr Kind dauerhaft über oder unter diesem Bereich liegt, besprechen Sie dies mit Ihrem Kinderarzt."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist die genaueste Methode zur Größenvorhersage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die insgesamt genaueste Methode ist die Knochenalterbestimmung (Handgelenksröntgen), die von Ärzten klinisch angewandt wird. Für die nicht-klinische Vorhersage ist die Khamis-Roche-Methode die präziseste verfügbare Methode. Sie nutzt Alter, Größe, Gewicht und Elterngröße, wobei 9 von 10 Vorhersagen innerhalb von 2,1 Zoll (5,3 cm) bei Jungen und 1,7 Zoll (4,3 cm) bei Mädchen liegen. Dies ist die Methode, die im Rechner auf dieser Seite zum Einsatz kommt."
          }
        }
      ]
    }
  ]
};
