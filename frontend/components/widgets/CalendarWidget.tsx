'use client';

import { useState } from 'react';
import { CalendarDays, Flag, Users } from 'lucide-react';
import type { WidgetEvent } from '@/lib/widget-data';
import { widgetWeek } from '@/lib/widget-data';

const typeIcon = {
  deadline: Flag,
  meeting: Users,
  reminder: CalendarDays,
};

const typeColor = {
  deadline: 'text-red-400',
  meeting: 'text-accent-bright',
  reminder: 'text-amber-400',
};

interface Props {
  events: WidgetEvent[];
}

export default function CalendarWidget({ events }: Props) {
  const today = new Date().getDay();
  const todayIdx = (today + 6) % 7;
  const [selected, setSelected] = useState(todayIdx);

  return (
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-7 gap-1.5">
        {widgetWeek.map((day, i) => (
          <button
            key={day}
            onClick={() => setSelected(i)}
            className={`flex flex-col items-center rounded-xl py-2 text-[11px] transition-colors ${
              i === selected
                ? 'bg-accent/15 font-semibold text-accent-bright'
                : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300'
            }`}
          >
            {day}
            <span
              className={`mt-1 font-mono text-sm font-semibold ${
                i === todayIdx && i !== selected ? 'text-accent-bright' : ''
              }`}
            >
              {7 - i + 8}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        {events.map((event) => {
          const Icon = typeIcon[event.type];
          return (
            <div
              key={event.title}
              className="flex items-center gap-3 rounded-xl bg-white/[0.02] px-3 py-2.5"
            >
              <span className="w-11 shrink-0 font-mono text-[11px] text-zinc-500">{event.time}</span>
              <Icon size={13} className={`shrink-0 ${typeColor[event.type]}`} />
              <span className="truncate text-[12.5px] text-zinc-300">{event.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}