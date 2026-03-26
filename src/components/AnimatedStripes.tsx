import React from 'react';

export function AnimatedStripes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Диагональные движущиеся полоски */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-stripe-1"
          style={{ left: '5%', animationDelay: '0s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-purple-400 to-transparent animate-stripe-2"
          style={{ left: '15%', animationDelay: '1s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-pink-400 to-transparent animate-stripe-1"
          style={{ left: '25%', animationDelay: '2s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-stripe-2"
          style={{ left: '35%', animationDelay: '3s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-indigo-400 to-transparent animate-stripe-1"
          style={{ left: '45%', animationDelay: '0.5s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-purple-400 to-transparent animate-stripe-2"
          style={{ left: '55%', animationDelay: '1.5s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-stripe-1"
          style={{ left: '65%', animationDelay: '2.5s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-pink-400 to-transparent animate-stripe-2"
          style={{ left: '75%', animationDelay: '3.5s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-purple-400 to-transparent animate-stripe-1"
          style={{ left: '85%', animationDelay: '1.2s' }}
        />
        <div 
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-stripe-2"
          style={{ left: '95%', animationDelay: '2.8s' }}
        />
      </div>

      {/* Горизонтальные движущиеся полоски */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-stripe-horizontal-1"
          style={{ top: '10%', animationDelay: '0s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-stripe-horizontal-2"
          style={{ top: '20%', animationDelay: '2s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-pink-400 to-transparent animate-stripe-horizontal-1"
          style={{ top: '30%', animationDelay: '1s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-stripe-horizontal-2"
          style={{ top: '40%', animationDelay: '3s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-stripe-horizontal-1"
          style={{ top: '50%', animationDelay: '1.5s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-stripe-horizontal-2"
          style={{ top: '60%', animationDelay: '2.5s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-stripe-horizontal-1"
          style={{ top: '70%', animationDelay: '0.5s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-pink-400 to-transparent animate-stripe-horizontal-2"
          style={{ top: '80%', animationDelay: '3.5s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-stripe-horizontal-1"
          style={{ top: '90%', animationDelay: '1.8s' }}
        />
      </div>

      {/* Плавающие геометрические фигуры */}
      <div className="absolute inset-0 opacity-[0.06]">
        {/* Квадраты */}
        <div 
          className="absolute w-32 h-32 border-2 border-blue-400/50 rounded-2xl animate-float-1"
          style={{ left: '5%', top: '20%', animationDelay: '0s' }}
        />
        <div 
          className="absolute w-24 h-24 border-2 border-purple-400/50 rounded-xl animate-float-2"
          style={{ right: '10%', top: '40%', animationDelay: '1s' }}
        />
        <div 
          className="absolute w-40 h-40 border-2 border-pink-400/50 rounded-3xl animate-float-3"
          style={{ left: '15%', bottom: '15%', animationDelay: '2s' }}
        />
        <div 
          className="absolute w-28 h-28 border-2 border-cyan-400/50 rounded-2xl animate-float-1"
          style={{ right: '25%', bottom: '30%', animationDelay: '1.5s' }}
        />
        
        {/* Круги */}
        <div 
          className="absolute w-20 h-20 border-2 border-blue-400/50 rounded-full animate-float-2"
          style={{ right: '20%', top: '10%', animationDelay: '1.5s' }}
        />
        <div 
          className="absolute w-16 h-16 border-2 border-purple-400/50 rounded-full animate-float-1"
          style={{ left: '40%', top: '60%', animationDelay: '2.5s' }}
        />
        <div 
          className="absolute w-28 h-28 border-2 border-pink-400/50 rounded-full animate-float-3"
          style={{ right: '5%', bottom: '25%', animationDelay: '0.5s' }}
        />
        <div 
          className="absolute w-24 h-24 border-2 border-indigo-400/50 rounded-full animate-float-2"
          style={{ left: '60%', top: '35%', animationDelay: '3s' }}
        />
        <div 
          className="absolute w-18 h-18 border-2 border-cyan-400/50 rounded-full animate-float-1"
          style={{ left: '30%', bottom: '40%', animationDelay: '0.8s' }}
        />
        
        {/* Ромбы */}
        <div 
          className="absolute w-16 h-16 border-2 border-purple-400/50 animate-float-3"
          style={{ left: '70%', top: '25%', transform: 'rotate(45deg)', animationDelay: '1.2s' }}
        />
        <div 
          className="absolute w-20 h-20 border-2 border-blue-400/50 animate-float-1"
          style={{ left: '12%', top: '50%', transform: 'rotate(45deg)', animationDelay: '2.8s' }}
        />
        <div 
          className="absolute w-24 h-24 border-2 border-pink-400/50 animate-float-2"
          style={{ right: '35%', top: '15%', transform: 'rotate(45deg)', animationDelay: '0.3s' }}
        />
      </div>

      {/* Сетка с движением */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div 
          className="absolute inset-0 animate-grid-move"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(99, 102, 241, 0.4) 1px, transparent 1px),
              linear-gradient(rgba(168, 85, 247, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      {/* Дополнительные движущиеся блоки */}
      <div className="absolute inset-0 opacity-[0.04]">
        {/* Маленькие быстрые блоки */}
        <div 
          className="absolute w-3 h-3 bg-blue-400 rounded-full animate-stripe-1"
          style={{ left: '20%', top: '0', animationDuration: '12s', animationDelay: '0s' }}
        />
        <div 
          className="absolute w-2 h-2 bg-purple-400 rounded-full animate-stripe-2"
          style={{ left: '50%', top: '100%', animationDuration: '14s', animationDelay: '1s' }}
        />
        <div 
          className="absolute w-4 h-4 bg-pink-400 rounded-full animate-stripe-1"
          style={{ left: '80%', top: '0', animationDuration: '16s', animationDelay: '2s' }}
        />
        <div 
          className="absolute w-3 h-3 bg-cyan-400 rounded-full animate-stripe-2"
          style={{ left: '35%', top: '100%', animationDuration: '13s', animationDelay: '0.5s' }}
        />
        <div 
          className="absolute w-2 h-2 bg-indigo-400 rounded-full animate-stripe-1"
          style={{ left: '65%', top: '0', animationDuration: '15s', animationDelay: '1.5s' }}
        />
      </div>
    </div>
  );
}