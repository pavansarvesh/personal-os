import { ArrowRight, Trophy } from 'lucide-react';
import type { NextAction } from '@/lib/types';

interface Props {
  actions: NextAction[];
}

export default function NextActions({ actions }: Props) {
  const max = actions[0]?.score ?? 1;

  return (
    <ul className="space-y-1">
      {actions.map((action, i) => {
        const pct = Math.max(12, Math.round((action.score / max) * 100));
        return (
          <li
            key={action.task_id}
            className="group flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/5"
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${
                i === 0
                  ? 'bg-accent/15 text-accent-bright'
                  : 'bg-white/5 text-zinc-400'
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-200">{action.title}</p>
              <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent-bright transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="font-tabular font-mono text-xs text-zinc-400">
                {action.score}
              </span>
              <ArrowRight
                size={14}
                className="text-zinc-600 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          </li>
        );
      })}
      <li className="flex items-center gap-2 px-2 pt-3 font-mono text-[11px] text-zinc-600">
        <Trophy size={12} className="text-accent-bright" />
        Ranked by AI priority score
      </li>
    </ul>
  );
}
