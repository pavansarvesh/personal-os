import { BarChart3, TrendingUp, Users } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import BentoCard from '@/components/BentoCard';

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Patterns and insights"
        icon={<BarChart3 size={18} />}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BentoCard title="Task Velocity" subtitle="Tasks completed per week" accent="violet" icon={<TrendingUp size={16} />}>
          <p className="text-zinc-400 text-sm">Weekly completion trend coming soon...</p>
        </BentoCard>

        <BentoCard title="Focus Time" subtitle="Deep work distribution" accent="amber" icon={<Users size={16} />}>
          <p className="text-zinc-400 text-sm">Focus time heatmap coming soon...</p>
        </BentoCard>

        <BentoCard title="Capture Sources" subtitle="Incoming data by channel" accent="sky" icon={<BarChart3 size={16} />}>
          <p className="text-zinc-400 text-sm">Source breakdown visualization coming soon...</p>
        </BentoCard>

        <BentoCard title="Priority Distribution" subtitle="Tasks by priority tier" accent="violet" icon={<BarChart3 size={16} />}>
          <p className="text-zinc-400 text-sm">Priority histogram coming soon...</p>
        </BentoCard>
      </div>
    </div>
  );
}