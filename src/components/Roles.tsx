import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { AnalystIcon, BackendIcon, AIIcon } from './RoleIcons';
import { useLanguage } from '../contexts/LanguageContext';

export function Roles() {
  const { language, t } = useLanguage();
  
  const mainRole = {
    icon: AnalystIcon,
    titleRu: 'Продуктовый аналитик',
    titleEn: 'Product Analyst',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    tasksRu: [
      'BI дашборды и отчёты',
      'SQL запросы и выгрузки',
      'A/B тестирование',
      'Анализ метрик продукта',
      'Парсинг данных из разных источников',
      'Гипотезы для роста',
      'Помощь в проведении тех. собеседований'
    ],
    tasksEn: [
      'BI dashboards and reports',
      'SQL queries and exports',
      'A/B testing',
      'Product metrics analysis',
      'Data parsing from various sources',
      'Growth hypotheses',
      'Help with tech interviews'
    ]
  };

  const optionalRoles = [
    {
      icon: BackendIcon,
      titleRu: 'Backend Development',
      titleEn: 'Backend Development',
      gradient: 'from-purple-500 to-pink-500',
      tasksRu: [
        'Интеграции с API',
        'Мелкие правки в коде',
        'Скрипты автоматизации',
        'Поддержка кода'
      ],
      tasksEn: [
        'API integrations',
        'Minor code fixes',
        'Automation scripts',
        'Code support'
      ]
    },
    {
      icon: AIIcon,
      titleRu: 'AI Engineering',
      titleEn: 'AI Engineering',
      gradient: 'from-indigo-500 to-purple-500',
      tasksRu: [
        'Интеграция GPT API',
        'AI-боты и чат-боты',
        'Embeddings и поиск',
        'Классификация данных'
      ],
      tasksEn: [
        'GPT API integration',
        'AI bots and chatbots',
        'Embeddings and search',
        'Data classification'
      ]
    }
  ];

  const scrollToCTA = () => {
    const element = document.getElementById('cta');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="roles" className="px-4 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border-2 border-blue-500/30 rounded-full mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <span className="text-blue-400 text-sm md:text-base">
              {t('Продуктовые роли', 'Product roles')}
            </span>
          </div>
          <h2 className="mb-4 text-3xl md:text-5xl text-white">
            {t('Роли для развития продукта', 'Roles for product growth')}
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            {t(
              'Специалисты, которые помогут усилить ваш продукт через Data-driven решения и продуктовое мышление',
              'Specialists who will help strengthen your product through Data-driven solutions and product thinking'
            )}
          </p>
        </div>
        
        {/* Main Role - Product Analyst */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative bg-white/5 backdrop-blur-xl border-3 border-blue-500/50 rounded-3xl p-8 md:p-10 shadow-2xl shadow-blue-500/20 ring-2 ring-blue-500/30">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-medium shadow-xl shadow-blue-500/50">
                {t('Основная услуга', 'Main service')}
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex flex-col items-center text-center md:w-1/3">
                <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${mainRole.gradient} flex items-center justify-center mb-4 p-6 shadow-xl shadow-blue-500/50 animate-gradient`}>
                  <mainRole.icon className="text-white" />
                </div>
                <h3 className="mb-2 text-2xl md:text-3xl text-white">
                  {t('Продуктовый аналитик', 'Product Analyst')}
                </h3>
                <div className="text-gray-400 text-sm mb-4">
                  {t('от 10+ часов в месяц', 'from 10+ hours per month')}
                </div>
              </div>
              
              <div className="md:w-2/3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {(language === 'ru' ? mainRole.tasksRu : mainRole.tasksEn).map((task, taskIndex) => (
                    <div key={taskIndex} className="flex items-start gap-2">
                      <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${mainRole.gradient} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-300 text-sm">{task}</span>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={scrollToCTA}
                  className={`w-full py-4 px-6 bg-gradient-to-r ${mainRole.gradient} text-white rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all flex items-center justify-center gap-2 group text-lg animate-gradient`}
                >
                  <span>{t('Подключить аналитика', 'Get an analyst')}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Optional Roles */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-2">
              <span className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm font-medium text-gray-400">
                {t('Опционально', 'Optional')}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              {t('Дополнительные услуги', 'Additional Services')}
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {optionalRoles.map((role, index) => (
              <div 
                key={index} 
                onClick={scrollToCTA}
                className="bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-2xl p-6 hover:border-purple-500/50 hover:bg-white/10 hover:shadow-2xl hover:shadow-purple-500/20 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center p-3 shadow-xl animate-gradient`}>
                    <role.icon className="text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-white">
                    {language === 'ru' ? role.titleRu : role.titleEn}
                  </h4>
                </div>
                
                <ul className="space-y-2 mb-4">
                  {(language === 'ru' ? role.tasksRu : role.tasksEn).map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0 mt-2" />
                      <span className="text-gray-300 text-sm">{task}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="text-purple-400 font-medium text-sm hover:text-purple-300 flex items-center gap-1">
                  {t('Обсудить детали', 'Discuss details')} →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}