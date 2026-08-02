'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}

export default function MonthSelector({ label, onPrev, onNext, canPrev, canNext }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous month"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-base-800 text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100 disabled:opacity-30 disabled:hover:bg-base-800 disabled:hover:text-zinc-400"
      >
        <ChevronLeft size={16} />
      </button>
      <span className="w-44 text-center font-mono text-sm font-semibold text-zinc-100">
        {label}
      </span>
      <button
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next month"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-base-800 text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100 disabled:opacity-30 disabled:hover:bg-base-800 disabled:hover:text-zinc-400"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
