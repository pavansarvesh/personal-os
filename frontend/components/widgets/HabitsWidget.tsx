import CircularProgress from '@/components/charts/CircularProgress';
import { Flame, Target, TrendingUp } from 'lucide-react';
import type { WidgetHabit } from '@/lib/widget-data';

const habitIcons = [Target, Flame, TrendingUp] as const;
const habitColors = ['#6C63FF', '#EF4444', '#F59E0B'] as const;

interface Props {
  habits: WidgetHabit[];
}

export default function HabitsWidget({ habits }: Props) {
  return (
    <ul className="grid h-full grid-cols-1 gap-2.5 sm:grid-cols-2 sm:grid-cols-3">
      {habits.map((habit, i) => {
        const Icon = habitIcons[i % 3];
        const color = habitColors[i % 3];
        return (
          <li key={habit.name} className="group flex flex-col items-center gap-1.5 rounded-2xl bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.05]">
            <div className="relative w-36 h-36 shrink-0">
              <CircularProgress value={habit.completion} size={72} strokeWidth={6} color={color} trackColor="rgba(255,255,255,0.04)" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Icon size={24} className="text-zinc-400 group-hover:text-white" />
              </div>
            </div>
            <div className="w-full text-center">
              <p className="font-medium text-zinc-200">{habit.name}</p>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
                <span className="font-tabular font-mono text-zinc-300">{habit.streak}d streak</span>
                <span className="rounded-full bg-white/[0.04] px-1.5 py-0.5">{habit.completion}%</span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}