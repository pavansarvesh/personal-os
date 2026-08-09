import { Sparkles, Brain, Inbox, AlertTriangle, Flag, Wallet, FolderKanban, Target, Lightbulb, Clock } from 'lucide-react';
import dynamic from 'next/dynamic';
import PageHeader from '@/components/PageHeader';
import BentoCard from '@/components/BentoCard';
import DashboardCharts from '@/components/DashboardCharts';
import FinanceOverview from '@/components/FinanceOverview';
import NextActionHero from '@/components/widgets/NextActionHero';
import AIBrief from '@/components/widgets/AIBrief';
import InboxWidget from '@/components/widgets/InboxWidget';
import CriticalTasksWidget from '@/components/widgets/CriticalTasksWidget';
import CalendarWidget from '@/components/widgets/CalendarWidget';
import FinanceWidget from '@/components/widgets/FinanceWidget';
import ProjectsWidget from '@/components/widgets/ProjectsWidget';
import HabitsWidget from '@/components/widgets/HabitsWidget';
import AIInsights from '@/components/widgets/AIInsights';
import ActivityTimeline from '@/components/widgets/ActivityTimeline';
import {
  widgetNextAction,
  widgetInbox,
  widgetBrief,
  widgetCriticalTasks,
  widgetEvents,
  widgetFinance,
  widgetProjects,
  widgetHabits,
  widgetInsights,
  widgetActivity,
} from '@/lib/widget-data';

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Personal OS"
        subtitle="Mission control for your attention"
        icon={<Sparkles size={18} />}
      />

      <div className="mt-4 grid grid-cols-12 gap-4">
        {/* Row 1: Next Action (XL 2×2), AI Brief (M), Inbox (M) */}
        <section style={{ animation: 'fadeInUp 0.35s ease-out both' }} className="col-span-12 lg:col-span-6 lg:row-span-2">
          <BentoCard accent="violet" className="h-full">
            <NextActionHero action={widgetNextAction} />
          </BentoCard>
        </section>

        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.05s both' }} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <BentoCard title="AI Brief" subtitle="Executive summary" accent="violet" icon={<Brain size={16} />}>
            <AIBrief lines={widgetBrief} />
          </BentoCard>
        </section>

        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.1s both' }} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <BentoCard title="Inbox" subtitle="New captures" accent="amber" icon={<Inbox size={16} />}>
            <InboxWidget items={widgetInbox} />
          </BentoCard>
        </section>

        {/* Row 2: Critical (L 2×1), Calendar (M), Finance (M) */}
        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.15s both' }} className="col-span-12 lg:col-span-6">
          <BentoCard title="Critical" subtitle="Top priorities" accent="red" icon={<AlertTriangle size={16} />}>
            <CriticalTasksWidget tasks={widgetCriticalTasks} />
          </BentoCard>
        </section>

        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.2s both' }} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <BentoCard title="Calendar" subtitle="This week" accent="sky" icon={<Flag size={16} />}>
            <CalendarWidget events={widgetEvents} />
          </BentoCard>
        </section>

        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.25s both' }} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <BentoCard title="Finance" subtitle="Snapshot" accent="violet" icon={<Wallet size={16} />}>
            <FinanceWidget data={widgetFinance} />
          </BentoCard>
        </section>

        {/* Row 3: Projects (L 2×1), Habits (M), AI Insights (M) */}
        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.3s both' }} className="col-span-12 lg:col-span-6">
          <BentoCard title="Projects" subtitle="Progress overview" accent="violet" icon={<FolderKanban size={16} />}>
            <ProjectsWidget projects={widgetProjects} />
          </BentoCard>
        </section>

        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.35s both' }} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <BentoCard title="Habits" subtitle="Consistency" accent="amber" icon={<Target size={16} />}>
            <HabitsWidget habits={widgetHabits} />
          </BentoCard>
        </section>

        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.4s both' }} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <BentoCard title="AI Insights" subtitle="Behavioral patterns" accent="violet" icon={<Lightbulb size={16} />}>
            <AIInsights insights={widgetInsights} />
          </BentoCard>
        </section>

        {/* Row 4: Charts (XL full width), Activity Timeline (XL 3×1) */}
        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.45s both' }} className="col-span-12">
          <DashboardCharts
            timeline={[
              { date: 'Mon', label: 'Mon', created: 2, completed: 1 },
              { date: 'Tue', label: 'Tue', created: 3, completed: 2 },
              { date: 'Wed', label: 'Wed', created: 1, completed: 3 },
              { date: 'Thu', label: 'Thu', created: 4, completed: 2 },
              { date: 'Fri', label: 'Fri', created: 2, completed: 4 },
              { date: 'Sat', label: 'Sat', created: 1, completed: 1 },
              { date: 'Sun', label: 'Sun', created: 0, completed: 0 },
            ]}
            priority={[
              { tier: 'Critical', count: 2, color: '#EF4444' },
              { tier: 'Important', count: 3, color: '#F59E0B' },
              { tier: 'Normal', count: 4, color: '#38bdf8' },
              { tier: 'Low', count: 2, color: '#22C55E' },
            ]}
            sources={[
              { name: 'whatsapp', value: 8, color: '#25D366' },
              { name: 'discord', value: 3, color: '#5865F2' },
              { name: 'email', value: 4, color: '#F59E0B' },
              { name: 'manual', value: 2, color: '#38bdf8' },
            ]}
          />
        </section>

        <section style={{ animation: 'fadeInUp 0.35s ease-out 0.5s both' }} className="col-span-12">
          <BentoCard title="Activity Timeline" subtitle="Recent system activity" accent="violet" icon={<Clock size={16} />}>
            <ActivityTimeline activity={widgetActivity} />
          </BentoCard>
        </section>
      </div>
    </div>
  );
}