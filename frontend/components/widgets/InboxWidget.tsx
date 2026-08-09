'use client';

import { Mail, MessageCircle, Mic, Music2, Plus, Archive, X } from 'lucide-react';
import type { WidgetInboxItem } from '@/lib/widget-data';

const sourceIcon = {
  whatsapp: MessageCircle,
  email: Mail,
  discord: Music2,
  voice: Mic,
  manual: Plus,
};

const sourceColor = {
  whatsapp: 'text-success-bright',
  email: 'text-amber-400',
  discord: 'text-violet-400',
  voice: 'text-sky-400',
  manual: 'text-zinc-400',
};

interface Props {
  items: WidgetInboxItem[];
}

export default function InboxWidget({ items }: Props) {
  return (
    <ul className="flex h-full flex-col">
      {items.map((item) => {
        const Icon = sourceIcon[item.source];
        return (
          <li
            key={item.id}
            className="group flex items-center gap-3 border-b border-white/[0.04] py-2.5 last:border-0"
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] ${sourceColor[item.source]}`}
            >
              <Icon size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-[13px] font-medium text-zinc-200">{item.title}</p>
                <span className="shrink-0 font-mono text-[10.5px] text-zinc-600">{item.time}</span>
              </div>
              <p className="truncate text-[12px] text-zinc-500">{item.preview}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                aria-label="Convert to task"
                className="rounded-md p-1.5 text-accent-bright hover:bg-accent/10"
              >
                <Plus size={13} />
              </button>
              <button
                aria-label="Archive"
                className="rounded-md p-1.5 text-zinc-400 hover:bg-white/5"
              >
                <Archive size={13} />
              </button>
              <button aria-label="Ignore" className="rounded-md p-1.5 text-zinc-500 hover:bg-white/5">
                <X size={13} />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}