'use client';

import { Check } from 'lucide-react';
import type { WidgetCriticalTask } from '@/lib/widget-data';

const priorityColor = (p: number) => (p >= 9 ? '#EF4444' : p >= 8 ? '#F59E0B' : '#22C55E');

interface Props {
  tasks: WidgetCriticalTask[];
}

export default function CriticalTasksWidget({ tasks }: Props) {
  return (
    <ul className="grid h-full grid-cols-1 gap-2 sm:grid-cols-2">
      {tasks.map((task) => {
        const color = priorityColor(task.priority);
        return (
          <li
            key={task.id}
            className="flex items-center gap-3 rounded-2xl bg-white/[0.02] px-3.5 py-3 transition-colors hover:bg-white/[0.05]"
          >
            <button
              aria-label="Complete task"
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                task.done
                  ? 'border-success bg-success/20 text-success-bright'
                  : 'border-zinc-600 text-transparent hover:border-success hover:text-success/60'
              }`}
            >
              <Check size={12} strokeWidth={3} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[13px] font-medium text-zinc-200">{task.title}</p>
                <span className="font-mono text-[10.5px] text-zinc-500">{task.due}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${task.progress}%`, backgroundColor: color }}
                  />
                </div>
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}