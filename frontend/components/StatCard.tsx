import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: number;
  delta?: string;
  deltaTone?: 'up' | 'down' | 'neutral';
  icon: ReactNode;
  accent: string;
  hint: string;
}

const deltaTone: Record<string, string> = {
  up: 'text-accent-bright',
  down: 'text-red-400',
  neutral: 'text-zinc-400',
};

export default function StatCard({
  label,
  value,
  delta,
  deltaTone: tone = 'neutral',
  icon,
  accent,
  hint,
}: StatCardProps) {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/5 bg-base-800/80 p-5 shadow-card backdrop-blur-sm transition-all duration-200 hover:border-white/10 hover:bg-base-700/80">
      <div className="flex items-start justify-between">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-lg text-base-900"
          style={{ backgroundColor: accent }}
        >
          {icon}
        </span>
        {delta && (
          <span
            className={`rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] ${deltaTone[tone]}`}
          >
            {delta}
          </span>
        )}
      </div>
      <div className="mt-5">
        <p className="font-tabular font-mono text-3xl font-semibold tracking-tight text-zinc-50">
          {value}
        </p>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
          {label}
        </p>
        <p className="mt-1 font-mono text-[11px] text-zinc-600">{hint}</p>
      </div>
      <span
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
}
