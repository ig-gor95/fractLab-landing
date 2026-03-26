import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${ 
      isScrolled ? 'bg-black/80 backdrop-blur-xl shadow-2xl shadow-purple-500/10 border-b border-white/5' : 'bg-black/40 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button onClick={scrollToTop} className="flex items-center gap-3 group cursor-pointer">
            {/* Mini Logo */}
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-500 via-cyan-400 via-purple-500 to-blue-600 group-hover:scale-110 transition-transform duration-300 animate-gradient shadow-lg shadow-cyan-500/50" />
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
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold bg-gradient-to-r from-blue-400 via-cyan-400 via-purple-400 to-blue-300 bg-clip-text text-transparent tracking-tight animate-gradient group-hover:from-cyan-400 group-hover:to-blue-400 transition-all">
                FractLab
              </span>
              <span className="text-lg text-gray-400">-</span>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-tight animate-gradient" style={{ backgroundSize: '200% 100%' }}>
                {t('Аналитика по подписке', 'Fractional Analyst')}
              </span>
            </div>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('pricing')} className="text-gray-300 hover:text-white transition-colors">
              {t('Тарифы', 'Pricing')}
            </button>
            
            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-1">
              <button
                onClick={() => setLanguage('ru')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  language === 'ru' 
                    ? 'bg-white/10 text-white shadow-lg shadow-blue-500/20' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                RU
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  language === 'en' 
                    ? 'bg-white/10 text-white shadow-lg shadow-blue-500/20' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button onClick={() => scrollToSection('cta')} className="w-full px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold">
              {t('Начать', 'Get Started')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('pricing')} className="block w-full text-left py-2 text-gray-300 hover:text-white">
              {t('Тарифы', 'Pricing')}
            </button>
            
            {/* Mobile Language Switcher */}
            <div className="flex items-center gap-2 py-2">
              <Globe className="w-4 h-4 text-gray-400" />
              <div className="flex items-center gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-1 flex-1">
                <button
                  onClick={() => setLanguage('ru')}
                  className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${
                    language === 'ru' 
                      ? 'bg-white/10 text-white shadow-lg' 
                      : 'text-gray-400'
                  }`}
                >
                  RU
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${
                    language === 'en' 
                      ? 'bg-white/10 text-white shadow-lg' 
                      : 'text-gray-400'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <button onClick={() => scrollToSection('cta')} className="w-full px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold">
              {t('Начать', 'Get Started')}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}