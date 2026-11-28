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
      "@id": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator",
      "name": "Calcular peso ideal: calculadora para hombres y mujeres",
      "description": "Calcula tu peso ideal en kg con las fórmulas de Devine, Robinson, Miller y Hamwi. Incluye peso corporal ajustado para hombres y mujeres.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator#breadcrumb",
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
          "name": "Calculadora de peso ideal"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator#tool",
      "name": "Calculadora de peso ideal",
      "url": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator",
      "description": "Calcula tu peso ideal en kg con las fórmulas de Devine, Robinson, Miller y Hamwi. Incluye peso corporal ajustado para hombres y mujeres.",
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
      "@id": "https://heightcomparisoncalculator.com/es/ideal-body-weight-calculator#faq",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cuál es la definición de peso corporal ideal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El Peso Corporal Ideal (IBW) es una estimación clínica del rango de peso asociado con el menor riesgo de enfermedades crónicas y los mejores resultados generales de salud para una estatura y sexo específicos. Se desarrolló inicialmente para estandarizar la dosificación farmacológica, pero hoy se emplea ampliamente en ámbitos de salud y bienestar."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué tan precisas son las fórmulas de cálculo del peso corporal ideal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Son estimaciones estadísticas útiles, pero con limitaciones importantes. Las fórmulas de IBW no distinguen entre masa muscular y grasa corporal. Un deportista con gran musculatura puede pesar más que su peso \"ideal\" y gozar de una salud óptima. Deben utilizarse como uno de varios indicadores de salud, nunca como la última palabra sobre su bienestar."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la diferencia entre las fórmulas de Devine, Robinson y Hamwi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La fórmula de Devine es la más utilizada en entornos médicos. Robinson desarrolló un modelo ligeramente más bajo orientado a personas de gran estatura. Hamwi es una fórmula más tradicional frecuentemente aplicada en asesoría nutricional. La mayoría de las personas obtienen el resultado más representativo analizando el rango promedio que arrojan las tres."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es el cálculo del peso corporal ideal mejor que el IMC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ninguno es perfecto. El IMC proporciona una categoría (bajo peso, normal, etc.), mientras que el IBW ofrece un valor de peso específico. El IBW suele ser más intuitivo para el usuario, pero al igual que el IMC, no puede evaluar la composición corporal (proporción entre músculo y grasa)."
          }
        }
      ]
    }
  ]
};
