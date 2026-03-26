import { useEffect } from 'react';

export function SEOHead() {
  useEffect(() => {
    // Set document title
    document.title = 'FractLab — IT-специалисты по подписке | Продуктовый аналитик, Backend, AI-инженер';
    
    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        'Подписка на IT-роли: продуктовый аналитик, backend разработчик, AI-инженер. От 10 до 140 часов/месяц. Альтернатива фрилансу и штатному найму. Dedicated роль для вашего стартапа.'
      );
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Подписка на IT-роли: продуктовый аналитик, backend разработчик, AI-инженер. От 10 до 140 часов/месяц. Альтернатива фрилансу и штатному найму. Dedicated роль для вашего стартапа.';
      document.head.appendChild(meta);
    }

    // Set meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    const keywords = 'IT-роли по подписке, подписка на IT-специалистов, продуктовый аналитик, backend разработчик, AI инженер, machine learning, роль по подписке, dedicated команда, техническая подписка, удаленные разработчики, IT-сервис, фриланс альтернатива, data analyst, python разработчик, react разработчик, product analytics, A/B тестирование, аналитика данных, разработка API, нейросети, LLM интеграция, техническое интервью, code review, agile команда, SaaS разработка, стартап команда, fractional CTO, subscription model';
    
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = keywords;
      document.head.appendChild(meta);
    }

    // Open Graph tags
    const ogTags = [
      { property: 'og:title', content: 'FractLab — IT-специалисты по подписке' },
      { property: 'og:description', content: 'Продуктовый аналитик, Backend разработчик, AI-инженер. От 10 до 140 часов в месяц. Альтернатива фрилансу.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'ru_RU' },
    ];

    ogTags.forEach(tag => {
      let meta = document.querySelector(`meta[property="${tag.property}"]`);
      if (meta) {
        meta.setAttribute('content', tag.content);
      } else {
        meta = document.createElement('meta');
        meta.setAttribute('property', tag.property);
        meta.setAttribute('content', tag.content);
        document.head.appendChild(meta);
      }
    });

    // Structured data (JSON-LD)
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "FractLab",
      "description": "Подписка на IT-роли: продуктовый аналитик, backend разработчик, AI-инженер",
      "serviceType": [
        "IT-роли по подписке",
        "Продуктовая аналитика",
        "Backend разработка",
        "AI и Machine Learning"
      ],
      "areaServed": "RU",
      "offers": {
        "@type": "Offer",
        "category": "IT Services",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "priceCurrency": "RUB",
          "price": "от 80000"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5",
        "reviewCount": "12"
      }
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);

  }, []);

  return null;
}