'use client';

import dynamic from 'next/dynamic';
import { LineChart, PieChart } from 'lucide-react';
import BentoCard from '@/components/BentoCard';
import ChartSkeleton from '@/components/ChartSkeleton';
import type { PrioritySlice, SourceSlice, TimelinePoint } from '@/lib/types';

const TaskTimeline = dynamic(() => import('@/components/charts/TaskTimeline'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});
const PriorityBreakdown = dynamic(() => import('@/components/charts/PriorityBreakdown'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});
const SourceDonut = dynamic(() => import('@/components/charts/SourceDonut'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

interface Props {
  timeline: TimelinePoint[];
  priority: PrioritySlice[];
  sources: SourceSlice[];
}

export default function DashboardCharts({ timeline, priority, sources }: Props) {
  return (
    <>
      <BentoCard
        title="Task Activity"
        subtitle="last 7 days · created vs completed"
        icon={<LineChart size={16} />}
        accent="violet"
        className="col-span-12 lg:col-span-7"
      >
        <TaskTimeline data={timeline} />
      </BentoCard>

      <BentoCard
        title="Priority Mix"
        subtitle="active tasks by tier"
        icon={<PieChart size={16} />}
        accent="amber"
        className="col-span-12 sm:col-span-6 lg:col-span-5"
      >
        <PriorityBreakdown data={priority} />
      </BentoCard>

      <BentoCard
        title="Capture Sources"
        subtitle="incoming data by channel"
        icon={<PieChart size={16} />}
        accent="violet"
        className="col-span-12 sm:col-span-6 lg:col-span-5"
      >
        <SourceDonut data={sources} />
      </BentoCard>
    </>
  );
}
