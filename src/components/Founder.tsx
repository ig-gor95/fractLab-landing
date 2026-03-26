import React from 'react';
import { Linkedin, Send, Briefcase, GraduationCap, Sparkles, TrendingUp, FlaskConical, Database, Code2, BarChart3, Activity, Zap, Github, ExternalLink, Rocket, Building2, Smartphone, Phone, LineChart, Mic, LayoutDashboard, TestTube2, Target, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import screenMeImg from 'figma:asset/0bc4ae39b981124639f37643064868f022911096.png';
import aiCallImg from 'figma:asset/ad1f31a3ef565a54e8becde6ac1b3b365513feb4.png';

export function Founder() {
  const { t } = useLanguage();

  const techStack = [
    { name: 'A/B testing', icon: FlaskConical },
    { name: 'SQL', icon: Database },
    { name: 'Python', icon: Code2 },
    { name: 'Tableau', icon: BarChart3 },
    { name: 'Event tracking', icon: Activity },
    { name: 'Amplitude', icon: Zap },
    { name: 'Looker', icon: LineChart },
    { name: 'Audio analytics', icon: Mic },
  ];

  return (
    <section id="founder" className="px-4 py-16 md:py-24 relative overflow-hidden">
      {/* Decorative animated orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-subtle" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="px-5 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30 text-blue-400 rounded-full text-sm font-semibold shadow-xl shadow-blue-500/20">
              {t('Кто за этим стоит', 'Who\'s behind this')}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl text-white mb-4 font-bold">
            {t('О команде', 'About Team')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t(
              'Экспертиза, построенная на опыте работы с лидерами индустрии',
              'Expertise built from working with industry leaders'
            )}
          </p>
        </div>

        {/* Main Card */}
        <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl hover:border-blue-500/40 transition-all duration-500 hover:shadow-blue-500/20">
          <div className="p-8 md:p-10">
              <div className="mb-8">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  {t('София Пашкевич', 'Sofia Pashkevich')}
                </h3>
                <p className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text font-semibold text-lg">
                  Senior Product Analyst
                </p>
              </div>

              {/* Key Points */}
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4 group/item hover:translate-x-2 transition-transform duration-300">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 border border-blue-500/30 group-hover/item:border-blue-400/50 transition-all">
                    <TrendingUp className="w-6 h-6 text-blue-400 group-hover/item:scale-110 transition-transform" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1.5 text-lg">
                      {t('5+ лет в продуктовой аналитике', '5+ years in product analytics')}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {t(
                        'VK, Tinkoff, Rutube, MAGNIT — построение аналитики с нуля для финтеха и ecommerce',
                        'VK, Tinkoff, Rutube, MAGNIT — building analytics from scratch for fintech & ecommerce'
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group/item hover:translate-x-2 transition-transform duration-300">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0 border border-cyan-500/30 group-hover/item:border-cyan-400/50 transition-all">
                    <Briefcase className="w-6 h-6 text-cyan-400 group-hover/item:scale-110 transition-transform" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold mb-3 text-lg">
                      {t('Технологический стэк', 'Technology Stack')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {techStack.map((tech, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <tech.icon className="w-4 h-4 text-blue-400" />
                          <span className="text-gray-300 text-sm">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 group/item hover:translate-x-2 transition-transform duration-300">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0 border border-purple-500/30 group-hover/item:border-purple-400/50 transition-all">
                    <GraduationCap className="w-6 h-6 text-purple-400 group-hover/item:scale-110 transition-transform" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1.5 text-lg">
                      {t('Образование МФТИ', 'MIPT Education')}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {t(
                        'Магистр Data Science, бакалавр Business Informatics',
                        'Master\'s in Data Science, Bachelor\'s in Business Informatics'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div className="relative bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-5 border-l-4 border-blue-500 mb-8 backdrop-blur-sm hover:from-blue-500/15 hover:to-purple-500/15 transition-all duration-300">
                <div className="absolute top-3 left-4 text-blue-500/20 text-4xl font-serif">"</div>
                <p className="text-gray-200 italic text-sm leading-relaxed pl-6">
                  {t(
                    'Помогаю стартапам строить аналитику с нуля: от event tracking до A/B тестов. От нулевых данных до инсайтов, которые двигают продукт.',
                    'I help startups build analytics from scratch: from event tracking to A/B testing. From zero data to insights that drive product decisions.'
                  )}
                </p>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/sofia-ap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center gap-2.5 px-5 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 border border-blue-500/40 rounded-xl hover:from-blue-600/30 hover:to-blue-500/30 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all text-blue-400 text-sm font-semibold"
                >
                  <Linkedin className="w-5 h-5 group-hover/link:scale-110 transition-transform" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://t.me/Sofia_ap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center gap-2.5 px-5 py-3 bg-gradient-to-r from-cyan-600/20 to-cyan-500/20 border border-cyan-500/40 rounded-xl hover:from-cyan-600/30 hover:to-cyan-500/30 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 transition-all text-cyan-400 text-sm font-semibold"
                >
                  <Send className="w-5 h-5 group-hover/link:scale-110 transition-transform" />
                  <span>{t('Связаться', 'Contact me')}</span>
                </a>
                <a
                  href="https://t.me/analytics_and_magic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center gap-2.5 px-5 py-3 bg-gradient-to-r from-teal-600/20 to-teal-500/20 border border-teal-500/40 rounded-xl hover:from-teal-600/30 hover:to-teal-500/30 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/30 transition-all text-teal-400 text-sm font-semibold"
                >
                  <Send className="w-5 h-5 group-hover/link:scale-110 transition-transform" />
                  <span>{t('Канал', 'Channel')}</span>
                </a>
                <a
                  href="https://github.com/psonyaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center gap-2.5 px-5 py-3 bg-gradient-to-r from-gray-600/20 to-gray-500/20 border border-gray-500/40 rounded-xl hover:from-gray-600/30 hover:to-gray-500/30 hover:border-gray-400 hover:shadow-lg hover:shadow-gray-500/30 transition-all text-gray-400 text-sm font-semibold"
                >
                  <Github className="w-5 h-5 group-hover/link:scale-110 transition-transform" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
        </div>

        {/* Career Achievements Statistics */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="group bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl rounded-2xl border border-blue-500/20 p-6 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-500/30 flex items-center justify-center mb-4 border border-blue-400/40 group-hover:scale-110 transition-transform">
                <LayoutDashboard className="w-7 h-7 text-blue-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                100+
              </div>
              <p className="text-gray-400 text-sm font-medium">
                {t('Дашбордов построено', 'Dashboards built')}
              </p>
            </div>
          </div>

          <div className="group bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-6 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center mb-4 border border-purple-400/40 group-hover:scale-110 transition-transform">
                <TestTube2 className="w-7 h-7 text-purple-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                30+
              </div>
              <p className="text-gray-400 text-sm font-medium">
                {t('A/B тестов проведено', 'A/B tests conducted')}
              </p>
            </div>
          </div>

          <div className="group bg-gradient-to-br from-cyan-500/10 to-teal-500/10 backdrop-blur-xl rounded-2xl border border-cyan-500/20 p-6 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/30 to-teal-500/30 flex items-center justify-center mb-4 border border-cyan-400/40 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-cyan-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                5+
              </div>
              <p className="text-gray-400 text-sm font-medium">
                {t('Лет опыта', 'Years of experience')}
              </p>
            </div>
          </div>

          <div className="group bg-gradient-to-br from-indigo-500/10 to-violet-500/10 backdrop-blur-xl rounded-2xl border border-indigo-500/20 p-6 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/30 to-violet-500/30 flex items-center justify-center mb-4 border border-indigo-400/40 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-indigo-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                4
              </div>
              <p className="text-gray-400 text-sm font-medium">
                {t('Топовые компании', 'Top companies')}
              </p>
            </div>
          </div>
        </div>

        {/* Portfolio Section */}
        <div className="mt-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
            {t('Портфолио проектов', 'Project Portfolio')}
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* AI Call Analytics */}
            <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden hover:border-blue-500/40 transition-all duration-500 hover:shadow-blue-500/20">
              {/* Screenshot */}
              <div className="overflow-hidden bg-gradient-to-br from-blue-500/5 to-cyan-500/5 h-64">
                <img
                  src={aiCallImg}
                  alt="AI Call Analytics Dashboard"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                    <Phone className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-2">
                      {t('AI Call Analytics Platform', 'AI Call Analytics Platform')}
                    </h4>
                    <p className="text-gray-400 text-sm mb-3">
                      {t(
                        'Система обработки до 6,000 звонков в месяц с транскрибацией, определением ролей и анализом тональности',
                        'System processing up to 6,000 calls/month with transcription, role detection and sentiment analysis'
                      )}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400 text-xs">Speech-to-text</span>
                      <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400 text-xs">NER</span>
                      <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400 text-xs">PostgreSQL</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ScreenMe */}
            <a
              href="https://www.screenme.pro/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/40 transition-all duration-500 hover:shadow-purple-500/20"
            >
              {/* Screenshot */}
              <div className="overflow-hidden h-64">
                <img
                  src={screenMeImg}
                  alt="ScreenMe Platform"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0 border border-purple-500/30">
                    <Rocket className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-lg font-bold text-white">
                        ScreenMe
                      </h4>
                      <ExternalLink className="w-4 h-4 text-purple-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                    <p className="text-gray-400 text-sm mb-3">
                      {t(
                        'AI-платформа для автоматизации собеседований с кандидатами через интерактивные AI-интервью',
                        'AI-powered platform automating candidate screening through interactive AI interviews'
                      )}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-purple-400 text-xs">AI Dialogue</span>
                      <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-purple-400 text-xs">SaaS</span>
                      <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-purple-400 text-xs">Automation</span>
                    </div>
                  </div>
                </div>
              </div>
            </a>

            {/* Fintech Startup Analytics */}
            <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:border-cyan-500/40 transition-all duration-500 hover:shadow-cyan-500/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0 border border-cyan-500/30">
                  <Building2 className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-white mb-2">
                    {t('Аналитика для финтех стартапа', 'Analytics for Fintech Startup')}
                  </h4>
                  <p className="text-gray-400 text-sm mb-3">
                    {t(
                      'Построение продуктовой аналитики с нуля: дашборды в Tableau, воронки продаж, интеграция данных из CRM',
                      'Building product analytics from scratch: Tableau dashboards, sales funnels, CRM data integration'
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded text-cyan-400 text-xs">Tableau</span>
                    <span className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded text-cyan-400 text-xs">Sales funnel</span>
                    <span className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded text-cyan-400 text-xs">Data from CRM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Loyalty App Analytics */}
            <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:border-green-500/40 transition-all duration-500 hover:shadow-green-500/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center flex-shrink-0 border border-green-500/30">
                  <Smartphone className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-white mb-2">
                    {t('Аналитика приложения лояльности', 'Loyalty App Analytics')}
                  </h4>
                  <p className="text-gray-400 text-sm mb-3">
                    {t(
                      'Внедрение системы аналитики для мобильного приложения лояльности: воронки, когорты, метрики удержания',
                      'Analytics system implementation for loyalty mobile app: funnels, cohorts, retention metrics'
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-green-400 text-xs">Mobile</span>
                    <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-green-400 text-xs">Retention</span>
                    <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-green-400 text-xs">Cohorts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}