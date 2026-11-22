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
      "@id": "https://heightcomparisoncalculator.com/height-predictor#webpage",
      "url": "https://heightcomparisoncalculator.com/height-predictor",
      "name": "Height Calculator: Predict Your Adult Height",
      "description": "Expected adult height calculator to predict child height from two methods: Khamis-Roche calculator and mid-parental height calculator.",
      "inLanguage": "en",
      "isPartOf": {
        "@id": "https://heightcomparisoncalculator.com/#website"
      },
      "breadcrumb": {
        "@id": "https://heightcomparisoncalculator.com/height-predictor#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://heightcomparisoncalculator.com/height-predictor#tool"
      },
      "hasPart": {
        "@id": "https://heightcomparisoncalculator.com/height-predictor#faq"
      },
      "about": [
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#khamis-roche-method"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#mid-parental-height"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#age-2-doubling-rule"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#bone-age-method"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#bayley-pinneau-method"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#roche-wainer-thissen-method"
        }
      ],
      "mentions": [
        {
          "@type": "Thing",
          "name": "Human height",
          "sameAs": "https://en.wikipedia.org/wiki/Human_height"
        },
        {
          "@type": "Thing",
          "name": "Growth chart",
          "sameAs": "https://en.wikipedia.org/wiki/Growth_chart"
        },
        {
          "@type": "Thing",
          "name": "Puberty",
          "sameAs": "https://en.wikipedia.org/wiki/Puberty"
        },
        {
          "@type": "Thing",
          "name": "Growth hormone",
          "sameAs": "https://en.wikipedia.org/wiki/Growth_hormone"
        }
      ],
      "citation": [
        {
          "@type": "CreativeWork",
          "name": "Khamis HJ, Roche AF. Predicting adult stature without using skeletal age. Pediatrics.",
          "url": "https://pubmed.ncbi.nlm.nih.gov/7936860/"
        },
        {
          "@type": "CreativeWork",
          "name": "Centers for Disease Control and Prevention. CDC Growth Charts.",
          "url": "https://www.cdc.gov/growthcharts"
        },
        {
          "@type": "CreativeWork",
          "name": "World Health Organization. Child Growth Standards.",
          "url": "https://www.who.int/tools/child-growth-standards"
        },
        {
          "@type": "CreativeWork",
          "name": "Silventoinen K. Determinants of variation in adult body height. Journal of Biosocial Science.",
          "url": "https://pubmed.ncbi.nlm.nih.gov/12664962/"
        },
        {
          "@type": "CreativeWork",
          "name": "Cross-sectional analysis of maturity status and Khamis-Roche prediction error.",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6603099/"
        },
        {
          "@type": "CreativeWork",
          "name": "Mayo Clinic Staff. Child growth: Can you predict adult height? Mayo Clinic, 2025.",
          "url": "https://www.mayoclinic.org/healthy-lifestyle/childrens-health/expert-answers/child-growth/faq-20057990"
        },
        {
          "@type": "CreativeWork",
          "name": "CDC National Center for Health Statistics. Body Measurements (FastStats).",
          "url": "https://www.cdc.gov/nchs/fastats/body-measurements.htm"
        },
        {
          "@type": "CreativeWork",
          "name": "National Sleep Foundation. Growth Hormone and Sleep in Children.",
          "url": "https://www.sleepfoundation.org/children-and-sleep"
        },
        {
          "@type": "CreativeWork",
          "name": "Paruthi S, et al. Recommended amount of sleep for pediatric populations. J Clin Sleep Med. 2016.",
          "url": "https://jcsm.aasm.org/doi/10.5664/jcsm.5866"
        }
      ],
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#breadcrumb",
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
          "name": "Height Predictor and Adult Height Calculator"
        }
      ]
    },
    {
      "@type": [
        "SoftwareApplication",
        "WebApplication"
      ],
      "@id": "https://heightcomparisoncalculator.com/height-predictor#tool",
      "name": "Height Predictor and Adult Height Calculator",
      "url": "https://heightcomparisoncalculator.com/height-predictor",
      "description": "Expected adult height calculator to predict child height from two methods: Khamis-Roche calculator and mid-parental height calculator.",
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
        "Khamis-Roche height calculator using age, height, weight and both parents' heights",
        "Mid-parental height calculator for babies and young children",
        "Quick height converter between cm and feet and inches",
        "Boys and girls growth charts with a data table",
        "US (ft/in) and metric (cm) units"
      ],
      "about": [
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#khamis-roche-method"
        },
        {
          "@id": "https://heightcomparisoncalculator.com/height-predictor#mid-parental-height"
        }
      ],
      "isBasedOn": [
        {
          "@type": "CreativeWork",
          "name": "Khamis HJ, Roche AF. Predicting adult stature without using skeletal age. Pediatrics.",
          "url": "https://pubmed.ncbi.nlm.nih.gov/7936860/"
        },
        {
          "@type": "CreativeWork",
          "name": "CDC Growth Charts",
          "url": "https://www.cdc.gov/growthcharts"
        },
        {
          "@type": "CreativeWork",
          "name": "WHO Child Growth Standards",
          "url": "https://www.who.int/tools/child-growth-standards"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#faq",
      "inLanguage": "en",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How tall will I be?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your adult height depends primarily on your parents' heights and your growth timing. Use the height calculator above. Enter your current age, height, weight, and your parents' heights to get a predicted height range based on the Khamis-Roche growth model. If you are already 18 or older, your growth plates have closed and your adult height is set."
          }
        },
        {
          "@type": "Question",
          "name": "How tall will my son be?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enter your son's age, current height, weight, and both parents' heights into the Khamis-Roche calculator above. Most boys stop growing between 16 and 18. The Mid-Parental Height Formula can also give a rough estimate: (Father's height + Mother's height + 5 inches) ÷ 2."
          }
        },
        {
          "@type": "Question",
          "name": "Is a height calculator accurate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Khamis-Roche method (used in this calculator) is one of the most accurate non-clinical height predictors available. In the original study, 9 in 10 predictions fell within 2.1 inches for boys and 1.7 inches for girls. Accuracy improves when the child is older than 4, measurements are precise, and parent heights are correct. Results are always a range, not a guaranteed value."
          }
        },
        {
          "@type": "Question",
          "name": "Is any height predictor 100% accurate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Every height predictor gives a likely range, because genes, puberty timing and health all shift the outcome. Khamis-Roche is the most accurate method without an X-ray, with 9 in 10 predictions within 2.1 inches for boys and 1.7 inches for girls. A bone age X-ray is more accurate, and doctors order one when they suspect a growth disorder."
          }
        },
        {
          "@type": "Question",
          "name": "Can parents' height predict my height?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Inherited genes explain about 80% of height differences between people, and parents' heights are the best everyday measure of those genes. The Mid-Parental Height Formula provides a rough estimate using only this data. However, combining parent heights with the child's current measurements (age, height, weight) through the Khamis-Roche model produces significantly more accurate results."
          }
        },
        {
          "@type": "Question",
          "name": "Can I predict my baby's height?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For babies and infants, use the Mid-Parental Height Formula calculator above. It requires only the mother's and father's heights. This gives a rough estimated height range. Note that accuracy is lower for babies than for older children, since current growth data is not factored in. Once your child turns 2, the age-2 doubling rule gives a second quick check."
          }
        },
        {
          "@type": "Question",
          "name": "How tall should my child be at their age?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use the growth chart section above to see the average height range by age for boys and girls. The 50th percentile represents the median height. Healthy children typically fall between the 3rd and 97th percentile. If your child is consistently above or below this range, discuss it with their pediatrician."
          }
        },
        {
          "@type": "Question",
          "name": "What is the most accurate height prediction method?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The most accurate method overall is bone age testing (wrist X-ray), used clinically by doctors. For non-clinical prediction, the Khamis-Roche method is the most accurate available. It uses age, height, weight, and parent heights, with 9 in 10 predictions within 2.1 inches for boys and 1.7 inches for girls. This is the method used in the calculator on this page."
          }
        }
      ]
    },
    {
      "@type": "DefinedTerm",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#khamis-roche-method",
      "name": "Khamis-Roche method",
      "description": "Predicts adult height from a child's age, height, weight and both parents' heights, without a bone age X-ray.",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7936860/"
    },
    {
      "@type": "DefinedTerm",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#mid-parental-height",
      "name": "Mid-parental height formula",
      "description": "Estimates adult height from the mother's and father's heights only."
    },
    {
      "@type": "DefinedTerm",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#age-2-doubling-rule",
      "name": "Age-2 doubling rule",
      "description": "A quick check that doubles a child's height at age 2 to estimate adult height."
    },
    {
      "@type": "DefinedTerm",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#bone-age-method",
      "name": "Bone age method",
      "description": "Clinical prediction that reads skeletal maturity from a wrist X-ray.",
      "sameAs": "https://en.wikipedia.org/wiki/Bone_age"
    },
    {
      "@type": "DefinedTerm",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#bayley-pinneau-method",
      "name": "Bayley-Pinneau method",
      "description": "Clinical prediction that combines current height with bone age."
    },
    {
      "@type": "DefinedTerm",
      "@id": "https://heightcomparisoncalculator.com/height-predictor#roche-wainer-thissen-method",
      "name": "Roche-Wainer-Thissen method",
      "description": "Clinical prediction that uses height, weight, parents' heights and bone age."
    }
  ]
};
