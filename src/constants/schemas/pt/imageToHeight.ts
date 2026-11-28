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
      "@id": "https://heightcomparisoncalculator.com/pt/image-to-height#webpage",
      "url": "https://heightcomparisoncalculator.com/pt/image-to-height",
      "name": "Como medir altura sem fita métrica: meça por foto",
      "description": "Quer saber sua altura? Meça sua altura a partir de uma foto com um objeto de referência, sem fita métrica. Grátis e no navegador.",
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/pt/image-to-height#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/pt/image-to-height#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/pt/image-to-height#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/pt/image-to-height#breadcrumb",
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
          "name": "Meça sua altura por foto, sem fita métrica"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/pt/image-to-height#tool",
      "name": "Meça sua altura por foto, sem fita métrica",
      "url": "https://heightcomparisoncalculator.com/pt/image-to-height",
      "description": "Quer saber sua altura? Meça sua altura a partir de uma foto com um objeto de referência, sem fita métrica. Grátis e no navegador.",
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
      "@id": "https://heightcomparisoncalculator.com/pt/image-to-height#faq",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Qual a precisão ao medir altura por foto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende da foto. Em testes com 14 cenas calibradas, o celular nivelado com a pessoa rente à parede aferiu o valor exato. Inclinar de 10° a 20° gerou de 2 a 6 cm de desvio, e dar 30 cm de distância da porta adicionou 16 cm fictícios. Em boas condições, a margem fica sempre entre 1 e 2 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Qual o melhor objeto para calibrar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Uma folha A4 (29,7 cm de comprimento) ou um cartão bancário (8,56 cm) funcionam em qualquer lugar pelas normas ISO. Portas normais (203 cm) são ótimas para fotos inteiras, bastando medir o batente uma vez."
          }
        },
        {
          "@type": "Question",
          "name": "Minha foto é salva ou enviada a algum servidor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. O processamento roda inteiro no seu navegador. A imagem nunca sai do seu aparelho."
          }
        },
        {
          "@type": "Question",
          "name": "Posso medir outra pessoa por uma foto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Basta enviar uma foto em que ela apareça ao lado de um objeto de tamanho conhecido, calibrar e traçar a linha para ver a medida."
          }
        },
        {
          "@type": "Question",
          "name": "Dá para medir celebridades?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim, se a foto mostrar o famoso ao lado de uma porta ou referência de tamanho conhecido, sem ângulos inclinados."
          }
        },
        {
          "@type": "Question",
          "name": "Por que ficamos mais altos pela manhã?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Os discos da coluna se comprimem com o peso ao longo do dia, reduzindo a estatura em pé em até um centimétro até o anoitecer."
          }
        },
        {
          "@type": "Question",
          "name": "Preciso de cadastro?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. A ferramenta é gratuita, não pede login e funciona em qualquer navegador."
          }
        }
      ]
    }
  ]
};
