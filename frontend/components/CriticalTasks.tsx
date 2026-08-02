import { AlertTriangle, Flame } from 'lucide-react';
import type { Task } from '@/lib/types';
import { daysUntil, formatDue } from '@/lib/dates';

interface Props {
  tasks: Task[];
}

export default function CriticalTasks({ tasks }: Props) {
  if (tasks.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-6 text-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-accent-bright">
          <Flame size={18} />
        </span>
        <p className="mt-3 text-sm text-zinc-400">No critical tasks</p>
        <p className="mt-1 font-mono text-[11px] text-zinc-600">priority &gt;= 9 is clear</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => {
        const overdue = task.due_date && new Date(task.due_date) < new Date();
        return (
          <li
            key={task.id}
            className="flex items-center gap-3 rounded-lg border border-red-500/10 bg-red-500/5 px-3 py-2.5 transition-colors hover:border-red-500/25"
          >
            <AlertTriangle size={15} className="shrink-0 text-red-400" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-100">{task.title}</p>
              {task.due_date && (
                <p
                  className={`mt-0.5 font-mono text-[11px] ${
                    overdue ? 'text-red-400' : 'text-zinc-500'
                  }`}
                >
                  {overdue ? `Overdue by ${daysUntil(task.due_date)}d` : formatDue(task.due_date)}
                </p>
              )}
            </div>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-red-500/15 font-mono text-[11px] font-bold text-red-400">
              {task.priority}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
