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
      "@id": "https://heightcomparisoncalculator.com/es/height-difference-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/es/height-difference-calculator",
      "name": "Calculadora de diferencia de altura y estatura en pareja",
      "description": "Calcula la diferencia de altura entre dos personas en cm, pulgadas y porcentaje. Incluye comparación de estatura en pareja y tabla de diferencias.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es/height-difference-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/es/height-difference-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/es/height-difference-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es/height-difference-calculator#breadcrumb",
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
          "name": "Calculadora de diferencia de altura"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/es/height-difference-calculator#tool",
      "name": "Calculadora de diferencia de altura",
      "url": "https://heightcomparisoncalculator.com/es/height-difference-calculator",
      "description": "Calcula la diferencia de altura entre dos personas en cm, pulgadas y porcentaje. Incluye comparación de estatura en pareja y tabla de diferencias.",
      "inLanguage": "es",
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
      "@id": "https://heightcomparisoncalculator.com/es/height-difference-calculator#faq",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cuál es la diferencia de altura normal entre parejas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No existe una medida fija. En un amplio estudio británico con 12.502 parejas, el hombre era en promedio 14,1 cm (5,6 pulgadas) más alto. Aproximadamente el 42% de las parejas presentaban una diferencia de entre 10 y 20 cm. Nuestra calculadora permite visualizar cualquier combinación."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo se calcula la diferencia de altura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Resta la estatura menor de la mayor: Diferencia de Altura = Estatura Mayor − Estatura Menor. Para 180 cm y 165 cm, la diferencia es de 15 cm. Para obtener el porcentaje, divide 15 entre 180 y multiplica por 100 (8,3%)."
          }
        },
        {
          "@type": "Question",
          "name": "¿Muestra la calculadora la diferencia porcentual?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Muestra tanto la distancia en cm y pulgadas como la diferencia porcentual respecto a la persona más alta, actualizando ambos valores en directo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es lo mismo \"porcentaje más alto\" que \"porcentaje más bajo\"?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. \"Porcentaje más bajo\" divide la diferencia entre la altura mayor (15 ÷ 180 = 8,3%). \"Porcentaje más alto\" divide entre la altura menor (15 ÷ 165 = 9,1%). Ambos porcentajes describen la misma diferencia de 15 cm."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué unidades de medida se pueden utilizar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La calculadora admite centímetros, así como pies y pulgadas. Cambiar de unidad convierte al instante tanto los datos introducidos como los resultados."
          }
        }
      ]
    }
  ]
};
