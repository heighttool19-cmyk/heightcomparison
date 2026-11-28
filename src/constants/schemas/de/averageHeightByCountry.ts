export const AVERAGE_HEIGHT_BY_COUNTRY_SCHEMA = {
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
      "@id": "https://heightcomparisoncalculator.com/de/average-height-by-country#webpage",
      "url": "https://heightcomparisoncalculator.com/de/average-height-by-country",
      "name": "Durchschnittsgröße: Deutschland & weltweit nach Ländern",
      "description": "Durchschnittsgröße von Männern und Frauen in Deutschland und 45 weiteren Ländern: sortierbare Tabelle, Weltrangliste und Diagramme mit Quellen.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de/average-height-by-country#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de/average-height-by-country#dataset"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/de/average-height-by-country#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de/average-height-by-country#breadcrumb",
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
          "name": "Durchschnittsgröße nach Ländern: Männer und Frauen weltweit"
        }
      ]
    },
    {
      "@type": "Dataset",
      "@id": "https://heightcomparisoncalculator.com/de/average-height-by-country#dataset",
      "name": "Durchschnittsgröße nach Ländern: Männer und Frauen weltweit",
      "description": "Durchschnittsgröße von Männern und Frauen in Deutschland und 45 weiteren Ländern: sortierbare Tabelle, Weltrangliste und Diagramme mit Quellen.",
      "url": "https://heightcomparisoncalculator.com/de/average-height-by-country",
      "inLanguage": "de",
      "variableMeasured": [
        "Durchschnittsgröße Männer",
        "Durchschnittsgröße Frauen"
      ],
      "measurementTechnique": "Population height survey",
      "isAccessibleForFree": true,
      "creator": [
        {
          "@type": "Organization",
          "name": "NCD Risk Factor Collaboration",
          "alternateName": "NCD-RisC",
          "url": "https://www.ncdrisc.org/"
        }
      ],
      "publisher": {
        "@id": "https://heightcomparisoncalculator.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://heightcomparisoncalculator.com/de/average-height-by-country#faq",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Wie groß sind Männer im weltweiten Durchschnitt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die globale Durchschnittsgröße für erwachsene Männer beträgt etwa 171 cm (5'7\"). Dieser gewichtete Wert stammt aus Daten der NCD Risk Factor Collaboration und der WHO. Er wird durch die großen Bevölkerungen Süd- und Südostasiens nach unten gezogen, wo die Durchschnittswerte zwischen 160 und 168 cm liegen. Männer in einkommensstarken europäischen Ländern sind im Durchschnitt deutlich größer, oft 178 bis 184 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Wie groß ist eine Frau im weltweiten Durchschnitt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die globale Durchschnittsgröße für erwachsene Frauen beträgt etwa 159 cm (5'3\"). Niederländische und montenegrinische Frauen sind im Durchschnitt etwa 170 cm groß. Frauen in Guatemala und auf den Philippinen sind im Durchschnitt eher 149 bis 150 cm groß. Die meisten Frauen in westlichen Ländern liegen zwischen 162 und 168 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Welches Land hat die größten Menschen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die Niederlande belegen in den meisten aktuellen Datensätzen sowohl bei Männern als auch bei Frauen den Spitzenplatz. Niederländische Männer sind im Durchschnitt 183,8 cm groß (etwa 6'0\") und niederländische Frauen 170,4 cm (5'7\"). Montenegro und Estland folgen dicht dahinter. Die Niederlande halten diese Position seit mehreren Jahrzehnten, was auf milchreiche Ernährung, ein starkes öffentliches Gesundheitssystem und genetische Faktoren in der Bevölkerung zurückgeführt wird."
          }
        },
        {
          "@type": "Question",
          "name": "Ist die durchschnittliche menschliche Körpergröße im Laufe der Zeit gestiegen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja, deutlich. Die Durchschnittsgröße ist in fast allen Ländern in den letzten 150 Jahren stark gestiegen, angetrieben durch Verbesserungen bei Ernährung, sanitären Einrichtungen, Impfungen und Gesundheitsversorgung. Die dramatischsten jüngsten Zuwächse fanden in Ostasien statt: Südkoreanische Männer gewannen über zwei Generationen nach der raschen wirtschaftlichen Entwicklung rund 6 cm hinzu. Die Zuwächse in Westeuropa stagnieren seit den 1980er-Jahren weitgehend."
          }
        },
        {
          "@type": "Question",
          "name": "Welches ist das kleinste Land der Welt nach Durchschnittsgröße?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Timor-Leste verzeichnet weltweit den niedrigsten kombinierten Durchschnitt, mit Männern im Durchschnitt von 159,8 cm und Frauen von 152,3 cm. Guatemala und Laos folgen dicht dahinter. Diese niedrigen Durchschnittswerte spiegeln historische Ernährungseinschränkungen und einen eingeschränkten Zugang zur Gesundheitsversorgung wider, nicht genetische Grenzen des Wachstumspotenzials."
          }
        }
      ]
    }
  ]
};
