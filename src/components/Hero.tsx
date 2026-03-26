import React, { useEffect, useRef } from 'react';
import { ArrowRight, BarChart3, TrendingUp, Users } from 'lucide-react';
import { FractLabLogo } from './FractLabLogo';
import { FloatingElements } from './FloatingElements';
import { useLanguage } from '../contexts/LanguageContext';
import { useMouseParallax } from '../hooks/useParallax';
import { MagneticButton } from './MagneticButton';
import { TiltCard } from './TiltCard';

export function Hero() {
  const { language, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseParallax = useMouseParallax(15);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }> = [];

    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const benefits = [
    {
      icon: BarChart3,
      titleRu: 'Event tracking',
      titleEn: 'Event tracking',
      descRu: 'Настройка и аудит',
      descEn: 'Setup and audit'
    },
    {
      icon: TrendingUp,
      titleRu: 'A/B тесты',
      titleEn: 'A/B testing',
      descRu: 'Запуск и анализ',
      descEn: 'Launch and analysis'
    },
    {
      icon: Users,
      titleRu: 'BI дашборды',
      titleEn: 'BI dashboards',
      descRu: 'Метрики и визуализация',
      descEn: 'Metrics and visualization'
    }
  ];

  return (
    <section className="relative px-4 pt-32 pb-12 md:pt-40 md:pb-20 overflow-hidden">
      {/* Floating Elements */}
      <FloatingElements />
      
      {/* Background Canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full -z-10"
      />
      
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent -z-20" />
      
      <div className="max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-12">
          <FractLabLogo />
        </div>
        
        {/* Badge */}
        <div className="flex justify-center mb-8 px-4">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-2.5 bg-white/5 backdrop-blur-xl border-2 border-blue-500/30 rounded-full shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:border-blue-400/50 transition-all">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50" />
            <span className="text-white text-xs sm:text-sm md:text-base font-medium">
              {t(
                'Data-Driven аналитика',
                'Data-Driven Analytics'
              )}
            </span>
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="mb-6 text-4xl sm:text-5xl md:text-7xl bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent leading-tight px-4 drop-shadow-2xl">
            {t(
              'Продуктовая аналитика по подписке',
              'Product Analytics by subscription'
            )}
          </h1>
          
          <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed px-4">
            {t(
              'Event tracking, A/B тесты, BI дашборды и метрики продукта. Внедрение с нуля и ежемесячная поддержка.',
              'Event tracking, A/B tests, BI dashboards and product metrics. Implementation from scratch and monthly support.'
            )}
            <br />
            <span className="text-blue-400 font-medium">
              {t(
                'Принимайте решения на основе данных, а не интуиции.',
                'Make decisions based on data, not intuition.'
              )}
            </span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <MagneticButton 
              onClick={() => scrollToSection('cta')}
              className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-400 hover:to-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2 text-base sm:text-lg font-semibold"
            >
              <span>{t('Подключить аналитика', 'Get an analyst')}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm border-2 border-white/10 text-white rounded-xl hover:border-blue-500/50 hover:bg-white/10 hover:shadow-xl hover:shadow-blue-500/20 transition-all text-base sm:text-lg"
            >
              {t('Посмотреть тарифы', 'View pricing')}
            </button>
          </div>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <TiltCard
                key={index}
                className="group relative bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-2xl p-8 hover:border-blue-500/50 hover:bg-white/10 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 rounded-2xl transition-all duration-500" />
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 animate-gradient shadow-xl shadow-blue-500/50">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">
                    {language === 'ru' ? benefit.titleRu : benefit.titleEn}
                  </h3>
                  <p className="text-gray-400">
                    {language === 'ru' ? benefit.descRu : benefit.descEn}
                  </p>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-white/10">
          <div className="text-center">
            <div className="text-4xl md:text-5xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2 font-bold">5+</div>
            <div className="text-gray-400">{t('лет опыта', 'years experience')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2 font-bold">98%</div>
            <div className="text-gray-400">{t('SLA выполнения', 'SLA completion')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2 font-bold">{t('от 10+', 'from 10+')}</div>
            <div className="text-gray-400">{t('часов в месяц', 'hours/month')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}