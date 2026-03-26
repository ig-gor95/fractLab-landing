import React from 'react';
import { DollarSign, AlertTriangle, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Problem() {
  const { language, t } = useLanguage();
  
  const problems = [
    {
      icon: <DollarSign className="w-8 h-8 text-white" />,
      titleRu: 'Full-time дорого',
      titleEn: 'Full-time is expensive',
      textRu: '380–650 тыс. ₽',
      textEn: '$6k–10k per month',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-white" />,
      titleRu: 'Фриланс нестабилен',
      titleEn: 'Freelance is unstable',
      textRu: 'Каждый раз новый человек, нет доверия',
      textEn: 'New person every time, no trust',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      icon: <Clock className="w-8 h-8 text-white" />,
      titleRu: 'Нужна гибкость',
      titleEn: 'Need flexibility',
      textRu: 'Экспертиза на несколько часов, а не фуллтайм',
      textEn: 'Expertise for a few hours, not full-time',
      color: 'from-yellow-500 to-red-500'
    }
  ];

  return (
    <section className="px-4 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl md:text-5xl text-white">
            {t('Проблемы фуллтайма и фриланса', 'Problems with full-time and freelance')}
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            {t(
              'Классические модели найма не подходят для гибких задач',
              'Classic hiring models don\'t fit flexible tasks'
            )}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="relative bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-2xl p-6 md:p-8 hover:border-red-400/50 hover:bg-white/10 hover:shadow-2xl hover:shadow-red-500/20 hover:-translate-y-1 transition-all duration-500 group"
            >
              <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-red-500/50 transition-all duration-500 animate-gradient`}>
                {problem.icon}
              </div>
              <h3 className="text-center mb-3 text-lg md:text-xl text-white">
                {language === 'ru' ? problem.titleRu : problem.titleEn}
              </h3>
              <p className="text-gray-400 text-center text-sm md:text-base">
                {language === 'ru' ? problem.textRu : problem.textEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}