import React from 'react';

export function ProductCulture() {
  const values = [
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect x="8" y="24" width="6" height="16" rx="2" fill="currentColor" opacity="0.6"/>
          <rect x="18" y="18" width="6" height="22" rx="2" fill="currentColor" opacity="0.8"/>
          <rect x="28" y="12" width="6" height="28" rx="2" fill="currentColor"/>
          <path d="M10 12 L22 16 L32 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="10" cy="12" r="2.5" fill="currentColor"/>
          <circle cx="22" cy="16" r="2.5" fill="currentColor"/>
          <circle cx="32" cy="8" r="2.5" fill="currentColor"/>
        </svg>
      ),
      title: 'Data-driven подход',
      description: 'Все решения основаны на данных и метриках, а не на предположениях'
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="24" cy="24" r="3" fill="currentColor"/>
          <path d="M24 8 L24 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M24 32 L24 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M40 24 L32 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M16 24 L8 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Продуктовое мышление',
      description: 'Фокус на решении проблем пользователей и росте ключевых метрик'
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <path d="M12 36 L12 28 C12 24 14 20 24 20 C34 20 36 24 36 28 L36 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          <circle cx="24" cy="14" r="6" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <path d="M18 36 L30 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Экспертиза в продукте',
      description: 'Специалисты с опытом в продуктовых компаниях и стартапах'
    }
  ];

  return (
    <section className="px-4 py-12 md:py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 border-2 border-blue-300 rounded-full mb-6">
            <div className="w-2 h-2 bg-blue-600 rounded-full" />
            <span className="text-blue-900 text-sm md:text-base">Не просто исполнители</span>
          </div>
          <h2 className="mb-4 text-3xl md:text-5xl">Внедряем продуктовую культуру</h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
            Data-driven решения и метрики, а не только выполнение задач
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-300 hover:shadow-lg transition-all h-full">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-6 p-3 text-white">
                {value.icon}
              </div>
              <h3 className="mb-3 text-xl">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl mb-4">Наши специалисты — это продуктовые партнёры</h3>
            <p className="text-blue-100 text-lg leading-relaxed">
              Мы не просто аналитики, разработчики и AI-инженеры. Мы думаем о вашем продукте комплексно: 
              анализируем поведение пользователей, предлагаем гипотезы для роста, помогаем выстроить систему метрик 
              и принимать решения на основе данных. Каждый специалист FractLab — это усиление вашей продуктовой команды.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}