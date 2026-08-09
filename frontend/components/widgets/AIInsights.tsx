import { Lightbulb } from 'lucide-react';

interface Props {
  insights: string[];
}

export default function AIInsights({ insights }: Props) {
  return (
    <ul className="flex h-full flex-col justify-between">
      {insights.map((insight, i) => (
        <li
          key={i}
          className="group flex items-start gap-2.5 rounded-xl bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.04]"
        >
          <Lightbulb size={15} className="mt-0.5 shrink-0 text-accent-bright/50 group-hover:text-accent-bright" />
          <p className="text-[12.5px] leading-snug text-zinc-300">{insight}</p>
        </li>
      ))}
    </ul>
  );
}