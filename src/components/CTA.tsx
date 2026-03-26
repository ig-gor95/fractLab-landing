import React, { useState } from 'react';
import { Send, Clock, Shield, CheckCircle, Sparkles, Award, Zap } from 'lucide-react';
import { AnalystIcon, BackendIcon, AIIcon } from './RoleIcons';
import { useLanguage } from '../contexts/LanguageContext';
import { GOOGLE_SCRIPT_URL } from '../config';

export function CTA() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    contactType: 'email',
    contact: '',
    role: 'analyst',
    description: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({
    contact: ''
  });

  const validateContact = (type: string, value: string): string => {
    if (!value) return '';
    
    if (type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return t('Введите корректный email адрес', 'Enter a valid email address');
      }
    } else if (type === 'phone') {
      // Удаляем все нецифровые символы для проверки
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 11) {
        return t('Введите корректный номер телефона', 'Enter a valid phone number');
      }
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Финальная валидация перед отправкой
    const contactError = validateContact(formData.contactType, formData.contact);
    if (contactError) {
      setErrors({ contact: contactError });
      return;
    }

    try {
      console.log('Отправка данных:', formData);
      console.log('URL:', GOOGLE_SCRIPT_URL);

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      console.log('Ответ получен:', response);

      // При mode: 'no-cors' response.json() не работает, поэтому считаем успешным если нет ошибки
      console.log('Form submitted successfully:', formData);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', contactType: 'email', contact: '', role: 'analyst', description: '' });
        setErrors({ contact: '' });
      }, 3000);

    } catch (error) {
      console.error('Error submitting form:', error);
      alert(t('Ошибка при отправке формы. Попробуйте позже.', 'Error submitting form. Please try again later.'));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    // Специальная обработка для смены типа контакта
    if (name === 'contactType') {
      setFormData({
        ...formData,
        contactType: value,
        contact: '' // Очищаем поле контакта при смене типа
      });
      setErrors({ contact: '' });
      return;
    }

    // Обычное обновление для остальных полей
    setFormData({
      ...formData,
      [name]: value
    });

    // Валидация контакта при вводе
    if (name === 'contact') {
      const error = validateContact(formData.contactType, value);
      setErrors({ contact: error });
    }
  };

  return (
    <section id="cta" className="relative px-4 py-12 md:py-16 overflow-hidden">
      {/* Анимированные декоративные элементы */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse-subtle" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-4 shadow-lg">
            <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
            <span className="text-white text-xs sm:text-sm font-medium">
              {t('Начните уже сегодня', 'Start today')}
            </span>
          </div>
          <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl leading-tight text-white drop-shadow-lg px-4">
            {t('Готовы подключить аналитика?', 'Ready to get an analyst?')}
          </h2>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
            {t(
              'Оставьте заявку — ответим и предложим план за 24 часа',
              'Leave a request — we\'ll respond and propose a plan within 24 hours'
            )}
          </p>
        </div>

        {submitted ? (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 md:p-16 text-center shadow-2xl animate-fadeIn">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-500/50">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-4xl text-white mb-4">
              {t('Заявка отправлена!', 'Request sent!')}
            </h3>
            <p className="text-gray-300 text-xl">
              {t(
                'Наш менеджер свяжется с вами в течение 24 часов',
                'Our manager will contact you within 24 hours'
              )}
            </p>
          </div>
        ) : (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            {/* Верхняя панель с преимуществами */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 px-8 py-6 border-b-2 border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/50">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-medium">{t('Быстрый старт', 'Fast start')}</div>
                    <div className="text-sm text-gray-400">{t('Ответ за 24 часа', 'Response in 24 hours')}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/50">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-medium">{t('Топ специалисты', 'Top specialists')}</div>
                    <div className="text-sm text-gray-400">{t('Проверенные профессионалы', 'Verified professionals')}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Форма */}
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="block text-white mb-2 font-medium">
                    {t('Ваше имя', 'Your name')} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition-all hover:border-white/30 text-white placeholder-gray-500 backdrop-blur-sm"
                    placeholder={language === 'ru' ? 'Иван Петров' : 'John Doe'}
                  />
                </div>

                <div>
                  <label htmlFor="contactType" className="block text-white mb-2 font-medium">
                    {t('Способ связ', 'Contact method')} *
                  </label>
                  <div className="relative">
                    <select
                      id="contactType"
                      name="contactType"
                      value={formData.contactType}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition-all appearance-none cursor-pointer hover:border-white/30 text-white backdrop-blur-sm"
                      style={{ 
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23FFFFFF'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.5rem'
                      }}
                    >
                      <option value="email" className="bg-gray-900 text-white">Email</option>
                      <option value="phone" className="bg-gray-900 text-white">{t('Телефон', 'Phone')}</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="role" className="block text-white mb-2 font-medium">
                  {t('Какой специалист нужен', 'Which specialist do you need')} *
                </label>
                <div className="relative">
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition-all appearance-none cursor-pointer hover:border-white/30 text-white backdrop-blur-sm"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23FFFFFF'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 1rem center',
                      backgroundSize: '1.5rem'
                    }}
                  >
                    <option value="analyst" className="bg-gray-900 text-white">{t('Аналитик', 'Analyst')}</option>
                    <option value="backend" className="bg-gray-900 text-white">{t('Backend разработчик', 'Backend Developer')}</option>
                    <option value="ai" className="bg-gray-900 text-white">{t('AI инженер', 'AI Engineer')}</option>
                  </select>
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="contact" className="block text-white mb-2 font-medium">
                  {formData.contactType === 'email' ? 'Email *' : `${t('Телефон', 'Phone')} *`}
                </label>
                <input
                  type={formData.contactType === 'email' ? 'email' : 'tel'}
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className={`w-full px-5 py-3 bg-white/10 border-2 rounded-xl focus:outline-none transition-all text-white placeholder-gray-500 backdrop-blur-sm ${
                    errors.contact 
                      ? 'border-red-400/50 focus:ring-2 focus:ring-red-500 focus:border-red-500/50' 
                      : 'border-white/20 hover:border-white/30 focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50'
                  }`}
                  placeholder={formData.contactType === 'email' 
                    ? (language === 'ru' ? 'ivan@company.com' : 'john@company.com')
                    : '+7 (999) 123-45-67'}
                />
                {errors.contact && (
                  <p className="text-red-400 text-sm mt-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.contact}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="description" className="block text-white mb-2 font-medium">
                  {t('Опишите ваши задачи', 'Describe your tasks')}
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-5 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 resize-none transition-all hover:border-white/30 text-white placeholder-gray-500 backdrop-blur-sm"
                  placeholder={t(
                    'Например: Нужна помощь с настройкой BI дашбордов и анализом данных из базы PostgreSQL. Планируем около 20 часов работы в месяц.',
                    'For example: Need help setting up BI dashboards and analyzing data from PostgreSQL database. Planning about 20 hours of work per month.'
                  )}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-5 rounded-xl hover:from-blue-400 hover:to-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 text-lg font-semibold group relative overflow-hidden"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span>{t('Обсудить задачи', 'Discuss your needs')}</span>
              </button>

              <p className="text-gray-400 text-center mt-5 text-sm">
                {t(
                  'Отправляя форму, вы соглашаетесь с политикой конфиденциальности',
                  'By submitting the form, you agree to the privacy policy'
                )}
              </p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}