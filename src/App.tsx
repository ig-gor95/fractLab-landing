import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { HowItWorks } from './components/HowItWorks';
import { Comparison } from './components/Comparison';
import { Roles } from './components/Roles';
import { Tools } from './components/Tools';
import { CaseStudies } from './components/CaseStudies';
import { Pricing } from './components/Pricing';
import { Founder } from './components/Founder';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';
import { SEOHead } from './components/SEOHead';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black relative overflow-hidden">
        <SEOHead />
        
        {/* Animated particle background - оптимизирован */}
        <AnimatedBackground />
        
        {/* Ambient gradient orbs - Enhanced for premium look */}
        <div className="fixed inset-0 pointer-events-none opacity-50 overflow-hidden">
          <div 
            className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-3xl animate-pulse-subtle"
            style={{
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, rgba(168, 85, 247, 0.15) 50%, transparent 70%)'
            }}
          />
          <div 
            className="absolute top-1/4 -right-40 w-[700px] h-[700px] rounded-full blur-3xl animate-pulse-subtle"
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, rgba(236, 72, 153, 0.15) 50%, transparent 70%)',
              animationDelay: '2s'
            }}
          />
          <div 
            className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] rounded-full blur-3xl animate-pulse-subtle"
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(99, 102, 241, 0.1) 50%, transparent 70%)',
              animationDelay: '4s'
            }}
          />
        </div>
        
        {/* Subtle grain texture overlay */}
        <div 
          className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />
        
        <div className="relative z-10">
          <Navigation />
          <Hero />
          <Problem />
          <HowItWorks />
          <Comparison />
          <Roles />
          <CaseStudies />
          <Pricing />
          <Tools />
          <Founder />
          <FAQ />
          <CTA />
          <Footer />
        </div>
      </div>
    </LanguageProvider>
  );
}