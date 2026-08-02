'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Cpu,
  Inbox,
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Settings,
  Wallet,
  Zap,
} from 'lucide-react';

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/inbox', label: 'Inbox', icon: Inbox },
  { href: '/tasks', label: 'Tasks', icon: CheckSquare },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/finance', label: 'Finance', icon: Wallet },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-white/5 bg-base-900/80 backdrop-blur-sm">
      <Link href="/" className="flex items-center gap-3 px-5 py-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent-bright shadow-glow">
          <Cpu size={18} strokeWidth={2.2} />
        </span>
        <div>
          <p className="font-mono text-sm font-semibold tracking-tight text-zinc-100">
            Personal<span className="text-accent-bright">OS</span>
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            v0.1.0
          </p>
        </div>
      </Link>

      <nav className="flex-1 space-y-1 px-3">
        <p className="px-2 pb-2 pt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
          Workspace
        </p>
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-accent/10 text-accent-bright'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
              }`}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-accent" />
              )}
              <Icon size={17} strokeWidth={2} />
              {label}
            </Link>
          );
        })}

        <p className="px-2 pb-2 pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
          System
        </p>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100"
        >
          <Settings size={17} strokeWidth={2} />
          Settings
        </Link>
      </nav>

      <div className="border-t border-white/5 p-4">
        <div className="rounded-lg border border-white/5 bg-base-800 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              AI Engine
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 animate-pulse-dot-success rounded-full bg-success" />
              <span className="font-mono text-[10px] text-success-bright">ONLINE</span>
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
            <Zap size={11} className="text-amber-400" />
            Gemini 3.5 Flash · 4ms
          </div>
        </div>
      </div>
    </aside>
  );
}
