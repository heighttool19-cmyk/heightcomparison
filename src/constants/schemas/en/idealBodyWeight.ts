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
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#webpage",
      "url": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator",
      "name": "Ideal Body Weight Calculator (+ Adjusted Body Weight)",
      "description": "Calculate ideal body weight in kg or lb with the Devine, Robinson, Miller and Hamwi formulas. Includes an adjusted body weight calculator.",
      "inLanguage": "en",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#faq"
      },
      "about": [
        {
          "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#ideal-body-weight"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#devine-formula"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#robinson-formula"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#hamwi-formula"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#adjusted-body-weight"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#body-mass-index"
        }
      ],
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#breadcrumb",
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
          "name": "Ideal Body Weight Calculator"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#tool",
      "name": "Ideal Body Weight Calculator",
      "url": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator",
      "description": "Calculate ideal body weight in kg or lb with the Devine, Robinson, Miller and Hamwi formulas. Includes an adjusted body weight calculator.",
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
      "featureList": [
        "Ideal body weight by the Devine, Robinson and Hamwi formulas",
        "Adjusted body weight",
        "Metric and imperial units"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#faq",
      "inLanguage": "en",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the definition of ideal body weight?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ideal Body Weight (IBW) is a clinical estimate of the weight range associated with the lowest risk of chronic disease and best overall health outcomes for a given height and sex. It was originally developed to standardize drug dosing but is now used broadly in health and fitness contexts."
          }
        },
        {
          "@type": "Question",
          "name": "How accurate are ideal body weight calculation formulas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "They are useful statistical estimates but have significant limitations. IBW formulas do not distinguish between muscle mass and body fat. A highly muscular athlete might weigh more than their \"ideal\" weight while being extremely healthy. They should be used as one of many health indicators, not the final word on your health status."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between Devine, Robinson, and Hamwi formulas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Devine formula is the most widely used in medical settings. Robinson developed a slightly leaner model specifically for taller individuals. Hamwi is a more traditional formula often used in nutrition counseling. Most people find the best result by looking at the average range produced by all three."
          }
        },
        {
          "@type": "Question",
          "name": "Is ideal body weight calculation better than BMI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Neither is perfect. BMI gives you a category (underweight, normal, etc.), while IBW gives you a specific target weight. IBW is often more intuitive for individuals, but like BMI, it cannot account for body composition (muscle vs. fat ratio)."
          }
        }
      ]
    },
    {
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#ideal-body-weight",
      "@type": "DefinedTerm",
      "name": "Ideal Body Weight",
      "alternateName": "IBW",
      "sameAs": "https://en.wikipedia.org/wiki/Ideal_body_weight"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#devine-formula",
      "@type": "DefinedTerm",
      "name": "Devine Formula"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#robinson-formula",
      "@type": "DefinedTerm",
      "name": "Robinson Formula"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#hamwi-formula",
      "@type": "DefinedTerm",
      "name": "Hamwi Formula"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#adjusted-body-weight",
      "@type": "DefinedTerm",
      "name": "Adjusted Body Weight"
    },
    {
      "@id": "https://heightcomparisoncalculator.com/ideal-body-weight-calculator#body-mass-index",
      "@type": "DefinedTerm",
      "name": "Body Mass Index",
      "alternateName": "BMI",
      "sameAs": "https://en.wikipedia.org/wiki/Body_mass_index"
    }
  ]
};
