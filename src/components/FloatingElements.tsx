import React from 'react';
import { motion } from 'motion/react';

export function FloatingElements() {
  const elements = [
    { 
      type: 'cube',
      size: 80,
      top: '10%',
      left: '5%',
      delay: 0,
      duration: 20,
      color: 'from-blue-400 to-cyan-400'
    },
    { 
      type: 'circle',
      size: 60,
      top: '20%',
      right: '8%',
      delay: 2,
      duration: 25,
      color: 'from-purple-400 to-pink-400'
    },
    { 
      type: 'triangle',
      size: 70,
      bottom: '15%',
      left: '10%',
      delay: 1,
      duration: 22,
      color: 'from-indigo-400 to-purple-400'
    },
    { 
      type: 'square',
      size: 50,
      top: '60%',
      right: '5%',
      delay: 3,
      duration: 18,
      color: 'from-blue-500 to-purple-500'
    }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute bg-gradient-to-br ${element.color} opacity-10 blur-sm`}
          style={{
            width: element.size,
            height: element.size,
            top: element.top,
            bottom: element.bottom,
            left: element.left,
            right: element.right,
            borderRadius: element.type === 'circle' ? '50%' : 
                          element.type === 'cube' ? '24px' : 
                          element.type === 'square' ? '12px' : '0'
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Дополнительные мелкие элементы */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
