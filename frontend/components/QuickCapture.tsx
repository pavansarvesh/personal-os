'use client';

import { useState } from 'react';
import { X, Plus, FileText, Lightbulb, DollarSign, BellRing, Mic2 } from 'lucide-react';

const captureTypes = [
  { id: 'task', icon: Plus, label: 'Task', desc: 'Action item with deadline' },
  { id: 'note', icon: FileText, label: 'Note', desc: 'Quick thought or reference' },
  { id: 'idea', icon: Lightbulb, label: 'Idea', desc: 'Creative spark to revisit' },
  { id: 'expense', icon: DollarSign, label: 'Expense', desc: 'Log a purchase' },
  { id: 'reminder', icon: BellRing, label: 'Reminder', desc: 'Time-based alert' },
];

export default function QuickCapture() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-accent text-white shadow-glow transition-all duration-200 hover:bg-accent-dim hover:scale-[1.02] active:scale-[0.98]"
        aria-label="Quick capture"
      >
        <Plus size={18} strokeWidth={2.5} />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
          style={{ animation: 'fadeIn 0.2s ease-out' }}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-[#151517] border border-white/[0.04] shadow-[0_24px_48px_rgba(0,0,0,0.5)] p-6"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'fadeInUp 0.2s ease-out' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-zinc-100">Quick Capture</h2>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-xl text-zinc-400 hover:bg-white/5 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="grid grid-cols-3 gap-3 mb-6">
              {captureTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <li key={type.id}>
                    <button
                      className="group flex flex-col items-center gap-2 rounded-2xl bg-white/[0.02] p-4 transition-all duration-200 hover:bg-white/[0.05] hover:border-white/[0.06] border border-transparent"
                      style={{ animation: `fadeInUp 0.2s ease-out ${captureTypes.indexOf(type) * 0.05}s both` }}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-bright group-hover:bg-accent/25">
                        <Icon size={20} strokeWidth={2.2} />
                      </span>
                      <p className="mt-3 font-medium text-zinc-100">{type.label}</p>
                      <p className="mt-1 text-[11px] text-zinc-500">{type.desc}</p>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <button
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl bg-white/[0.04] text-accent-bright text-sm font-medium transition-all duration-200 hover:bg-white/[0.08]"
              >
                <Mic2 size={16} />
                Voice
              </button>
              <button
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl bg-accent text-white text-sm font-semibold shadow-glow transition-colors hover:bg-accent-dim"
              >
                <Plus size={16} strokeWidth={2.5} />
                Paste
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}