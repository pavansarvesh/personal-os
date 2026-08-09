'use client';

import { ResponsiveContainer, Area, AreaChart } from 'recharts';

interface Props {
  data: number[];
  color?: string;
  height?: number;
  id?: string;
}

export default function Sparkline({ data, color = '#6C63FF', height = 40, id = 'spark' }: Props) {
  const points = data.map((value, i) => ({ i, value }));

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={points} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.5} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={`url(#${id})`}
            isAnimationActive
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}