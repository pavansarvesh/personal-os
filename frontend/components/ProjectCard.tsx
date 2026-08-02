import { CalendarClock, CheckCircle2, Target } from 'lucide-react';
import type { Project } from '@/lib/types';
import { daysUntil } from '@/lib/dates';

interface Props {
  project: Project;
  progress: number;
}

const statusStyles: Record<string, string> = {
  active: 'border-accent/20 bg-accent/10 text-accent-bright',
  completed: 'border-sky-500/20 bg-sky-500/10 text-sky-400',
  archived: 'border-white/10 bg-white/5 text-zinc-500',
};

export default function ProjectCard({ project, progress }: Props) {
  const completed = project.status === 'completed';
  const pct = Math.min(100, Math.max(0, progress));

  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/5 bg-base-800/80 p-5 shadow-card transition-all duration-200 hover:border-white/10 hover:bg-base-700/80">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            className={`truncate text-sm font-semibold ${
              completed ? 'text-zinc-500' : 'text-zinc-100'
            }`}
          >
            {project.name}
          </h3>
          {project.goal && (
            <p className="mt-1 line-clamp-2 text-xs text-zinc-500">{project.goal}</p>
          )}
        </div>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${statusStyles[project.status]}`}
        >
          {completed && <CheckCircle2 size={10} className="mr-1 inline" />}
          {project.status}
        </span>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
            Progress
          </span>
          <span className="font-tabular font-mono text-[11px] text-zinc-400">{pct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              completed
                ? 'bg-gradient-to-r from-sky-500 to-sky-400'
                : 'bg-gradient-to-r from-accent-dim to-accent-bright'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {project.deadline && !completed && (
        <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
          <CalendarClock size={12} className="text-zinc-600" />
          {daysUntil(project.deadline) < 0
            ? `Overdue by ${Math.abs(daysUntil(project.deadline))}d`
            : `${daysUntil(project.deadline)}d remaining`}
        </p>
      )}
      {project.deadline && completed && (
        <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-zinc-600">
          <Target size={12} />
          Closed
        </p>
      )}
    </div>
  );
}
