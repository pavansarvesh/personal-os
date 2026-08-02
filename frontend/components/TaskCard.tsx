import { Archive, CalendarClock, CheckCircle2, Clock } from 'lucide-react';
import type { Task } from '@/lib/types';
import { formatDue } from '@/lib/dates';
import { priorityColorFor } from '@/lib/mock-data';

interface Props {
  task: Task;
  onComplete?: () => void;
  onArchive?: () => void;
}

export default function TaskCard({ task, onComplete, onArchive }: Props) {
  const color = priorityColorFor(task.priority);
  const done = task.status === 'completed';

  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/5 bg-base-800/80 p-4 shadow-card transition-all duration-200 hover:border-white/10 hover:bg-base-700/80">
      <div className="flex items-start gap-3">
        <button
          onClick={onComplete}
          aria-label={done ? 'Completed' : 'Mark complete'}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
            done
              ? 'border-success bg-success/20 text-success-bright'
              : 'border-zinc-600 text-transparent hover:border-success hover:text-success/60'
          }`}
        >
          <CheckCircle2 size={14} />
        </button>

        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-medium ${
              done ? 'text-zinc-500 line-through decoration-zinc-600' : 'text-zinc-100'
            }`}
          >
            {task.title}
          </p>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs text-zinc-500">{task.description}</p>
          )}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span
              className="flex items-center gap-1.5 font-mono text-[11px] font-semibold"
              style={{ color }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              P{task.priority}
            </span>
            {task.due_date && (
              <span
                className={`flex items-center gap-1 font-mono text-[11px] ${
                  !done && new Date(task.due_date) < new Date()
                    ? 'text-red-400'
                    : 'text-zinc-500'
                }`}
              >
                <CalendarClock size={12} />
                {formatDue(task.due_date)}
              </span>
            )}
            {task.estimated_minutes != null && (
              <span className="flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                <Clock size={12} />
                {task.estimated_minutes}m
              </span>
            )}
          </div>
        </div>

        {onArchive && (
          <button
            onClick={onArchive}
            aria-label="Archive task"
            className="shrink-0 rounded-md p-1.5 text-zinc-600 opacity-0 transition-all hover:bg-white/5 hover:text-zinc-300 group-hover:opacity-100"
          >
            <Archive size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
