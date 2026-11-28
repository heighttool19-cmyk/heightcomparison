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
      "@id": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator",
      "name": "Calcular peso ideal: calculadora para homens e mulheres",
      "description": "Calcule seu peso ideal em kg com as fórmulas de Devine, Robinson, Miller e Hamwi. Inclui peso corporal ajustado para homens e mulheres.",
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator#breadcrumb",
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
          "name": "Calculadora de peso ideal"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator#tool",
      "name": "Calculadora de peso ideal",
      "url": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator",
      "description": "Calcule seu peso ideal em kg com as fórmulas de Devine, Robinson, Miller e Hamwi. Inclui peso corporal ajustado para homens e mulheres.",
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
      "@id": "https://heightcomparisoncalculator.com/pt/ideal-body-weight-calculator#faq",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "O que é o peso corporal ideal (IBW)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O peso corporal ideal é uma estimativa estatística e clínica da faixa de peso associada a menor morbilidade e mortalidade para uma determinada estatura e sexo biológico."
          }
        },
        {
          "@type": "Question",
          "name": "Qual fórmula de IBW é a mais precisa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nenhuma fórmula única é universalmente a mais exata. A fórmula de Devine é a mais utilizada na medicina para cálculo de dosagens farmacológicas, enquanto Robinson e Hamwi são amplamente empregues em nutrição. A nossa ferramenta calcula todas para apresentar uma faixa fiável."
          }
        },
        {
          "@type": "Question",
          "name": "Por que razão o IBW varia entre homens e mulheres?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Homens e mulheres possuem diferenças fisiológicas na densidade óssea, percentagem de massa muscular esquelética e adiposidade essencial, justificando bases de cálculo distintas."
          }
        },
        {
          "@type": "Question",
          "name": "O que devo fazer se o meu peso estiver fora da faixa de IBW?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O IBW é apenas uma referência teórica. Fatores como massa muscular, estrutura óssea, nível de atividade física e marcadores metabólicos são determinantes para a saúde real. Consulte sempre um médico ou nutricionista para uma avaliação personalizada."
          }
        }
      ]
    }
  ]
};
