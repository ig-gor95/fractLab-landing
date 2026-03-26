import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function FAQ() {
  const { language, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      questionRu: 'Какие задачи можно делегировать?',
      questionEn: 'What tasks can I delegate?',
      answerRu: 'Любые задачи по продуктовой аналитике: BI дашборды, SQL запросы, A/B тесты, анализ метрик, парсинг данных, гипотезы для роста. Главное — чёткая постановка и приоритизация.',
      answerEn: 'Any product analytics tasks: BI dashboards, SQL queries, A/B tests, metrics analysis, data parsing, growth hypotheses. The main thing is clear task setting and prioritization.'
    },
    {
      questionRu: 'Как гарантируется качество работы?',
      questionEn: 'How is work quality guaranteed?',
      answerRu: 'Все задачи проходят peer review, работаем по best practices. SLA гарантирует скорость реакции (от 4 до 24 часов), а регулярные синки обеспечивают полную прозрачность прогресса.',
      answerEn: 'All tasks go through peer review, we work by best practices. SLA guarantees response time (from 4 to 24 hours), and regular syncs ensure full progress transparency.'
    },
    {
      questionRu: 'Что включает Backend и AI Engineering?',
      questionEn: 'What is included in Backend and AI Engineering?',
      answerRu: 'Это опциональные услуги по запросу. Backend: интеграции с API, скрипты автоматизации, поддержка кода. AI: интеграция GPT API, AI-боты, embeddings. Идеально для комплексных проектов с аналитикой.',
      answerEn: 'These are optional services on request. Backend: API integrations, automation scripts, code support. AI: GPT API integration, AI bots, embeddings. Perfect for complex projects with analytics.'
    },
    {
      questionRu: 'Можно ли изменить тариф?',
      questionEn: 'Can I change the plan?',
      answerRu: 'Да, можно перейти на другой план в любой момент. Пересчёт происходит пропорционально с начала следующего периода.',
      answerEn: 'Yes, you can switch to another plan at any time. The recalculation happens proportionally from the beginning of the next period.'
    },
    {
      questionRu: 'Как оплачивать — ежемесячно?',
      questionEn: 'How to pay — monthly?',
      answerRu: 'Да, подписка продлевается автоматически каждый месяц. Можно отменить в любой момент без штрафов.',
      answerEn: 'Yes, subscription renews automatically every month. You can cancel at any time without penalties.'
    }
  ];

  return (
    <section id="faq" className="px-4 py-16 md:py-28">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6 backdrop-blur-sm shadow-lg">
            <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
            <span className="text-sm font-medium text-gray-300">FAQ</span>
          </div>
          <h2 className="mb-5 text-4xl md:text-6xl text-white">
            {t('Частые вопросы', 'Frequently asked questions')}
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            {t(
              'Всё, что нужно знать о подписке',
              'Everything you need to know about subscription'
            )}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl rounded-xl border-2 border-white/10 hover:border-blue-500/50 transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-medium text-white pr-4">
                  {language === 'ru' ? faq.questionRu : faq.questionEn}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5 pt-2">
                  <p className="text-gray-400 leading-relaxed">
                    {language === 'ru' ? faq.answerRu : faq.answerEn}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex flex-col items-center gap-4 px-8 py-8 bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-2xl">
            <p className="text-white font-medium text-lg">
              {t(
                'Не нашли ответ на свой вопрос?',
                'Didn\'t find the answer to your question?'
              )}
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('cta');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 font-medium"
            >
              {t('Написать нам', 'Contact us')}
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}