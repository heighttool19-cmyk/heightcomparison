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
      "@id": "https://heightcomparisoncalculator.com/pt#webpage",
      "url": "https://heightcomparisoncalculator.com/pt",
      "name": "Comparador de altura: compare a altura de pessoas online",
      "description": "Compare alturas de pessoas, famosos, personagens e objetos em escala real, lado a lado. Comparador de altura grátis e sem cadastro.",
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/pt#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/pt#tool"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://heightcomparisoncalculator.com/height-comparison-chart-example.png",
        "width": 1200,
        "height": 630
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/pt#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/pt#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": "https://heightcomparisoncalculator.com/pt"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/pt#tool",
      "name": "Height Comparison Calculator",
      "url": "https://heightcomparisoncalculator.com/pt",
      "description": "Compare alturas de pessoas, famosos, personagens e objetos em escala real, lado a lado. Comparador de altura grátis e sem cadastro.",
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
      "@id": "https://heightcomparisoncalculator.com/pt#faq",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Como comparar a altura de duas pessoas lado a lado?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Clique em Adicionar pessoa, digite o nome e a altura em cm ou ft/in e escolha uma cor. Adicione a segunda pessoa da mesma maneira. O gráfico é renderizado instantaneamente em escala proporcional exata. Você também pode pesquisar no banco de dados de celebridades ou personagens fictícios."
          }
        },
        {
          "@type": "Question",
          "name": "Como o gráfico calcula as proporções?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O gráfico utiliza um motor matemático de proporção visual. Se a Pessoa A mede 170 cm e a Pessoa B mede 185 cm, a segunda barra é renderizada a exatamente 1,09 vezes a primeira, calculada diretamente a partir dos valores inseridos sem arredondamentos distorcidos."
          }
        },
        {
          "@type": "Question",
          "name": "Quantas pessoas posso adicionar a uma única comparação?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não há limite. Adicione quantas pessoas, celebridades, personagens de ficção e objetos do mundo real desejar. Todos compartilham o mesmo gráfico proporcional ajustado automaticamente."
          }
        },
        {
          "@type": "Question",
          "name": "Qual é a diferença entre esta ferramenta e a Calculadora de Diferença de Altura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Esta ferramenta gera um gráfico visual proporcional em escala real para todos os sujeitos. A Calculadora de Diferença de Altura informa a diferença exata entre duas alturas em centímetros, polegadas e porcentagem."
          }
        },
        {
          "@type": "Question",
          "name": "Quem é a pessoa mais alta do mundo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A pessoa viva mais alta é Sultan Kösen, da Turquia, com 251 cm (8 ft 2,8 in), registrado pelo Guinness World Records em 2011. A pessoa mais alta de todos os tempos foi Robert Wadlow, dos EUA, com 272 cm (8 ft 11,1 in)."
          }
        },
        {
          "@type": "Question",
          "name": "Qual é a altura média por idade?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Principais parâmetros do CDC dos EUA: Menino de 4 anos: aprox. 103 cm (3 ft 4 in). Menino de 10 anos: aprox. 138 cm (4 ft 6 in). Menina de 10 anos: aprox. 138 cm (4 ft 6 in). Homens adultos (EUA, 20+ anos, 2021-2023): 175,0 cm (5 ft 8,9 in). Mulheres adultas: 161,3 cm (5 ft 3,5 in). Consulte a Calculadora de Percentil de Altura e Peso para tabelas completas."
          }
        },
        {
          "@type": "Question",
          "name": "2 polegadas (5 cm) é uma grande diferença de altura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Duas polegadas equivalem a 5,1 cm, cerca de 3% da altura de um homem americano médio de 5'9\" (175,3 cm). Lado a lado, a linha dos olhos da pessoa mais alta fica 2 polegadas acima, aproximadamente a largura de um cartão de crédito."
          }
        },
        {
          "@type": "Question",
          "name": "Quanto 5'10\" é mais alto que 5'7\"?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "5'10\" é 3 polegadas (7,6 cm) mais alto que 5'7\", ou 4,5% mais alto. Em centímetros, isso representa 177,8 cm contra 170,2 cm."
          }
        },
        {
          "@type": "Question",
          "name": "Como converter cm para pés e polegadas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Divida os centímetros por 2,54 para obter as polegadas e depois divida por 12 para encontrar os pés. 169 cm equivalem a 66,5 polegadas, ou 5 ft 6,5 in. No sentido inverso, multiplique o total de polegadas por 2,54: 5'1\" são 61 polegadas, ou 154,9 cm."
          }
        }
      ]
    }
  ]
};
