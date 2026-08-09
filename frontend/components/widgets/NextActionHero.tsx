'use client';

import { BellRing, CalendarClock, Check, Clock, Sparkles, Zap } from 'lucide-react';
import type { WidgetNextAction } from '@/lib/widget-data';

interface Props {
  action: WidgetNextAction;
}

export default function NextActionHero({ action }: Props) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-medium text-accent-bright">
            <Sparkles size={12} />
            Next Action
          </span>
          <span className="rounded-full bg-red-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-red-400">
            P{action.priority}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
          {action.title}
        </h3>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
            {action.project}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} className="text-zinc-500" />
            {action.estimated_minutes} min
          </span>
          <span className="flex items-center gap-1.5 text-amber-400">
            <CalendarClock size={13} />
            {action.due}
          </span>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center gap-2">
          <button
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-accent py-3 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:bg-accent-dim active:scale-[0.98]"
          >
            <Zap size={16} fill="currentColor" />
            Start Working
          </button>
          <button
            aria-label="Snooze"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 text-zinc-400 transition-all duration-200 hover:bg-white/5 hover:text-zinc-100 active:scale-[0.95]"
          >
            <BellRing size={16} />
          </button>
          <button
            aria-label="Done"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 text-zinc-400 transition-all duration-200 hover:bg-success/10 hover:text-success-bright active:scale-[0.95]"
          >
            <Check size={16} />
          </button>
        </div>

        <p className="mt-4 flex items-start gap-2 rounded-2xl bg-accent/[0.06] px-3.5 py-3 text-[12.5px] leading-relaxed text-zinc-400">
          <Sparkles size={14} className="mt-0.5 shrink-0 text-accent-bright" />
          {action.reasoning}
        </p>
      </div>
    </div>
  );
}