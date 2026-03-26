import React from 'react';

export function AnalystIcon({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="24" width="8" height="28" rx="2" fill="currentColor" opacity="0.6"/>
      <rect x="20" y="16" width="8" height="36" rx="2" fill="currentColor" opacity="0.8"/>
      <rect x="32" y="20" width="8" height="32" rx="2" fill="currentColor"/>
      <rect x="44" y="12" width="8" height="40" rx="2" fill="currentColor" opacity="0.9"/>
      <path d="M10 12 L26 18 L38 14 L50 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
      <circle cx="10" cy="12" r="3" fill="currentColor"/>
      <circle cx="26" cy="18" r="3" fill="currentColor"/>
      <circle cx="38" cy="14" r="3" fill="currentColor"/>
      <circle cx="50" cy="8" r="3" fill="currentColor"/>
    </svg>
  );
}

export function BackendIcon({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="48" height="48" rx="6" stroke="currentColor" strokeWidth="2.5" fill="none"/>
      <path d="M20 22 L28 32 L20 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="34" y1="38" x2="44" y2="38" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="32" cy="12" r="2" fill="currentColor"/>
      <circle cx="32" cy="52" r="2" fill="currentColor"/>
      <circle cx="12" cy="32" r="2" fill="currentColor"/>
      <circle cx="52" cy="32" r="2" fill="currentColor"/>
    </svg>
  );
}

export function AIIcon({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2.5" fill="none"/>
      <circle cx="32" cy="32" r="12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6"/>
      <circle cx="32" cy="32" r="4" fill="currentColor"/>
      <path d="M32 12 L32 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M32 60 L32 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M52 32 L60 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M4 32 L12 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M46 46 L52 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M18 18 L12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M46 18 L52 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M18 46 L12 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}
