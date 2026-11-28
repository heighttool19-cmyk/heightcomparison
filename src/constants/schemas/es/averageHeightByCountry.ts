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
      "@id": "https://heightcomparisoncalculator.com/es/average-height-by-country#webpage",
      "url": "https://heightcomparisoncalculator.com/es/average-height-by-country",
      "name": "Altura media por país: España, México y el mundo",
      "description": "Altura media y estatura promedio de hombres y mujeres en España, México y otros 44 países, con tabla ordenable y ranking mundial.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es/average-height-by-country#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/es/average-height-by-country#dataset"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/es/average-height-by-country#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es/average-height-by-country#breadcrumb",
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
          "name": "Altura media por país: hombres y mujeres en el mundo"
        }
      ]
    },
    {
      "@type": "Dataset",
      "@id": "https://heightcomparisoncalculator.com/es/average-height-by-country#dataset",
      "name": "Altura media por país: hombres y mujeres en el mundo",
      "description": "Altura media y estatura promedio de hombres y mujeres en España, México y otros 44 países, con tabla ordenable y ranking mundial.",
      "url": "https://heightcomparisoncalculator.com/es/average-height-by-country",
      "inLanguage": "es",
      "variableMeasured": [
        "Estatura media de los hombres",
        "Estatura media de las mujeres"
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
      "@id": "https://heightcomparisoncalculator.com/es/average-height-by-country#faq",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué país tiene la estatura promedio más alta del mundo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Los Países Bajos tienen la estatura promedio más alta registrada a nivel mundial. Los hombres neerlandeses promedian aproximadamente 183,8 cm (6'0,4\") y las mujeres neerlandesas promedian 170,4 cm (5'7\")."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué país tiene la estatura promedio más baja del mundo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Timor Oriental (Timor-Leste) registra el promedio masculino más bajo con aproximadamente 159,8 cm, mientras que Guatemala registra el promedio femenino más bajo con alrededor de 149,4 cm."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la estatura promedio mundial para hombres y mujeres?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A nivel global, la estatura promedio es de aproximadamente 171 cm (5'7,5\") para hombres adultos y de alrededor de 159 cm (5'2,5\") para mujeres adultas."
          }
        },
        {
          "@type": "Question",
          "name": "¿A qué edad dejan de crecer los humanos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La mayoría de las mujeres alcanzan su estatura adulta final entre los 15 y 17 años, mientras que la mayoría de los hombres continúan creciendo hasta los 18 o 20 años, momento en que las placas de crecimiento óseas se cierran por completo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Por qué las personas son más altas hoy que hace un siglo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El notable aumento de la estatura humana durante el último siglo se debe fundamentalmente a mejoras en la nutrición infantil (mayor consumo de proteínas y lácteos), mejor saneamiento, vacunas y reducción de enfermedades infecciosas durante el desarrollo."
          }
        }
      ]
    }
  ]
};
