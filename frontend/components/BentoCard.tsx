import type { ReactNode } from 'react';

interface BentoCardProps {
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
  accent?: 'orange' | 'red' | 'amber' | 'sky' | 'violet';
}

const accentBar: Record<string, string> = {
  orange: 'bg-accent/70',
  red: 'bg-red-500/70',
  amber: 'bg-amber-500/70',
  sky: 'bg-sky-500/70',
  violet: 'bg-violet-500/70',
};

const accentText: Record<string, string> = {
  orange: 'text-accent-bright',
  red: 'text-red-400',
  amber: 'text-amber-400',
  sky: 'text-sky-400',
  violet: 'text-violet-400',
};

export default function BentoCard({
  title,
  subtitle,
  icon,
  action,
  className = '',
  children,
  accent = 'orange',
}: BentoCardProps) {
  return (
    <section
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-white/5 bg-base-800/80 p-5 shadow-card backdrop-blur-sm transition-all duration-200 hover:border-white/10 hover:bg-base-700/80 ${className}`}
    >
      <span
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent`}
      />
      {(title || icon || action) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title && (
              <h2 className="text-sm font-semibold text-zinc-100">{title}</h2>
            )}
            {subtitle && (
              <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {action}
            {icon && (
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ${accentText[accent]}`}
              >
                {icon}
              </span>
            )}
          </div>
        </header>
      )}
      <div className="min-h-0 flex-1">{children}</div>
      <span className={`absolute bottom-0 left-0 h-px w-full ${accentBar[accent]} opacity-0 transition-opacity duration-300 group-hover:opacity-60`} />
    </section>
  );
}
