import { MessageSquare } from 'lucide-react';
import type { Capture } from '@/lib/types';
import { relativeTime } from '@/lib/dates';

export function sourceBadgeClass(source: string): string {
  const map: Record<string, string> = {
    whatsapp: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    discord: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    email: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    manual: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    dashboard: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  };
  return map[source] ?? 'bg-white/5 text-zinc-400 border-white/10';
}

export function sourceIcon(source: string): string {
  return source.charAt(0).toUpperCase() + source.slice(1);
}

interface Props {
  captures: Capture[];
  limit?: number;
}

export default function InboxPreview({ captures, limit = 5 }: Props) {
  const shown = captures.slice(0, limit);

  return (
    <ul className="divide-y divide-white/5">
      {shown.map((capture) => (
        <li key={capture.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-zinc-400">
            <MessageSquare size={15} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${sourceBadgeClass(capture.source)}`}
              >
                {sourceIcon(capture.source)}
              </span>
              {capture.sender && (
                <span className="text-xs text-zinc-500">{capture.sender}</span>
              )}
              <span className="ml-auto shrink-0 font-mono text-[11px] text-zinc-600">
                {relativeTime(capture.created_at)}
              </span>
            </div>
            <p className="mt-1.5 line-clamp-2 text-sm text-zinc-300">{capture.content}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
