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
      "@id": "https://heightcomparisoncalculator.com/pt/height-difference-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/pt/height-difference-calculator",
      "name": "Calculadora de diferença de altura para casais e tabela",
      "description": "Calcule a diferença de altura entre duas pessoas em cm, polegadas e porcentagem, com comparação de casal e tabela de diferenças.",
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-difference-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-difference-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-difference-calculator#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/pt/height-difference-calculator#breadcrumb",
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
          "name": "Calculadora de diferença de altura"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/pt/height-difference-calculator#tool",
      "name": "Calculadora de diferença de altura",
      "url": "https://heightcomparisoncalculator.com/pt/height-difference-calculator",
      "description": "Calcule a diferença de altura entre duas pessoas em cm, polegadas e porcentagem, com comparação de casal e tabela de diferenças.",
      "inLanguage": "pt-BR",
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
      "@id": "https://heightcomparisoncalculator.com/pt/height-difference-calculator#faq",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Qual é a diferença de altura normal entre casais?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não existe um padrão fixo. Em um estudo britânico amplo com 12.502 casais, o homem era em média 14,1 cm (5,6 polegadas) mais alto. Cerca de 42% dos casais apresentavam uma diferença de 10 a 20 cm. Nossa calculadora permite visualizar qualquer combinação."
          }
        },
        {
          "@type": "Question",
          "name": "Como se calcula a diferença de altura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Subtraia a menor altura da maior: Diferença = Altura Maior − Altura Menor. Para 180 cm e 165 cm, a diferença é de 15 cm. Para obter a porcentagem, divida 15 por 180 e multiplique por 100 (8,3%)."
          }
        },
        {
          "@type": "Question",
          "name": "A calculadora mostra a diferença percentual?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Ela exibe a distância em cm e polegadas e a porcentagem relativa à pessoa mais alta, atualizando os dados ao vivo."
          }
        },
        {
          "@type": "Question",
          "name": "\"Porcentagem mais alto\" é o mesmo que \"porcentagem mais baixo\"?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. \"Porcentagem mais baixo\" divide a diferença pela maior altura (15 ÷ 180 = 8,3%). \"Porcentagem mais alto\" divide pela menor altura (15 ÷ 165 = 9,1%). Ambos descrevem a mesma distância de 15 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Quais unidades de medida podem ser utilizadas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A calculadora aceita centímetros, além de pés e polegadas. Alternar a unidade converte instantaneamente tanto as entradas quanto o resultado."
          }
        }
      ]
    }
  ]
};
