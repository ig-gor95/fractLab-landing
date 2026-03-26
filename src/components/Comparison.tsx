import React from 'react';
import { X, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Comparison() {
  const { language, t } = useLanguage();
  
  const features = [
    { 
      nameRu: 'Долгосрочность', 
      nameEn: 'Long-term', 
      freelance: false, 
      fractlab: true 
    },
    { 
      nameRu: 'Гарантия качества', 
      nameEn: 'Quality guarantee', 
      freelance: false, 
      fractlab: true 
    },
    { 
      nameRu: 'Онбординг один раз', 
      nameEn: 'Onboarding once', 
      freelance: false, 
      fractlab: true 
    },
    { 
      nameRu: 'Чёткий SLA', 
      nameEn: 'Clear SLA', 
      freelance: false, 
      fractlab: true 
    },
    { 
      nameRu: 'Фиксированная цена на пакет', 
      nameEn: 'Fixed package price', 
      freelance: false, 
      fractlab: true 
    },
    { 
      nameRu: 'Прозрачность задач', 
      nameEn: 'Task transparency', 
      freelance: false, 
      fractlab: true 
    }
  ];

  return (
    <section className="px-4 py-12 md:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl md:text-5xl text-white">
            {t('Почему лучше фриланса', 'Why better than freelance')}
          </h2>
          <p className="text-gray-400 text-lg md:text-xl">
            {t(
              'Сравните преимущества fractional-модели',
              'Compare the advantages of the fractional model'
            )}
          </p>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl border-2 border-white/10 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-3 gap-2 md:gap-4 p-4 md:p-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
            <div></div>
            <div className="text-center">
              <div className="px-2 md:px-4 py-1.5 md:py-2 bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl border-2 border-white/20 inline-block text-sm md:text-base">
                <span className="text-gray-400">
                  {t('Фриланс', 'Freelance')}
                </span>
              </div>
            </div>
            <div className="text-center">
              <div className="px-2 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg md:rounded-xl inline-block shadow-xl shadow-blue-500/50 text-sm md:text-base">
                <span>FractLab</span>
              </div>
            </div>
          </div>
          
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 gap-2 md:gap-4 p-4 md:p-6 items-center ${
                index !== features.length - 1 ? 'border-b border-white/10' : ''
              } hover:bg-blue-500/10 transition-colors`}
            >
              <div className="text-gray-200 flex items-center text-sm md:text-base">
                {language === 'ru' ? feature.nameRu : feature.nameEn}
              </div>
              <div className="flex justify-center items-center">
                {feature.freelance ? (
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-green-500/20 backdrop-blur-sm rounded-lg md:rounded-xl flex items-center justify-center">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
                  </div>
                ) : (
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-red-500/20 backdrop-blur-sm rounded-lg md:rounded-xl flex items-center justify-center">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-red-400" />
                  </div>
                )}
              </div>
              <div className="flex justify-center items-center">
                {feature.fractlab ? (
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-green-500/20 backdrop-blur-sm rounded-lg md:rounded-xl flex items-center justify-center">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
                  </div>
                ) : (
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-red-500/20 backdrop-blur-sm rounded-lg md:rounded-xl flex items-center justify-center">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-red-400" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}