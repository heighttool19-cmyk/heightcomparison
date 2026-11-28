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
      "@id": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator",
      "name": "Calculadora de percentiles de peso y talla (OMS y CDC)",
      "description": "Calcula el percentil de peso y talla de bebés, niños y adultos con datos de la OMS y los CDC, y compáralo con las curvas de crecimiento.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://heightcomparisoncalculator.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Calculadora de percentiles de peso y talla"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator#tool",
      "name": "Calculadora de percentiles de peso y talla",
      "url": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator",
      "description": "Calcula el percentil de peso y talla de bebés, niños y adultos con datos de la OMS y los CDC, y compáralo con las curvas de crecimiento.",
      "inLanguage": "es",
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
      "@id": "https://heightcomparisoncalculator.com/es/height-weight-percentile-calculator#faq",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué significa situarse en el percentil 50?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Estar en el percentil 50 significa que su medida se encuentra exactamente en la mediana del grupo poblacional de referencia. La mitad de las personas de su misma edad y sexo miden o pesan más que usted, y la otra mitad miden o pesan menos."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es malo tener un percentil de estatura bajo (por ejemplo, el percentil 10)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No necesariamente. La variabilidad genética natural hace que haya personas más altas y más bajas. Si un niño crece de manera constante a lo largo del percentil 10 y sus progenitores son de baja estatura, suele tratarse de un crecimiento completamente normal (talla baja familiar)."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuándo debería consultar al pediatra por los percentiles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Conviene consultar si un niño cambia bruscamente de canal percentilar (por ejemplo, descendiendo del percentil 60 al percentil 15 en pocos meses), si su estatura se sitúa de forma constante por debajo del percentil 3 o si existe una gran discrepancia entre su percentil de talla y de peso."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la diferencia entre las tablas de la OMS y las de los CDC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Los patrones de la OMS (2006) reflejan cómo crecen los niños en condiciones ideales y son el estándar recomendado para niños de 0 a 2 años. Las tablas de los CDC (2000) describen el crecimiento en Estados Unidos y son la referencia habitual para edades de 2 a 20 años."
          }
        },
        {
          "@type": "Question",
          "name": "¿Pueden cambiar los percentiles de un niño a medida que crece?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí, especialmente durante la infancia temprana y la pubertad. No todos los niños maduran al mismo tiempo: los maduradores tempranos tienen su estirón antes y aumentan de percentil temporalmente, mientras que los maduradores tardíos recuperan terreno más adelante."
          }
        }
      ]
    }
  ]
};
