import React from 'react';
import { CheckCircle, Clock, TrendingUp, FileText } from 'lucide-react';

export function Transparency() {
  const tasks = [
    { name: 'Настройка BI дашборда', status: 'Выполнено', hours: 4, progress: 100 },
    { name: 'SQL оптимизация запросов', status: 'В работе', hours: 2, progress: 60 },
    { name: 'A/B тест анализ', status: 'Запланировано', hours: 3, progress: 0 }
  ];

  return (
    <section className="px-4 py-10 md:py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 border-2 border-blue-300 rounded-full mb-4">
            <div className="w-2 h-2 bg-blue-600 rounded-full" />
            <span className="text-blue-900 text-sm">100% прозрачность</span>
          </div>
          <h2 className="mb-3 text-3xl md:text-4xl">Полный контроль работы</h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            Видите каждую задачу, каждый час и каждый результат
          </p>
        </div>
        
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl border-2 border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-5 md:p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg md:text-xl">Трекер задач специалиста</h3>
              <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg border-2 border-white/30">
                <span className="text-xs md:text-sm">Активный</span>
              </div>
            </div>
            <p className="text-blue-100 text-sm">Product Analyst • Тариф GROW • 20 ч/мес</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 p-5 md:p-6 bg-gradient-to-r from-gray-50 to-blue-50">
            {[
              { label: 'Использовано', value: '12 ч', color: 'blue', icon: Clock },
              { label: 'Осталось', value: '8 ч', color: 'green', icon: TrendingUp },
              { label: 'Задачи', value: '3', color: 'purple', icon: FileText },
              { label: 'SLA', value: '98%', color: 'orange', icon: CheckCircle }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-xl p-3 md:p-4 border-2 border-gray-200">
                <div className={`w-10 h-10 bg-${stat.color}-50 rounded-xl flex items-center justify-center mx-auto mb-2`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                </div>
                <div className={`text-2xl md:text-3xl text-${stat.color}-600 mb-1`}>{stat.value}</div>
                <div className="text-gray-600 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tasks */}
          <div className="p-5 md:p-6">
            <h4 className="mb-4 text-gray-900 text-base md:text-lg">Текущие задачи</h4>
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <div key={index} className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border-2 border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`w-3 h-3 rounded-full mt-1 ${
                        task.status === 'Выполнено' ? 'bg-green-500' :
                        task.status === 'В работе' ? 'bg-blue-500' :
                        'bg-gray-400'
                      }`} />
                      <div className="flex-1">
                        <div className="text-gray-900 mb-1.5 text-sm md:text-base">{task.name}</div>
                        <div className="flex items-center gap-2 text-xs md:text-sm">
                          <span className={`px-2 py-0.5 rounded-full ${
                            task.status === 'Выполнено' ? 'bg-green-100 text-green-700' :
                            task.status === 'В работе' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {task.status}
                          </span>
                          <span className="text-gray-600">{task.hours} ч</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      style={{ width: `${task.progress}%` }}
                      className={`h-full rounded-full transition-all duration-1000 ${
                        task.status === 'Выполнено' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        task.status === 'В работе' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                        'bg-gray-400'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-5 md:p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-t-2 border-gray-200">
            {[
              { icon: CheckCircle, label: 'Чёткий SLA', color: 'text-green-600' },
              { icon: Clock, label: 'Статус в реальном времени', color: 'text-blue-600' },
              { icon: FileText, label: 'Полная история', color: 'text-purple-600' },
              { icon: TrendingUp, label: 'Аналитика загрузки', color: 'text-orange-600' }
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-2 bg-white rounded-lg p-3 border-2 border-gray-200">
                <feature.icon className={`w-4 h-4 md:w-5 md:h-5 ${feature.color} flex-shrink-0`} />
                <span className="text-gray-700 text-xs md:text-sm">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}