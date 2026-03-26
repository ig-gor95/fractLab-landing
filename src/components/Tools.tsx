import React from 'react';
import { Database, BarChart3, Code, TrendingUp, Zap, LineChart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Tools() {
  const { language, t } = useLanguage();

  const toolCategories = [
    {
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      titleRu: 'BI & Визуализация',
      titleEn: 'BI & Visualization',
      tools: ['Tableau', 'Power BI', 'Looker', 'Metabase', 'Superset'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Database className="w-6 h-6 text-white" />,
      titleRu: 'Базы данных',
      titleEn: 'Databases',
      tools: ['PostgreSQL', 'ClickHouse', 'BigQuery', 'Snowflake', 'Redshift'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Code className="w-6 h-6 text-white" />,
      titleRu: 'Аналитика & Python',
      titleEn: 'Analytics & Python',
      tools: ['Pandas', 'NumPy', 'Jupyter', 'Scikit-learn', 'Airflow'],
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      titleRu: 'Product Analytics',
      titleEn: 'Product Analytics',
      tools: ['Amplitude', 'Mixpanel', 'Google Analytics', 'Segment', 'PostHog'],
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: <Zap className="w-6 h-6 text-white" />,
      titleRu: 'A/B тестирование',
      titleEn: 'A/B Testing',
      tools: ['Optimizely', 'VWO', 'Google Optimize', 'Statsig', 'Split.io'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <LineChart className="w-6 h-6 text-white" />,
      titleRu: 'ETL & Оркестрация',
      titleEn: 'ETL & Orchestration',
      tools: ['dbt', 'Airbyte', 'Fivetran', 'Apache Airflow', 'Prefect'],
      color: 'from-cyan-500 to-blue-500'
    }
  ];

  return (
    <section className="px-4 py-6 bg-gradient-to-b from-blue-500/5 via-purple-500/5 to-transparent backdrop-blur-sm border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-4">
          <h3 className="text-base text-white mb-1">
            {t('Полный цикл аналитики', 'Full analytics cycle')}
          </h3>
          <p className="text-sm text-gray-400">
            {t(
              'Мы адаптируемся под ваш tech стек',
              'We adapt to your tech stack'
            )}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 max-w-5xl mx-auto text-sm">
          {toolCategories.map((category, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                <div className="scale-[0.65]">
                  {category.icon}
                </div>
              </div>
              <span className="text-white font-medium">
                {language === 'ru' ? category.titleRu : category.titleEn}:
              </span>
              <span className="text-gray-400">
                {category.tools.join(', ')}
              </span>
              {index < toolCategories.length - 1 && (
                <span className="text-white/20 ml-2">|</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}