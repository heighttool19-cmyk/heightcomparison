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
      "@id": "https://heightcomparisoncalculator.com/es/image-to-height#webpage",
      "url": "https://heightcomparisoncalculator.com/es/image-to-height",
      "name": "Medir altura con una foto: mide tu estatura sin metro",
      "description": "¿Cuánto mides? Mide tu altura o estatura a partir de una foto con un objeto de referencia, sin cinta métrica. Gratis y en tu navegador.",
      "inLanguage": "es",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/es/image-to-height#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/es/image-to-height#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/es/image-to-height#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/es/image-to-height#breadcrumb",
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
          "name": "Mide tu altura con una foto, sin cinta métrica"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/es/image-to-height#tool",
      "name": "Mide tu altura con una foto, sin cinta métrica",
      "url": "https://heightcomparisoncalculator.com/es/image-to-height",
      "description": "¿Cuánto mides? Mide tu altura o estatura a partir de una foto con un objeto de referencia, sin cinta métrica. Gratis y en tu navegador.",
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
      "@id": "https://heightcomparisoncalculator.com/es/image-to-height#faq",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué tan precisa es la medición de estatura a partir de una foto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende de la toma. En nuestras pruebas con 14 escenas calibradas, un teléfono nivelado con la persona pegada a la pared midió la altura exacta. Una inclinación de 10° a 20° produjo un margen de error de 2 a 6 cm, y adelantarse 30 cm de la puerta añadió 16 cm falsos. Con buenas condiciones, los resultados se sitúan de forma constante entre 1 y 2 centímetros de margen."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es el mejor objeto para calibrar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Un folio A4 (29,7 cm de largo) o una tarjeta bancaria (8,56 cm de ancho) funcionan en todo el mundo gracias a los estándares ISO. Una puerta interior (frecuentemente 203 cm) es ideal para fotos de cuerpo entero, comprobando su medida real una primera vez."
          }
        },
        {
          "@type": "Question",
          "name": "¿Se sube o almacena mi foto en algún servidor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. La herramienta procesa la imagen completamente en tu navegador y la foto nunca abandona tu dispositivo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo medir la altura de otra persona a partir de una foto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Sube cualquier fotografía donde la persona aparezca junto a un objeto de tamaño conocido, calibra y traza la línea para ver el resultado sin que la persona esté presente."
          }
        },
        {
          "@type": "Question",
          "name": "¿Sirve para medir a famosos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí, siempre que la foto muestre a la celebridad junto a una puerta o referencia de escala conocida, en tomas frontales sin ángulos forzados."
          }
        },
        {
          "@type": "Question",
          "name": "¿Por qué mido más por la mañana?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Los discos intervertebrales se comprimen a lo largo del día bajo el peso corporal, reduciendo la estatura de pie hasta un centímetro entre la mañana y la noche."
          }
        },
        {
          "@type": "Question",
          "name": "¿Necesito crearme una cuenta?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. La herramienta es totalmente gratuita, sin registro previo y compatible con cualquier dispositivo."
          }
        }
      ]
    }
  ]
};
