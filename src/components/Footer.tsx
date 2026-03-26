import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const { language, t } = useLanguage();
  
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4 group">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-500 via-cyan-400 via-purple-500 to-blue-600 animate-gradient shadow-lg shadow-cyan-500/50" />
                <div className="absolute inset-0.5 rounded-lg bg-black" />
                <div className="absolute inset-1 rounded-md bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center animate-gradient">
                  <svg 
                    className="w-5 h-5 text-white" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5"
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" className="opacity-50" />
                  </svg>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl bg-gradient-to-r from-blue-400 via-cyan-400 via-purple-400 to-blue-300 bg-clip-text text-transparent tracking-tight font-bold animate-gradient">FractLab</span>
                <span className="text-2xl text-gray-400">-</span>
                <span className="text-2xl bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-tight font-bold animate-gradient" style={{ backgroundSize: '200% 100%' }}>
                  {t('Аналитика по подписке', 'Fractional Analyst')}
                </span>
              </div>
            </div>
            <p className="text-gray-400 max-w-md mb-6">
              {t(
                'Продуктовая аналитика по подписке. Senior аналитик для стартапов и продуктовых компаний. Event tracking, A/B тесты, BI дашборды, метрики продукта.',
                'Product analytics by subscription. Senior analyst for startups and product companies. Event tracking, A/B tests, BI dashboards, product metrics.'
              )}
            </p>
            <div className="flex gap-4">
              <a href="mailto:admin@fractlab.com" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                <span>admin@fractlab.com</span>
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4">{t('Компания', 'Company')}</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">
                {t('Как работает', 'How it works')}
              </a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">
                {t('Тарифы', 'Pricing')}
              </a></li>
              <li><a href="#cta" className="hover:text-white transition-colors">
                {t('Контакты', 'Contact')}
              </a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 FractLab. {t('Все права защищены.', 'All rights reserved.')}
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="/Политика в отношении обработки персональных данных.pdf" download className="hover:text-white transition-colors">
                {t('Политика конфиденциальности', 'Privacy Policy')}
              </a>
              <a href="/ПУБЛИЧНАЯ ОФЕРТА.pdf" download className="hover:text-white transition-colors">
                {t('Условия использования', 'Terms of Service')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}