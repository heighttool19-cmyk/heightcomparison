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
      "@id": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator",
      "name": "Perzentile-Rechner: Größe & Gewicht bei Kindern und Babys",
      "description": "Perzentile für Größe und Gewicht berechnen: für Babys, Kinder und Erwachsene nach WHO- und CDC-Daten, mit Perzentilkurve zum Vergleich.",
      "inLanguage": "de",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator#breadcrumb",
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
          "name": "Perzentile-Rechner für Größe und Gewicht"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator#tool",
      "name": "Perzentile-Rechner für Größe und Gewicht",
      "url": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator",
      "description": "Perzentile für Größe und Gewicht berechnen: für Babys, Kinder und Erwachsene nach WHO- und CDC-Daten, mit Perzentilkurve zum Vergleich.",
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
      "@id": "https://heightcomparisoncalculator.com/de/height-weight-percentile-calculator#faq",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Was ist ein guter Größenperzentilwert?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Es gibt keinen einzelnen guten Perzentilwert. Der Durchschnittsbereich in einem Größenperzentil-Rechner reicht vom 25. bis zum 75. Perzentil, und die meisten Menschen liegen irgendwo in dieser Bandbreite. Wichtiger ist, ob Ihr Perzentil im Zeitverlauf konstant bleibt und zum typischen Größenmuster Ihrer Familie passt."
          }
        },
        {
          "@type": "Question",
          "name": "Wie genau ist ein Größenperzentil-Rechner?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ein Perzentil-Größenrechner ist nur so genau wie die eingegebenen Messwerte. Die zugrunde liegenden Referenzdaten stammen aus großen, national repräsentativen Datensätzen der CDC und WHO. Die Genauigkeit verbessert sich, wenn Sie bei Kindern das Alter in Monaten statt in Jahren angeben und wenn die Körpergröße ohne Schuhe gemessen wird — stehend bei älteren Kindern und liegend bei Säuglingen."
          }
        },
        {
          "@type": "Question",
          "name": "Können Erwachsene ihr Größenperzentil berechnen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Der Größenperzentil-Rechner für Erwachsene vergleicht Ihre Körpergröße mit einer Bevölkerungsverteilung statt mit einer Wachstumskurve. Der Größenperzentil-Rechner für Erwachsene nutzt NHANES-Umfragedaten, um Ihre Körpergröße innerhalb der Verteilung für Personen desselben Geschlechts einzuordnen. Der Größenperzentil-Rechner für Männer verwendet männerspezifische Daten für einen präzisen Vergleich mit der erwachsenen männlichen Bevölkerung."
          }
        },
        {
          "@type": "Question",
          "name": "Haben Jungen und Mädchen unterschiedliche Wachstumsperzentile?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Der Größenperzentil-Rechner für Mädchen und der Größenperzentil-Rechner für Jungen verwenden jeweils getrennte CDC-Referenzkurven, da sich die Wachstumsmuster von männlichen und weiblichen Kindern nach der frühen Kindheit unterscheiden. Mädchen wachsen in der frühen Adoleszenz schneller, Jungen holen später auf. Die Eingabe des falschen Geschlechts führt zu einem deutlich ungenauen Ergebnis."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist der Unterschied zwischen WHO- und CDC-Wachstumskurven?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die WHO Child Growth Standards decken das Alter von 0 bis 2 Jahren ab und basieren auf Daten aus sechs Ländern, konzipiert als internationale Referenz für optimales Wachstum. CDC-Wachstumskurven decken das Alter von 2 bis 20 Jahren ab und basieren auf US-Bevölkerungsdaten, wodurch sie zur Standardreferenz für die klinische Anwendung in den Vereinigten Staaten werden. Dieser Rechner verwendet WHO-Daten für Säuglinge und CDC-Daten ab einem Alter von 2 Jahren."
          }
        }
      ]
    }
  ]
};
