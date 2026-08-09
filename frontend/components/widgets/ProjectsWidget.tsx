import CircularProgress from '@/components/charts/CircularProgress';
import { AlertCircle, CheckCircle2, Flag, MinusCircle } from 'lucide-react';
import type { WidgetProject } from '@/lib/widget-data';

const healthIcon = {
  green: CheckCircle2,
  yellow: MinusCircle,
  red: AlertCircle,
};

const healthColor = {
  green: 'text-success-bright',
  yellow: 'text-amber-400',
  red: 'text-red-400',
};

const healthBg = {
  green: 'bg-success/10',
  yellow: 'bg-amber-500/10',
  red: 'bg-red-500/10',
};

interface Props {
  projects: Array<{ id: string; name: string; progress: number; due: string; openTasks: number; health: 'green' | 'yellow' | 'red' }>;
}

export default function ProjectsWidget({ projects }: Props) {
  return (
    <ul className="grid h-full grid-cols-1 gap-2.5 sm:grid-cols-2">
      {projects.map((project) => {
        const Icon = healthIcon[project.health];
        return (
          <li key={project.id} className="flex items-center gap-3 rounded-2xl bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.05]">
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[13px] font-medium text-zinc-200">{project.name}</p>
                <span className="font-mono text-[10.5px] text-zinc-500">{project.due}</span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${healthBg[project.health]} ${healthColor[project.health]}`}>
                    <Flag size={12} />
                  </span>
                  <span className="text-[12.5px] text-zinc-300">{project.openTasks} open</span>
                </div>
                <span className={`shrink-0 rounded-full ${healthBg[project.health]} px-2 py-0.5 font-mono text-[10px] font-medium ${healthColor[project.health]}`}>
                  {project.health}
                </span>
              </div>
            </div>
            <CircularProgress value={project.progress} size={44} strokeWidth={4} color="#6C63FF" trackColor="rgba(255,255,255,0.04)" />
          </li>
        );
      })}
    </ul>
  );
}