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
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator",
      "name": "Height & Weight Percentile Calculator: Babies, Kids, Adults",
      "description": "Use our height and weight percentile calculator to track growth. Includes baby height percentiles and adult height percentiles from WHO and CDC data.",
      "inLanguage": "en",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#faq"
      },
      "about": [
        {
          "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#height-percentile"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#weight-percentile"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#growth-percentile"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#growth-curve"
        }
      ],
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://heightcomparisoncalculator.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Height and Weight Percentile Calculator"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#tool",
      "name": "Height and Weight Percentile Calculator",
      "url": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator",
      "description": "Use our height and weight percentile calculator to track growth. Includes baby height percentiles and adult height percentiles from WHO and CDC data.",
      "inLanguage": "en",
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
      },
      "isBasedOn": [
        {
          "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#who-child-growth-standards"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#cdc-growth-charts"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#nhanes"
        }
      ],
      "featureList": [
        "Height percentile and weight percentile by age and sex",
        "WHO growth standards for ages 0 to 2",
        "CDC growth charts for ages 2 to 20",
        "NHANES data for adults"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#faq",
      "inLanguage": "en",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a good height percentile?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no single good percentile. The average range on a height percentile calculator runs from the 25th to the 75th percentile, and most people fall somewhere in this band. What matters more is whether your percentile stays consistent over time and fits your family's typical height pattern."
          }
        },
        {
          "@type": "Question",
          "name": "How accurate is a height percentile calculator?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A percentile height calculator is as accurate as the measurements you enter. The reference data behind the tool comes from large, nationally representative datasets from the CDC and WHO. Accuracy improves when you enter age in months rather than years for children, and when height is measured without shoes, standing straight for older children and lying flat for infants."
          }
        },
        {
          "@type": "Question",
          "name": "Can adults calculate their height percentile?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The adult height percentile calculator compares your height to a population distribution rather than a growth chart. The height percentile calculator for adults uses NHANES survey data to place your height within the distribution for people of the same sex. The height percentile calculator for men uses male-specific data, giving a precise comparison against the adult male population."
          }
        },
        {
          "@type": "Question",
          "name": "Do boys and girls have different growth percentiles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The height percentile girl calculator and the height percentile calculator for boys each use separate CDC reference curves because male and female growth patterns diverge after early childhood. Girls grow faster in early adolescence and boys catch up later. Entering the wrong sex produces a meaningfully inaccurate result."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between WHO and CDC growth charts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "WHO Child Growth Standards cover ages 0 to 2 and are based on data from six countries, designed as an international reference for optimal growth. CDC growth charts cover ages 2 to 20 and are built from US population data, making them the standard reference for clinical use in the United States. This calculator uses WHO data for infants and CDC data from age 2 onward."
          }
        }
      ]
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#height-percentile",
      "@type": "DefinedTerm",
      "name": "Height Percentile",
      "description": "A statistical comparison showing how a person's height ranks relative to others of the same age and sex."
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#weight-percentile",
      "@type": "DefinedTerm",
      "name": "Weight Percentile",
      "description": "A statistical comparison showing how a person's weight ranks relative to others of the same age and sex."
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#growth-percentile",
      "@type": "DefinedTerm",
      "name": "Growth Percentile",
      "description": "A percentile used to compare a person's growth measurements to a reference population."
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#growth-curve",
      "@type": "DefinedTerm",
      "name": "Growth Curve",
      "sameAs": "https://en.wikipedia.org/wiki/Growth_chart"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#who",
      "@type": "Organization",
      "name": "World Health Organization",
      "sameAs": "https://www.who.int/"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#who-child-growth-standards",
      "@type": "CreativeWork",
      "name": "WHO Child Growth Standards",
      "creator": {
        "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#who"
      },
      "url": "https://www.who.int/tools/child-growth-standards"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#cdc",
      "@type": "Organization",
      "name": "Centers for Disease Control and Prevention",
      "sameAs": "https://www.cdc.gov/"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#cdc-growth-charts",
      "@type": "CreativeWork",
      "name": "CDC Growth Charts",
      "creator": {
        "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#cdc"
      },
      "url": "https://www.cdc.gov/growthcharts/"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#nhanes",
      "@type": "Dataset",
      "name": "National Health and Nutrition Examination Survey",
      "alternateName": "NHANES",
      "creator": {
        "@id": "https://heightcomparisoncalculator.com/height-weight-percentile-calculator#cdc"
      },
      "url": "https://www.cdc.gov/nchs/nhanes/",
      "isAccessibleForFree": true
    }
  ]
};
