'use client';

import { useState } from 'react';
import { CheckSquare, Plus, Search } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import TaskCard from '@/components/TaskCard';
import { tasks } from '@/lib/mock-data';
import type { TaskStatus } from '@/lib/types';

const filters: Array<{ key: 'all' | TaskStatus; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
  { key: 'archived', label: 'Archived' },
];

export default function TasksPage() {
  const [filter, setFilter] = useState<'all' | TaskStatus>('all');
  const [query, setQuery] = useState('');

  const filtered = tasks.filter((t) => {
    const matchesFilter = filter === 'all' || t.status === filter;
    const matchesQuery =
      query.trim() === '' ||
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      (t.description ?? '').toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => t.status === 'active').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    archived: tasks.filter((t) => t.status === 'archived').length,
  };

  return (
    <div>
      <PageHeader
        title="Tasks"
        subtitle={`${counts.active} active · ${counts.completed} completed`}
        icon={<CheckSquare size={18} />}
        actions={
          <button className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-base-950 transition-colors hover:bg-accent-bright">
            <Plus size={16} strokeWidth={2.5} />
            New Task
          </button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-white/5 bg-base-800 p-1 sm:w-fit">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:flex-none ${
                filter === f.key
                  ? 'bg-accent/15 text-accent-bright'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {f.label}
              <span className="font-tabular font-mono text-[10px] opacity-70">
                {' '}
                {counts[f.key]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-56">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tasks..."
            className="w-full rounded-lg border border-white/5 bg-base-800 py-2 pl-9 pr-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-accent/40 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {filtered.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-white/10 py-16 text-center">
          <p className="text-sm text-zinc-500">No tasks match this view</p>
          <p className="mt-1 font-mono text-[11px] text-zinc-600">
            try a different filter or search term
          </p>
        </div>
      )}
    </div>
  );
}
