import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function HowItWorks() {
  const { t } = useLanguage();
  
  const steps = [
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect x="10" y="10" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path d="M18 24 L22 28 L30 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      ),
      titleRu: 'Выбираете объём',
      titleEn: 'Choose volume',
      descriptionRu: 'От 10+ часов в месяц',
      descriptionEn: 'from 10+ hours per month',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect x="6" y="10" width="36" height="32" rx="4" stroke="currentColor" strokeWidth="3" fill="none"/>
          <line x1="14" y1="19" x2="14" y2="33" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <line x1="24" y1="19" x2="24" y2="33" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <line x1="34" y1="19" x2="34" y2="33" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <line x1="6" y1="18" x2="42" y2="18" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      ),
      titleRu: 'Подбираем аналитика',
      titleEn: 'We find an analyst',
      descriptionRu: 'Senior специалист под ваши задачи за 24 часа',
      descriptionEn: 'Senior specialist for your tasks in 24 hours',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="3" fill="none"/>
          <circle cx="18" cy="18" r="3" fill="currentColor"/>
          <circle cx="34" cy="18" r="6" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="34" cy="18" r="2" fill="currentColor"/>
          <circle cx="26" cy="34" r="6" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="26" cy="34" r="2" fill="currentColor"/>
        </svg>
      ),
      titleRu: 'Работает как часть команды',
      titleEn: 'Works as part of the team',
      descriptionRu: 'Долгосрочное сотрудничество, а не разовые проекты',
      descriptionEn: 'Long-term cooperation, not one-off projects',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section id="how-it-works" className="px-4 py-16 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="mb-5 text-4xl md:text-6xl text-white">
            {t('Как это работает', 'How it works')}
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            {t(
              'Простая и прозрачная модель работы',
              'Simple and transparent work model'
            )}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connection Lines */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-indigo-500/30 shadow-lg shadow-blue-500/20" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative h-full">
              <div className="text-center h-full">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center text-sm z-10 shadow-xl shadow-purple-500/50">
                  {index + 1}
                </div>
                
                <div className="bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-2xl p-8 hover:border-blue-500/50 hover:bg-white/10 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1 transition-all duration-500 h-full flex flex-col group">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-6 p-4 text-white group-hover:scale-110 group-hover:shadow-xl transition-all duration-500 animate-gradient`}>
                    {step.icon}
                  </div>
                  <h3 className="mb-3 text-white">
                    {t(step.titleRu, step.titleEn)}
                  </h3>
                  <p className="text-gray-400 flex-grow">
                    {t(step.descriptionRu, step.descriptionEn)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}