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
      "@id": "https://heightcomparisoncalculator.com/pt/average-height-by-country#webpage",
      "url": "https://heightcomparisoncalculator.com/pt/average-height-by-country",
      "name": "Altura média do brasileiro e altura média por país",
      "description": "Altura média de homens e mulheres no Brasil e em mais 45 países, com tabela interativa e ranking mundial.",
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/pt/average-height-by-country#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/pt/average-height-by-country#dataset"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/pt/average-height-by-country#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/pt/average-height-by-country#breadcrumb",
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
          "name": "Altura média por país: homens e mulheres no mundo"
        }
      ]
    },
    {
      "@type": "Dataset",
      "@id": "https://heightcomparisoncalculator.com/pt/average-height-by-country#dataset",
      "name": "Altura média por país: homens e mulheres no mundo",
      "description": "Altura média de homens e mulheres no Brasil e em mais 45 países, com tabela interativa e ranking mundial.",
      "url": "https://heightcomparisoncalculator.com/pt/average-height-by-country",
      "inLanguage": "pt-BR",
      "variableMeasured": [
        "Altura média dos homens",
        "Altura média das mulheres"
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
      "@id": "https://heightcomparisoncalculator.com/pt/average-height-by-country#faq",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Qual é a altura média de um homem no mundo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A média ponderada mundial para um homem adulto é de aproximadamente 171 cm (5'7,5\"), variando entre 160 cm nos países com menores médias e mais de 183 cm nos Países Baixos."
          }
        },
        {
          "@type": "Question",
          "name": "Qual é a altura média de uma mulher no mundo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A média ponderada global feminina situa-se em torno de 159 cm (5'2,5\"), com amplitudes que vão desde cerca de 150 cm na Guatemala e Timor-Leste até 170 cm nos Países Baixos e Montenegro."
          }
        },
        {
          "@type": "Question",
          "name": "Por que os holandeses são os mais altos do mundo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Os neerlandeses beneficiaram de uma dieta secular rica em laticínios de alta qualidade e proteínas, combinada com uma excelente rede de saúde pública universal, baixa desigualdade social e seleção preferencial de parceiros altos ao longo de gerações."
          }
        },
        {
          "@type": "Question",
          "name": "A altura de um adulto ainda pode aumentar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Em circunstâncias biológicas normais, a altura estabiliza no final da puberdade (entre os 16 e os 21 anos) após a ossificação completa das cartilagens de crescimento (placas epifisárias)."
          }
        },
        {
          "@type": "Question",
          "name": "Por que a estatura varia entre a manhã e a noite?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ao longo do dia, a força gravitacional comprime os discos intervertebrais cartilaginosos da coluna. Como resultado, uma pessoa é tipicamente 1 a 2 cm mais alta ao acordar do que ao deitar."
          }
        }
      ]
    }
  ]
};
