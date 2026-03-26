import React from 'react';
import { Sparkles, ArrowRight, Code, Brain, Zap, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TiltCard } from './TiltCard';
import { MagneticButton } from './MagneticButton';

export function Pricing() {
  const { language, t } = useLanguage();
  
  const scrollToCTA = () => {
    const element = document.getElementById('cta');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-1.5 bg-blue-500/10 backdrop-blur-sm border border-blue-500/30 text-blue-400 rounded-full text-sm font-medium shadow-lg shadow-blue-500/20">
              {t('Прозрачное ценообразование', 'Transparent pricing')}
            </span>
          </div>
          <h2 className="mb-5 text-4xl md:text-6xl max-w-3xl mx-auto text-white">
            {t('Тарифы', 'Pricing')}
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            {t(
              'Начните с внедрения или подключите регулярную поддержку',
              'Start with implementation or get ongoing support'
            )}
          </p>
        </div>

        {/* Category Headers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6 max-w-6xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-xl shadow-blue-500/50">
              <Zap className="w-4 h-4" />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                {t('Внедрение', 'Implementation')}
              </h3>
            </div>
            <p className="text-gray-500 text-xs mt-2">
              {t('Разовый проект', 'One-time project')}
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-full shadow-xl shadow-teal-500/50">
              <TrendingUp className="w-4 h-4" />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                {t('Поддержка', 'Support')}
              </h3>
            </div>
            <p className="text-gray-500 text-xs mt-2">
              {t('Ежемесячня подписка', 'Monthly subscription')}
            </p>
          </div>
        </div>

        {/* Main Pricing Grid - All 4 cards in one grid with equal heights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16 max-w-6xl mx-auto auto-rows-fr">
          
          {/* Setup */}
          <TiltCard className="h-full">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/20 flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/50">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-white">Setup</h4>
                    <p className="text-blue-400 font-medium text-sm mb-2">
                      {t('Настройка с нуля', 'Setup from scratch')}
                    </p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center ml-3 backdrop-blur-sm">
                  <p className="text-xs text-gray-400">{t('от', 'from')}</p>
                  <p className="text-sm font-bold text-blue-400">{t('45000₽', '$500')}</p>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-4">
                {t('Event tracking, базовые дашборды, настройка воронок', 'Event tracking, basic dashboards, funnel setup')}
              </p>

              <div className="space-y-2 mb-4 flex-grow">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Аудит текущей аналитики', 'Current analytics audit')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">Event schema</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Базовые дашборды', 'Basic dashboards')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Документация', 'Documentation')}</span>
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 pb-4 border-b border-white/10">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t('Срок: 2-3 недели', 'Timeline: 2-3 weeks')}</span>
                </div>

                <MagneticButton
                  onClick={scrollToCTA}
                  className="w-full py-2.5 border border-blue-500/50 text-blue-400 rounded-lg font-medium hover:bg-blue-500/10 hover:border-blue-400 transition-all text-sm"
                >
                  {t('Обсудить проект', 'Discuss project')}
                </MagneticButton>
              </div>
            </div>
          </TiltCard>

          {/* Base */}
          <TiltCard className="h-full">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-green-500/50 transition-all hover:shadow-xl hover:shadow-green-500/20 flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center shadow-lg shadow-green-500/50">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-white">Base</h4>
                    <p className="text-green-400 font-medium text-sm mb-2">
                      {t('Текущая аналитика', 'Current analytics')}
                    </p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-lg text-center ml-3 backdrop-blur-sm">
                  <p className="text-xs text-gray-400">{t('от', 'from')}</p>
                  <p className="text-sm font-bold text-green-400">{t('27000₽', '$300')}</p>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-4">
                {t('Поддержка существующей аналитической системы', 'Support for existing analytics infrastructure')}
              </p>

              <div className="space-y-2 mb-4 flex-grow">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Поддержка метрик и дашбордов', 'Metrics & dashboards support')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Консультации по аналитике', 'Analytics consultations')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Регулярные отчёты', 'Regular reports')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Исправление багов', 'Bug fixes')}</span>
                </div>
              </div>

              <div className="mt-auto">
                <MagneticButton
                  onClick={scrollToCTA}
                  className="w-full py-2.5 border border-green-500/50 text-green-400 rounded-lg font-medium hover:bg-green-500/10 hover:border-green-400 transition-all text-sm"
                >
                  {t('Подключить', 'Connect')}
                </MagneticButton>
              </div>
            </div>
          </TiltCard>

          {/* Growth */}
          <TiltCard className="h-full">
            <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border-2 border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/30 transition-all flex flex-col h-full">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full text-xs font-bold shadow-xl shadow-purple-500/50 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{t('Под ключ', 'Turnkey')}</span>
                </div>
              </div>

              <div className="flex items-start justify-between mb-4 mt-2">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/50">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-white">Growth</h4>
                    <p className="text-purple-400 font-medium text-sm mb-2">
                      {t('Полное внедрение', 'Full implementation')}
                    </p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-lg text-center ml-3 backdrop-blur-sm">
                  <p className="text-xs text-gray-400">{t('от', 'from')}</p>
                  <p className="text-sm font-bold text-purple-400">{t('90000₽', '$1000')}</p>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-4">
                {t('Setup + A/B framework + продвинутые BI дашборды', 'Setup + A/B framework + advanced BI dashboards')}
              </p>

              <div className="space-y-2 mb-4 flex-grow">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Всё из Setup', 'Everything from Setup')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('A/B тестирование', 'A/B testing framework')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('BI дашборды (Tableau/Power BI)', 'BI dashboards (Tableau/Power BI)')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Модель атрибуции', 'Attribution model')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Onboarding команды', 'Team onboarding')}</span>
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 pb-4 border-b border-white/10">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t('Срок: 4-6 недель', 'Timeline: 4-6 weeks')}</span>
                </div>

                <MagneticButton
                  onClick={scrollToCTA}
                  className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:from-blue-400 hover:to-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-sm"
                >
                  {t('Обсудить проект', 'Discuss project')}
                </MagneticButton>
              </div>
            </div>
          </TiltCard>

          {/* Pro */}
          <TiltCard className="h-full">
            <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border-2 border-teal-500/50 hover:shadow-2xl hover:shadow-teal-500/30 transition-all flex flex-col h-full">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="px-3 py-1 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-full text-xs font-bold shadow-xl shadow-teal-500/50 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{t('Популярный', 'Popular')}</span>
                </div>
              </div>

              <div className="flex items-start justify-between mb-4 mt-2">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-teal-500/50">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-white">Pro</h4>
                    <p className="text-teal-400 font-medium text-sm mb-2">
                      {t('Активный рост', 'Active growth')}
                    </p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-teal-500/10 border border-teal-500/30 rounded-lg text-center ml-3 backdrop-blur-sm">
                  <p className="text-xs text-gray-400">{t('от', 'from')}</p>
                  <p className="text-sm font-bold text-teal-400">{t('63000₽', '$700')}</p>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-4">
                {t('Полный цикл продуктовой аналитики для растущих компаний', 'Full-cycle product analytics for growing companies')}
              </p>

              <div className="space-y-2 mb-4 flex-grow">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Всё из Base', 'Everything from Base')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('A/B тесты и гипотезы', 'A/B tests & hypotheses')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Продуктовые исследования', 'Product research')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Growth эксперименты', 'Growth experiments')}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{t('Приоритетная поддержка', 'Priority support')}</span>
                </div>
              </div>

              <div className="mt-auto">
                <MagneticButton
                  onClick={scrollToCTA}
                  className="w-full py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-lg font-semibold hover:from-teal-500 hover:to-emerald-500 hover:shadow-lg hover:shadow-teal-500/50 transition-all text-sm"
                >
                  {t('Подключить', 'Connect')}
                </MagneticButton>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Additional Services */}
        <div className="max-w-5xl mx-auto mt-20">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="px-4 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 text-gray-400 rounded-full text-sm font-medium">
                {t('Дополнительно', 'Add-ons')}
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">
              {t('Опциональные услуги', 'Optional services')}
            </h3>
            <p className="text-gray-400">
              {t(
                'Backend и AI Engineering — расширяем возможности вашего продукта',
                'Backend and AI Engineering — extending your product capabilities'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              onClick={scrollToCTA}
              className="group bg-white/5 backdrop-blur-xl border border-purple-500/30 rounded-xl p-5 hover:border-purple-500/50 hover:bg-white/10 hover:shadow-xl hover:shadow-purple-500/20 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-white">Backend Development</h4>
                  <p className="text-gray-400 text-sm">
                    {t('REST API, интеграции, БД, webhooks, payment systems', 'REST API, integrations, DB, webhooks, payment systems')}
                  </p>
                </div>
              </div>
              <div className="text-purple-400 font-medium text-sm group-hover:text-purple-300 flex items-center gap-1">
                {t('Обсудить детали', 'Discuss details')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div
              onClick={scrollToCTA}
              className="group bg-white/5 backdrop-blur-xl border border-orange-500/30 rounded-xl p-5 hover:border-orange-500/50 hover:bg-white/10 hover:shadow-xl hover:shadow-orange-500/20 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/50">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-white">AI Engineering</h4>
                  <p className="text-gray-400 text-sm">
                    {t('ChatGPT интеграции, обработка текста, рекомендации, AI автоматизация', 'ChatGPT integrations, text processing, recommendations, AI automation')}
                  </p>
                </div>
              </div>
              <div className="text-orange-400 font-medium text-sm group-hover:text-orange-300 flex items-center gap-1">
                {t('Обсудить детали', 'Discuss details')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-2xl p-8 border border-blue-500/30 shadow-2xl shadow-blue-500/20">
            <h3 className="text-xl font-bold mb-2 text-white">
              {t('Не уверены какой тариф выбрать?', 'Not sure which plan to choose?')}</h3>
            <p className="text-gray-300 mb-5">
              {t(
                'Поможем подобрать оптимальное решение для вашего бизнеса',
                "We'll help you find the perfect solution for your business"
              )}
            </p>
            <MagneticButton
              onClick={scrollToCTA}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:from-blue-400 hover:to-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-sm"
            >
              <span>{t('Получить консультацию', 'Get consultation')}</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}