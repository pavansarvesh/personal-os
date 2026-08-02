'use client';

import { useState } from 'react';
import { FolderKanban, Plus } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';
import { projects, tasks } from '@/lib/mock-data';

export default function ProjectsPage() {
  const [onlyActive, setOnlyActive] = useState(true);

  const shown = projects.filter((p) => !onlyActive || p.status === 'active');

  const progressFor = (projectId: string) => {
    const related = tasks.filter((t) => t.project_id === projectId);
    if (related.length === 0) return 0;
    const completed = related.filter((t) => t.status === 'completed').length;
    return Math.round((completed / related.length) * 100);
  };

  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle={`${projects.filter((p) => p.status === 'active').length} active projects`}
        icon={<FolderKanban size={18} />}
        actions={
          <button className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-base-950 transition-colors hover:bg-accent-bright">
            <Plus size={16} strokeWidth={2.5} />
            New Project
          </button>
        }
      />

      <label className="mb-5 flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-white/5 bg-base-800 px-3 py-2 text-xs text-zinc-400">
        <input
          type="checkbox"
          checked={onlyActive}
          onChange={(e) => setOnlyActive(e.target.checked)}
          className="h-3.5 w-3.5 accent-orange-500"
        />
        Show active only
      </label>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            progress={progressFor(project.id)}
          />
        ))}
      </div>

      {shown.length === 0 && (
        <div className="rounded-xl border border-dashed border-white/10 py-16 text-center">
          <p className="text-sm text-zinc-500">No active projects</p>
          <p className="mt-1 font-mono text-[11px] text-zinc-600">
            create one to track a goal
          </p>
        </div>
      )}
    </div>
  );
}
