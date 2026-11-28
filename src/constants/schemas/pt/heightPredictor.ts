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
      "@id": "https://heightcomparisoncalculator.com/pt/height-predictor#webpage",
      "url": "https://heightcomparisoncalculator.com/pt/height-predictor",
      "name": "Calculadora de altura: calcule a altura do seu filho",
      "description": "Calcule a altura adulta do seu filho com o método Khamis-Roche e a altura-alvo dos pais. Calculadora de altura grátis e sem cadastro.",
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-predictor#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-predictor#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/pt/height-predictor#faq"
      },
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/pt/height-predictor#breadcrumb",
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
          "name": "Calculadora de altura: descubra a altura adulta do seu filho"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/pt/height-predictor#tool",
      "name": "Calculadora de altura: descubra a altura adulta do seu filho",
      "url": "https://heightcomparisoncalculator.com/pt/height-predictor",
      "description": "Calcule a altura adulta do seu filho com o método Khamis-Roche e a altura-alvo dos pais. Calculadora de altura grátis e sem cadastro.",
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
      "@id": "https://heightcomparisoncalculator.com/pt/height-predictor#faq",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Qual será a minha altura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sua altura adulta depende principalmente da altura dos seus pais e do ritmo de desenvolvimento. Use a calculadora acima inserindo idade, altura, peso atuais e altura dos pais para obter uma faixa prevista pelo modelo Khamis-Roche. Se já tiver 18 anos ou mais, suas placas de crescimento se fecharam e sua altura está definida."
          }
        },
        {
          "@type": "Question",
          "name": "Qual será a altura do meu filho?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Insira a idade, altura e peso atuais do seu filho e a altura dos dois pais na calculadora Khamis-Roche acima. A maioria dos meninos para de crescer entre 16 e 18 anos. A fórmula mid-parental também oferece uma estimativa aproximada: (Altura do pai + Altura da mãe + 13 cm ou 5 polegadas) ÷ 2."
          }
        },
        {
          "@type": "Question",
          "name": "Uma calculadora de altura é precisa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O método Khamis-Roche (usado nesta calculadora) é um dos previsores não clínicos mais precisos disponíveis. No estudo original, 9 em 10 previsões ficaram dentro de 2,1 polegadas para meninos e 1,7 polegada para meninas. A precisão aumenta após os 4 anos com medições exatas. Os resultados representam uma faixa provável, não um valor garantido."
          }
        },
        {
          "@type": "Question",
          "name": "Existe algum previsor de altura 100% preciso?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. Todo previsor fornece uma faixa provável, pois genes, puberdade e saúde influenciam o resultado. Khamis-Roche é o método não radiológico mais preciso (9 em 10 dentro de 2,1 pol para meninos e 1,7 pol para meninas). Um raio-X de idade óssea é mais preciso e é solicitado por médicos em suspeitas de anomalias."
          }
        },
        {
          "@type": "Question",
          "name": "A altura dos pais pode prever a minha altura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Genes herdados explicam cerca de 80% das diferenças de altura entre as pessoas, e a altura dos pais é o melhor indicador prático. A fórmula mid-parental fornece uma estimativa aproximada usando apenas esses dados. Contudo, combinar a altura dos pais com as medidas atuais da criança pelo modelo Khamis-Roche gera resultados muito mais precisos."
          }
        },
        {
          "@type": "Question",
          "name": "Posso prever a altura do meu bebê?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Para bebês e crianças pequenas, utilize a calculadora da fórmula mid-parental acima. Ela requer apenas a altura da mãe e do pai. Lembre-se de que a precisão é menor em bebês por não considerar o crescimento atual. Quando a criança completar 2 anos, a regra de duplicação aos 2 anos oferece uma segunda verificação rápida."
          }
        },
        {
          "@type": "Question",
          "name": "Qual a altura esperada para o meu filho na idade dele?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consulte a seção de curvas de crescimento acima para ver a faixa de altura média por idade para meninos e meninas. O percentil 50 representa a mediana. Crianças saudáveis costumam situar-se entre o percentil 3 e 97. Se seu filho estiver continuamente fora dessa faixa, consulte o pediatra."
          }
        },
        {
          "@type": "Question",
          "name": "Qual é o método de previsão de altura mais preciso?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O método geral mais preciso é o teste de idade óssea (raio-X do punho), usado clinicamente por médicos. Para previsão não clínica, o método Khamis-Roche é o mais preciso disponível: utiliza idade, altura, peso e altura parental, com 9 em cada 10 previsões dentro de 2,1 polegadas (meninos) e 1,7 polegada (meninas)."
          }
        }
      ]
    }
  ]
};
