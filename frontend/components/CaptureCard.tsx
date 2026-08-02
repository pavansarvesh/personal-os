import { Cpu, MessageSquare, Trash2 } from 'lucide-react';
import type { Capture } from '@/lib/types';
import { relativeTime } from '@/lib/dates';
import { sourceBadgeClass, sourceIcon } from '@/components/InboxPreview';

interface Props {
  capture: Capture;
  onProcess?: () => void;
  onArchive?: () => void;
}

export default function CaptureCard({ capture, onProcess, onArchive }: Props) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/5 bg-base-800/80 p-4 shadow-card transition-all duration-200 hover:border-white/10 hover:bg-base-700/80">
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${sourceBadgeClass(capture.source)}`}
        >
          {sourceIcon(capture.source)}
        </span>
        {capture.sender && (
          <span className="text-xs text-zinc-500">{capture.sender}</span>
        )}
        {capture.channel && (
          <span className="font-mono text-[10px] text-zinc-600">{capture.channel}</span>
        )}
        <span className="ml-auto shrink-0 font-mono text-[11px] text-zinc-600">
          {relativeTime(capture.created_at)}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-zinc-300">{capture.content}</p>

      <div className="mt-3 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
        {onProcess && (
          <button
            onClick={onProcess}
            className="flex items-center gap-1.5 rounded-lg bg-accent/10 px-3 py-1.5 font-mono text-[11px] font-medium text-accent-bright transition-colors hover:bg-accent/20"
          >
            <Cpu size={12} />
            Process with AI
          </button>
        )}
        {onArchive && (
          <button
            onClick={onArchive}
            aria-label="Archive capture"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-300"
          >
            <Trash2 size={12} />
            Archive
          </button>
        )}
      </div>
    </div>
  );
}
