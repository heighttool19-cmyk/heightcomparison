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
      "@id": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator",
      "name": "Curva de crescimento e percentil de peso e altura",
      "description": "Calcule o percentil de peso e altura de bebês, crianças e adultos com dados da OMS e do CDC e compare com a curva de crescimento.",
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": "https://heightcomparisoncalculator.com/pt"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Curva de crescimento: calculadora de percentil de peso e altura"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator#tool",
      "name": "Curva de crescimento: calculadora de percentil de peso e altura",
      "url": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator",
      "description": "Calcule o percentil de peso e altura de bebês, crianças e adultos com dados da OMS e do CDC e compare com a curva de crescimento.",
      "inLanguage": "pt-BR",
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
      "@id": "https://heightcomparisoncalculator.com/pt/height-weight-percentile-calculator#faq",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "O que significa ter uma altura no percentil 50?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Estar no percentil 50 significa situar-se exatamente na mediana da população de referência: 50% das pessoas da mesma idade e sexo são mais baixas e 50% são mais altas."
          }
        },
        {
          "@type": "Question",
          "name": "Um percentil de peso elevado significa obesidade infantil?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não necessariamente. Uma criança alta pode ter um percentil de peso elevado para acompanhar a sua estatura. Os médicos utilizam o percentil de IMC para a idade para diagnosticar sobrepeso ou obesidade com precisão."
          }
        },
        {
          "@type": "Question",
          "name": "O percentil de uma criança prevê a sua altura adulta definitiva?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Existe uma forte correlação estatística após os 2–3 anos de idade, mas o estirão pubertário e a genética parental podem alterar a trajetória final. O método Khamis-Roche oferece uma previsão adulta mais rigorosa."
          }
        },
        {
          "@type": "Question",
          "name": "Qual é a diferença entre as tabelas da OMS e do CDC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A OMS avaliou crianças saudáveis alimentadas com leite materno em 6 países com condições ótimas de vida (como as crianças deveriam crescer). O CDC mediu amostras representativas da população dos EUA (como as crianças cresceram historicamente)."
          }
        },
        {
          "@type": "Question",
          "name": "Quando devo preocupar-me com o percentil do meu filho?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consulte o pediatra se a criança apresentar uma quebra ou salto abrupto cruzando dois canais de percentil consecutivos, ou se a estatura se situar de forma persistente abaixo do 3.º ou acima do 97.º percentil."
          }
        }
      ]
    }
  ]
};
