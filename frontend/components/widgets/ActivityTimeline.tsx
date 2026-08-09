'use client';

import { Circle, Clock, Flag, Inbox, MessageSquare, TrendingUp, CheckCircle2 } from 'lucide-react';
import type { WidgetActivity } from '@/lib/widget-data';

const typeIcon = {
  task: CheckCircle2,
  capture: MessageSquare,
  reminder: Flag,
  priority: TrendingUp,
  finance: Inbox,
};

const typeColor = {
  task: 'text-success-bright',
  capture: 'text-accent-bright',
  reminder: 'text-amber-400',
  priority: 'text-red-400',
  finance: 'text-violet-400',
};

const typeBg = {
  task: 'bg-success/10',
  capture: 'bg-accent/10',
  reminder: 'bg-amber-500/10',
  priority: 'bg-red-500/10',
  finance: 'bg-violet-500/10',
};

interface Props {
  activity: WidgetActivity[];
}

export default function ActivityTimeline({ activity }: Props) {
  return (
    <div className="overflow-x-auto pb-2">
      <ul className="flex min-w-max items-end gap-4 px-1">
        {activity.map((item, i) => {
          const Icon = typeIcon[item.type];
          return (
            <li key={item.id} className="group flex w-48 shrink-0 flex-col items-center gap-2 rounded-xl bg-white/[0.02] p-3 transition-all hover:bg-white/[0.05] hover:scale-[1.02]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-zinc-400 group-hover:text-white">
                <Icon size={16} />
              </div>
              <p className="truncate w-full text-center text-[12px] font-medium text-zinc-300">{item.text}</p>
              <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-500">
                <Circle size={10} className="text-zinc-600" />
                <span>{item.time}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}