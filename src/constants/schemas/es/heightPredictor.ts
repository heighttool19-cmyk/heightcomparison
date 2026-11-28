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
      "@id": "https://heightcomparisoncalculator.com/es/height-predictor#webpage",
      "url": "https://heightcomparisoncalculator.com/es/height-predictor",
      "name": "Calculadora de altura: ¿cuánto medirá mi hijo?",
      "description": "Calcula la estatura adulta de tu hijo con el método Khamis-Roche y la talla diana de los padres. Calculadora de altura gratis y sin registro.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es/height-predictor#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/es/height-predictor#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/es/height-predictor#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es/height-predictor#breadcrumb",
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
          "name": "Calculadora de altura: cuánto medirá tu hijo de adulto"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/es/height-predictor#tool",
      "name": "Calculadora de altura: cuánto medirá tu hijo de adulto",
      "url": "https://heightcomparisoncalculator.com/es/height-predictor",
      "description": "Calcula la estatura adulta de tu hijo con el método Khamis-Roche y la talla diana de los padres. Calculadora de altura gratis y sin registro.",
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
      "@id": "https://heightcomparisoncalculator.com/es/height-predictor#faq",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cuánto mediré?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Su estatura adulta depende principalmente de la estatura de sus padres y del momento de su desarrollo. Utilice la calculadora de estatura anterior ingresando su edad actual, estatura, peso y la estatura de sus padres para obtener un rango previsto según el modelo Khamis-Roche. Si ya tiene 18 años o más, sus placas de crecimiento se han cerrado y su estatura adulta está definida."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánto medirá mi hijo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ingrese la edad de su hijo, su estatura y peso actuales y la estatura de ambos padres en la calculadora Khamis-Roche arriba. La mayoría de los niños dejan de crecer entre los 16 y 18 años. La fórmula mid-parental también puede brindar una estimación aproximada: (Estatura del padre + Estatura de la madre + 13 cm o 5 pulgadas) ÷ 2."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es precisa una calculadora de estatura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El método Khamis-Roche (utilizado en esta calculadora) es uno de los predictores de estatura no clínicos más precisos disponibles. En el estudio original, 9 de cada 10 predicciones se ubicaron dentro de 2,1 pulgadas para niños y 1,7 pulgadas para niñas. La precisión mejora cuando el niño es mayor de 4 años, las medidas son exactas y la estatura de los padres es correcta. Los resultados siempre son un rango, no un valor garantizado."
          }
        },
        {
          "@type": "Question",
          "name": "¿Existe algún predictor de estatura 100% exacto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Cada predictor de estatura proporciona un rango probable, ya que los genes, el momento de la pubertad y la salud influyen en el resultado. Khamis-Roche es el método sin rayos X más preciso, con 9 de cada 10 predicciones dentro de 2,1 pulgadas para niños y 1,7 pulgadas para niñas. Una radiografía de edad ósea es más precisa y los médicos la solicitan ante sospechas de trastornos de crecimiento."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puede la estatura de los padres predecir mi estatura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Los genes heredados explican aproximadamente el 80% de las diferencias de estatura entre personas, y la estatura de los padres es el mejor indicador cotidiano de esos genes. La fórmula mid-parental proporciona una estimación aproximada utilizando solo estos datos. Sin embargo, combinar la estatura de los padres con las medidas actuales del niño (edad, estatura, peso) a través del modelo Khamis-Roche produce resultados significativamente más precisos."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo predecir la estatura de mi bebé?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Para bebés y niños pequeños, use la calculadora de fórmula mid-parental arriba. Solo requiere la estatura de la madre y del padre, lo que proporciona un rango aproximado. Tenga en cuenta que la precisión es menor en bebés que en niños mayores al no contar con datos de crecimiento actual. Una vez que su hijo cumpla 2 años, la regla de duplicación a los 2 años ofrece una segunda comprobación rápida."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánto debería medir mi hijo a su edad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consulte la sección de tablas de crecimiento arriba para ver el rango de estatura promedio por edad para niños y niñas. El percentil 50 representa la mediana. Los niños saludables suelen ubicarse entre el percentil 3 y 97. Si su hijo se encuentra constantemente por encima o por debajo de este rango, consúltelo con su pediatra."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es el método de predicción de estatura más preciso?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El método más preciso en general es la prueba de edad ósea (radiografía de muñeca), utilizada clínicamente por médicos. Para predicciones no clínicas, el método Khamis-Roche es el más exacto disponible: utiliza edad, estatura, peso y estatura de los padres, con 9 de cada 10 predicciones dentro de 2,1 pulgadas para niños y 1,7 pulgadas para niñas. Este es el método utilizado en esta calculadora."
          }
        }
      ]
    }
  ]
};
