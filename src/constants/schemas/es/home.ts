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
      "@id": "https://heightcomparisoncalculator.com/es#webpage",
      "url": "https://heightcomparisoncalculator.com/es",
      "name": "Comparador de altura y estatura: gráfico a escala real",
      "description": "Compara alturas y estaturas de personas, famosos, personajes y objetos a escala real, lado a lado. Comparador gratis y sin registro.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/es#tool"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://heightcomparisoncalculator.com/height-comparison-chart-example.png",
        "width": 1200,
        "height": 630
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/es#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://heightcomparisoncalculator.com/es"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/es#tool",
      "name": "Height Comparison Calculator",
      "url": "https://heightcomparisoncalculator.com/es",
      "description": "Compara alturas y estaturas de personas, famosos, personajes y objetos a escala real, lado a lado. Comparador gratis y sin registro.",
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
      "@id": "https://heightcomparisoncalculator.com/es#faq",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cómo comparo la estatura de dos personas lado a lado?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haz clic en Añadir persona, introduce el nombre y la estatura en cm o ft/in, y elige un color. Añade una segunda persona de la misma manera. El gráfico se actualiza al instante con una escala proporcional exacta. También puedes buscar en la base de datos de famosos o personajes ficticios."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo calcula el gráfico las proporciones?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El gráfico utiliza un motor de proporciones visuales matemáticas. Si la Persona A mide 170 cm y la Persona B mide 185 cm, la segunda barra se dibuja a exactamente 1,09 veces la primera, calculada directamente de los valores introducidos sin redondeos ficticios."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuántas personas puedo añadir a una comparación?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No hay límite. Añade tantas personas, famosos, personajes de ficción y objetos reales como quieras. Todos comparten un gráfico proporcional que se ajusta automáticamente."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la diferencia entre esta herramienta y la Calculadora de Diferencia de Estatura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Esta herramienta genera un gráfico visual proporcional a escala real de todos los sujetos. La Calculadora de Diferencia de Estatura muestra la diferencia exacta entre dos alturas en cm, pulgadas y porcentaje."
          }
        },
        {
          "@type": "Question",
          "name": "¿Quién es la persona más alta del mundo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La persona viva más alta es Sultan Kösen de Turquía con 251 cm (8 ft 2.8 in), según Guinness World Records en 2011. La persona más alta registrada en la historia fue Robert Wadlow de EE. UU. con 272 cm (8 ft 11.1 in)."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la estatura promedio según la edad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Valores de referencia de los CDC en EE. UU.: Niño de 4 años: aprox. 103 cm (3 ft 4 in). Niño de 10 años: aprox. 138 cm (4 ft 6 in). Niña de 10 años: aprox. 138 cm (4 ft 6 in). Hombres adultos (EE. UU., 20+ años, 2021-2023): 175,0 cm (5 ft 8.9 in). Mujeres adultas (EE. UU., 20+ años, 2021-2023): 161,3 cm (5 ft 3.5 in). Consulta más detalles en la Calculadora de Percentiles de Altura y Peso."
          }
        },
        {
          "@type": "Question",
          "name": "¿Son 2 pulgadas una gran diferencia de estatura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dos pulgadas son 5,1 cm, alrededor del 3% de la estatura de un hombre promedio de EE. UU. de 5'9\" (175,3 cm). Lado a lado, la línea de los ojos de la persona más alta queda unos 2 pulgadas más arriba, aproximadamente el lado corto de una tarjeta de crédito."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánto más alto es 5'10\" que 5'7\"?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "5'10\" es 3 pulgadas (7,6 cm) más alto que 5'7\", o un 4,5% más alto. En centímetros, son 177,8 cm frente a 170,2 cm."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo convierto de cm a pies y pulgadas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Divide los centímetros entre 2,54 para obtener pulgadas y luego entre 12 para los pies. 169 cm son 66,5 pulgadas, o 5 ft 6.5 in. Para hacerlo al revés, multiplica el total de pulgadas por 2,54: 5'1\" son 61 pulgadas, o 154,9 cm."
          }
        }
      ]
    }
  ]
};
