'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { SourceSlice } from '@/lib/types';

interface Props {
  data: SourceSlice[];
}

export default function SourceDonut({ data }: Props) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="flex flex-col items-center gap-5 sm:h-52 sm:flex-row sm:items-center sm:gap-4">
      <div className="relative h-32 w-32 shrink-0 sm:h-40 sm:w-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={48}
              outerRadius={70}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: '#111118',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
              }}
              itemStyle={{ color: '#e4e4e7' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-tabular font-mono text-xl font-semibold text-zinc-50 sm:text-2xl">
            {total}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            captures
          </span>
        </div>
      </div>

      <ul className="min-w-0 flex-1 space-y-2 sm:space-y-2">
        {data.map((d) => (
          <li key={d.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: d.color }}
            />
            <span className="flex-1 capitalize text-zinc-400">{d.name}</span>
            <span className="font-tabular font-mono text-xs text-zinc-300">{d.value}</span>
            <span className="w-9 text-right font-mono text-[11px] text-zinc-600">
              {Math.round((d.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
