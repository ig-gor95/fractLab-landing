import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export function FractLabLogo() {
  const { t } = useLanguage();
  
  return (
    <div className="relative inline-flex items-center gap-3 group">
      {/* Анимированная эмблема */}
      <div className="relative w-14 h-14">
        {/* Внешнее кольцо */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 via-purple-500 to-blue-600 animate-spin-slow shadow-2xl shadow-cyan-500/50" 
             style={{ animationDuration: '8s' }}>
        </div>
        
        {/* Средний слой */}
        <div className="absolute inset-1 rounded-xl bg-black">
        </div>
        
        {/* Внутренняя иконка */}
        <div className="absolute inset-2 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center animate-gradient shadow-xl shadow-cyan-500/30">
          <svg 
            className="w-6 h-6 text-white animate-pulse-subtle" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            {/* Фрактальная структура - кубики */}
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" className="opacity-50" />
          </svg>
        </div>
        
        {/* Светящийся эффект */}
        <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-blue-400/30 via-purple-400/20 to-cyan-400/30 blur-xl group-hover:blur-2xl transition-all animate-gradient" />
      </div>
      
      {/* Текст логотипа */}
      <div className="flex items-center gap-3">
        <span className="text-2xl bg-gradient-to-r from-blue-400 via-cyan-400 via-purple-400 to-blue-300 bg-clip-text text-transparent tracking-tight font-bold drop-shadow-lg animate-gradient">
          FractLab
        </span>
        <span className="text-2xl text-gray-400">-</span>
        <span className="text-2xl bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-tight font-bold drop-shadow-lg animate-gradient" style={{ backgroundSize: '200% 100%' }}>
          {t('Аналитика по подписке', 'Fractional Analyst')}
        </span>
      </div>
    </div>
  );
}