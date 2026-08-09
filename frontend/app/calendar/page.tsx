import { Flag, CalendarDays, Users } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import BentoCard from '@/components/BentoCard';
import CalendarWidget from '@/components/widgets/CalendarWidget';
import { widgetEvents, widgetWeek } from '@/lib/widget-data';

export default function CalendarPage() {
  return (
    <div>
      <PageHeader
        title="Calendar"
        subtitle="Schedule and deadlines"
        icon={<CalendarDays size={18} />}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <BentoCard
          title="Week Overview"
          subtitle="This week's schedule"
          accent="sky"
          icon={<CalendarDays size={16} />}
          className="col-span-1 lg:col-span-2"
        >
          <CalendarWidget events={widgetEvents} />
        </BentoCard>

        <BentoCard title="Upcoming Deadlines" subtitle="Next 7 days" accent="red" icon={<Flag size={16} />}>
          <ul className="space-y-3">
            {[
              { date: 'Feb 10', title: 'Stripe application due', type: 'deadline' as const },
              { date: 'Feb 12', title: 'Weekly review submission', type: 'deadline' as const },
              { date: 'Feb 14', title: 'Design sync meeting', type: 'meeting' as const },
              { date: 'Feb 16', title: 'Domain renewal', type: 'reminder' as const },
            ].map((d, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl bg-white/[0.02] px-3 py-2.5">
                <span className="w-16 shrink-0 font-mono text-[11px] text-zinc-500">{d.date}</span>
                <span className={`flex h-6 w-6 items-center justify-center rounded-xl bg-white/[0.04] ${
                  d.type === 'deadline' ? 'text-red-400' : d.type === 'meeting' ? 'text-accent-bright' : 'text-amber-400'
                }`}>
                  {d.type === 'deadline' && <Flag size={14} />}
                  {d.type === 'meeting' && <Users size={14} />}
                  {d.type === 'reminder' && <CalendarDays size={14} />}
                </span>
                <span className="text-[12.5px] text-zinc-300">{d.title}</span>
              </li>
            ))}
          </ul>
        </BentoCard>
      </div>
    </div>
  );
}