import { Activity, CheckCheck, Flame, Inbox, LineChart, ListOrdered, PieChart, Siren } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import BentoCard from '@/components/BentoCard';
import TaskTimeline from '@/components/charts/TaskTimeline';
import PriorityBreakdown from '@/components/charts/PriorityBreakdown';
import SourceDonut from '@/components/charts/SourceDonut';
import NextActions from '@/components/NextActions';
import CriticalTasks from '@/components/CriticalTasks';
import InboxPreview from '@/components/InboxPreview';
import FinanceOverview from '@/components/FinanceOverview';
import {
  captures,
  dashboard,
  priorityBreakdown,
  sourceBreakdown,
  taskTimeline,
} from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your operating state"
        icon={<Activity size={18} />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Tasks"
          value={dashboard.active_tasks}
          delta="+2 this week"
          deltaTone="up"
          icon={<Flame size={17} strokeWidth={2.4} />}
          accent="#f97316"
          hint="currently in progress"
        />
        <StatCard
          label="Overdue"
          value={dashboard.overdue}
          delta="-1 vs yesterday"
          deltaTone="down"
          icon={<Siren size={17} strokeWidth={2.4} />}
          accent="#ef4444"
          hint="need attention now"
        />
        <StatCard
          label="Completed Today"
          value={dashboard.completed_today}
          delta="+3 today"
          deltaTone="up"
          icon={<CheckCheck size={17} strokeWidth={2.4} />}
          accent="#34d399"
          hint="tasks closed since midnight"
        />
        <StatCard
          label="Inbox"
          value={dashboard.inbox_count}
          delta="2 new"
          deltaTone="neutral"
          icon={<Inbox size={17} strokeWidth={2.4} />}
          accent="#38bdf8"
          hint="captures awaiting AI"
        />
      </div>

      <div className="mt-4 grid grid-cols-12 gap-4">
        <FinanceOverview />

        <BentoCard
          title="Task Activity"
          subtitle="last 7 days · created vs completed"
          icon={<LineChart size={16} />}
          accent="orange"
          className="col-span-12 lg:col-span-7"
        >
          <TaskTimeline data={taskTimeline} />
        </BentoCard>

        <BentoCard
          title="Priority Mix"
          subtitle="active tasks by tier"
          icon={<PieChart size={16} />}
          accent="amber"
          className="col-span-12 sm:col-span-6 lg:col-span-5"
        >
          <PriorityBreakdown data={priorityBreakdown} />
        </BentoCard>

        <BentoCard
          title="Capture Sources"
          subtitle="incoming data by channel"
          icon={<PieChart size={16} />}
          accent="violet"
          className="col-span-12 sm:col-span-6 lg:col-span-5"
        >
          <SourceDonut data={sourceBreakdown} />
        </BentoCard>

        <BentoCard
          title="Critical Tasks"
          subtitle="priority >= 9 · auto-surfaced"
          icon={<Siren size={16} />}
          accent="red"
          className="col-span-12 lg:col-span-7"
        >
          <CriticalTasks tasks={dashboard.critical} />
        </BentoCard>

        <BentoCard
          title="Next Actions"
          subtitle="AI-ranked top 5"
          icon={<ListOrdered size={16} />}
          accent="orange"
          className="col-span-12 xl:col-span-12"
        >
          <NextActions actions={dashboard.next_actions} />
        </BentoCard>

        <BentoCard
          title="Inbox Preview"
          subtitle="latest unprocessed captures"
          icon={<Inbox size={16} />}
          accent="sky"
          className="col-span-12"
        >
          <InboxPreview captures={captures.filter((c) => c.status === 'inbox')} />
        </BentoCard>
      </div>
    </div>
  );
}
