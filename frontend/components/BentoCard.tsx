'use client';

import type { ReactNode } from 'react';

interface BentoCardProps {
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
  accent?: 'violet' | 'red' | 'amber' | 'sky' | 'violetAlt' | 'green';
  interactive?: boolean;
}

const accentText: Record<string, string> = {
  violet: 'text-accent-bright',
  red: 'text-red-400',
  amber: 'text-amber-400',
  sky: 'text-sky-400',
  violetAlt: 'text-violet-400',
  green: 'text-success-bright',
};

export default function BentoCard({
  title,
  subtitle,
  icon,
  action,
  className = '',
  children,
  accent = 'violet',
  interactive = true,
}: BentoCardProps) {
  return (
    <section
      className={`group relative flex flex-col overflow-hidden rounded-card border border-white/[0.04] bg-[#151517] p-5 shadow-card transition-all duration-300 ${
        interactive ? 'hover:border-white/10 hover:bg-[#1C1C1F] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]' : ''
      } ${className}`}
      style={{ animation: 'fadeInUp 0.35s ease-out both' }}
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      {(title || icon || action) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="text-sm font-semibold text-zinc-100">{title}</h2>}
            {subtitle && (
              <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-500">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {action}
            {icon && (
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.04] ${accentText[accent]}`}
              >
                {icon}
              </span>
            )}
          </div>
        </header>
      )}
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}