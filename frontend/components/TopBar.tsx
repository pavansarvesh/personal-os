'use client';

import { useState } from 'react';
import { Bell, Cpu, Mail, Search, Settings, User, Zap } from 'lucide-react';
import Link from 'next/link';
import QuickCapture from './QuickCapture';

export default function TopBar() {
  const [search, setSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-white/[0.04] bg-base-950/80 backdrop-blur-md px-4 lg:px-8">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent-bright shadow-glow">
            <Cpu size={16} strokeWidth={2.2} />
          </span>
          <span className="hidden font-mono text-sm font-semibold tracking-tight text-zinc-100 lg:block">
            Personal<span className="text-accent-bright">OS</span>
          </span>
        </Link>

        <div className="hidden sm:block">
          <div className="relative w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              value=""
              onChange={() => {}}
              placeholder="Search tasks, projects, captures..."
              className="w-full rounded-2xl border border-white/[0.06] bg-white/[0.02] py-2 pl-10 pr-4 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-accent/30 focus:bg-white/[0.04] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        <div className="hidden lg:flex items-center gap-2 rounded-2xl bg-white/[0.02] px-3 py-1.5 text-[11px] text-zinc-400">
          <span className="rounded-full bg-success/15 px-1.5 py-0.5 font-mono text-[10px] text-success-bright">
            Today
          </span>
          <span>Feb 8, 2026</span>
          <span className="rounded-full bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent-bright">
            Focus: Deep Work
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button aria-label="Notifications" className="relative p-2 rounded-xl text-zinc-400 hover:bg-white/5 transition-colors">
            <Bell size={19} />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-400" />
          </button>

          <QuickCapture />

          <Link
            href="/settings"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 hover:bg-white/5 transition-colors"
            aria-label="Profile"
          >
            <User size={19} />
          </Link>
        </div>
      </div>
    </header>
  );
}