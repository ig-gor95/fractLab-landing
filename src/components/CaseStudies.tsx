import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export function CaseStudies() {
  const { language, t } = useLanguage();
  
  const cases = [
    {
      companyRu: 'Автоцентр',
      companyEn: 'Auto Center',
      industryRu: 'Автомобильный бизнес',
      industryEn: 'Automotive business',
      taskRu: 'Анализ диалогов с клиентами',
      taskEn: 'Customer dialogue analysis',
      resultRu: 'Внедрили автоматический анализ всех диалогов с клиентами. Выявили ключевые точки потери клиентов и увеличили конверсию на 23%',
      resultEn: 'Implemented automatic analysis of all customer dialogues. Identified key customer drop-off points and increased conversion by 23%',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <path d="M12 28 C12 28 14 24 24 24 C34 24 36 28 36 28" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <circle cx="18" cy="18" r="3" fill="currentColor"/>
          <circle cx="30" cy="18" r="3" fill="currentColor"/>
          <path d="M8 16 L8 32 C8 36 12 40 16 40 L32 40 C36 40 40 36 40 32 L40 16 C40 12 36 8 32 8 L16 8 C12 8 8 12 8 16 Z" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      ),
      metricsRu: [
        { label: 'Экономия', value: '150 тыс. ₽/мес' },
        { label: 'Высвобождено', value: '40ч/мес' }
      ],
      metricsEn: [
        { label: 'Saved', value: '$1.5k/mo' },
        { label: 'Time freed', value: '40h/mo' }
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      companyRu: 'E-commerce платформа',
      companyEn: 'E-commerce platform',
      industryRu: 'Продажа товаров',
      industryEn: 'Product sales',
      taskRu: 'Консолидация данных',
      taskEn: 'Data consolidation',
      resultRu: 'Настроили сбор и объединение данных из 7 разных источников (CRM, склад, маркетинг, аналитика). Создали единый BI-дашборд для принятия решений',
      resultEn: 'Set up collection and consolidation of data from 7 different sources (CRM, warehouse, marketing, analytics). Created unified BI dashboard for decision making',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect x="8" y="14" width="10" height="26" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <rect x="19" y="8" width="10" height="32" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <rect x="30" y="18" width="10" height="22" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="13" cy="10" r="2" fill="currentColor"/>
          <circle cx="24" cy="4" r="2" fill="currentColor"/>
          <circle cx="35" cy="14" r="2" fill="currentColor"/>
        </svg>
      ),
      metricsRu: [
        { label: 'Источников', value: '7' },
        { label: 'Экономия времени', value: '15ч/нед' }
      ],
      metricsEn: [
        { label: 'Sources', value: '7' },
        { label: 'Time saved', value: '15h/week' }
      ],
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section className="px-4 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border-2 border-green-500/30 rounded-full mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm md:text-base">
              {t('Реальные результаты', 'Real results')}
            </span>
          </div>
          <h2 className="mb-4 text-3xl md:text-5xl text-white">
            {t('Кейсы', 'Case studies')}
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            {t(
              'Как fractional-специалисты помогают бизнесу расти',
              'How fractional specialists help businesses grow'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cases.map((caseItem, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-3xl p-8 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/50 transition-all">
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${caseItem.color} flex items-center justify-center p-3 text-white flex-shrink-0 animate-gradient shadow-xl`}>
                  {caseItem.icon}
                </div>
                <div>
                  <h3 className="text-xl mb-1 text-white">
                    {language === 'ru' ? caseItem.companyRu : caseItem.companyEn}
                  </h3>
                  <div className="text-sm text-gray-400">
                    {language === 'ru' ? caseItem.industryRu : caseItem.industryEn}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-2">
                  {t('Задача', 'Challenge')}
                </div>
                <div className="text-gray-200 mb-4">
                  {language === 'ru' ? caseItem.taskRu : caseItem.taskEn}
                </div>
                
                <div className="text-sm text-gray-500 mb-2">
                  {t('Результат', 'Result')}
                </div>
                <div className="text-gray-300">
                  {language === 'ru' ? caseItem.resultRu : caseItem.resultEn}
                </div>
              </div>

              <div className={`grid ${(language === 'ru' ? caseItem.metricsRu : caseItem.metricsEn).length === 3 ? 'grid-cols-3' : 'grid-cols-2'} gap-4 pt-6 border-t-2 border-white/10`}>
                {(language === 'ru' ? caseItem.metricsRu : caseItem.metricsEn).map((metric, metricIndex) => (
                  <div key={metricIndex} className="text-center">
                    <div className={`text-3xl bg-gradient-to-r ${caseItem.color} bg-clip-text text-transparent mb-1 font-semibold`}>
                      {metric.value}
                    </div>
                    <div className="text-gray-400 text-sm">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}