'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FolderKanban, Inbox, LayoutDashboard, CheckSquare, Wallet } from 'lucide-react';

const nav = [
  { href: '/', label: 'Home', icon: LayoutDashboard },
  { href: '/inbox', label: 'Inbox', icon: Inbox },
  { href: '/tasks', label: 'Tasks', icon: CheckSquare },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/finance', label: 'Finance', icon: Wallet },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 flex items-stretch border-t border-white/5 bg-base-900/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      aria-label="Mobile navigation"
    >
      {nav.map(({ href, label, icon: Icon }) => {
        const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`relative flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${
              active ? 'text-accent-bright' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {active && (
              <span className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-accent" />
            )}
            <Icon size={20} strokeWidth={active ? 2.4 : 2} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
