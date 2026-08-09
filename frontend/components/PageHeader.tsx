import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  actions?: ReactNode;
}

export default function PageHeader({ title, subtitle, icon, actions }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3 lg:mb-8 lg:gap-4">
      <div className="flex min-w-0 items-center gap-3">
        {icon && (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-accent-bright lg:h-10 lg:w-10">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h1 className="truncate font-mono text-lg font-semibold tracking-tight text-zinc-50 lg:text-xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-500 lg:text-xs">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}
