'use client';

import { useState } from 'react';
import { Inbox, Plus } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import CaptureCard from '@/components/CaptureCard';
import { captures } from '@/lib/mock-data';
import type { CaptureStatus } from '@/lib/types';

type Filter = 'inbox' | 'processed' | 'archived';

const filters: Array<{ key: Filter; label: string }> = [
  { key: 'inbox', label: 'Inbox' },
  { key: 'processed', label: 'Processed' },
  { key: 'archived', label: 'Archived' },
];

export default function InboxPage() {
  const [filter, setFilter] = useState<Filter>('inbox');

  const filtered = captures.filter((c) => c.status === filter);
  const inboxCount = captures.filter((c) => c.status === 'inbox').length;

  return (
    <div>
      <PageHeader
        title="Inbox"
        subtitle={`${inboxCount} captures awaiting AI processing`}
        icon={<Inbox size={18} />}
        actions={
          <button className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-base-950 transition-colors hover:bg-accent-bright">
            <Plus size={16} strokeWidth={2.5} />
            Quick Capture
          </button>
        }
      />

      <div className="mb-5 flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-white/5 bg-base-800 p-1 sm:w-fit">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors sm:flex-none ${
              filter === f.key
                ? 'bg-accent/15 text-accent-bright'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {filtered.map((capture) => (
          <CaptureCard key={capture.id} capture={capture} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-white/10 py-16 text-center">
          <p className="text-sm text-zinc-500">Nothing here</p>
          <p className="mt-1 font-mono text-[11px] text-zinc-600">
            incoming messages will land here as captures
          </p>
        </div>
      )}
    </div>
  );
}
