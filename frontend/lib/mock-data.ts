import type {
  Capture,
  DashboardData,
  PrioritySlice,
  Project,
  SourceSlice,
  Task,
  TimelinePoint,
} from './types';

const daysAgo = (n: number, hour = 12): string =>
  new Date(Date.now() - n * 86400000).toISOString().replace(
    /T/,
    `${String(hour).padStart(2, '0')}:`,
  );

const daysFromNow = (n: number): string => new Date(Date.now() + n * 86400000).toISOString();

export const tasks: Task[] = [
  {
    id: 't-001',
    title: 'Ship internship application to Stripe',
    description: 'Finalize resume + cover letter, fill the form and send before the deadline.',
    priority: 10,
    due_date: daysFromNow(1),
    estimated_minutes: 45,
    status: 'active',
    actual_minutes: 20,
    times_postponed: 1,
    project_id: 'p-001',
    created_at: daysAgo(4),
    updated_at: daysAgo(1),
  },
  {
    id: 't-002',
    title: 'Fix dashboard caching bug',
    description: 'Task list shows stale rows after PATCH. Invalidate query on mutation.',
    priority: 9,
    due_date: daysFromNow(0),
    estimated_minutes: 90,
    status: 'active',
    times_postponed: 0,
    project_id: 'p-002',
    created_at: daysAgo(3),
    updated_at: daysAgo(0),
  },
  {
    id: 't-003',
    title: 'Prepare weekly review notes',
    description: 'Summarize wins, blockers and open loops for Friday sync.',
    priority: 8,
    due_date: daysFromNow(3),
    estimated_minutes: 30,
    status: 'active',
    times_postponed: 2,
    created_at: daysAgo(6),
    updated_at: daysAgo(2),
  },
  {
    id: 't-004',
    title: 'Renew domain registration',
    description: 'personalos.dev expires soon. Enable auto-renew.',
    priority: 8,
    due_date: daysAgo(1),
    estimated_minutes: 10,
    status: 'active',
    times_postponed: 0,
    created_at: daysAgo(8),
    updated_at: daysAgo(3),
  },
  {
    id: 't-005',
    title: 'Reply to design team thread',
    description: 'Feedback on the new bento dashboard mockups.',
    priority: 7,
    due_date: daysFromNow(2),
    estimated_minutes: 15,
    status: 'active',
    times_postponed: 1,
    created_at: daysAgo(2),
    updated_at: daysAgo(1),
  },
  {
    id: 't-006',
    title: 'Draft blog post: AI personal assistant',
    description: 'Outline only. Long-form later in the month.',
    priority: 6,
    due_date: null,
    estimated_minutes: 60,
    status: 'active',
    times_postponed: 3,
    created_at: daysAgo(10),
    updated_at: daysAgo(5),
  },
  {
    id: 't-007',
    title: 'Update README architecture diagram',
    description: 'Add frontend and docker services to the diagram.',
    priority: 5,
    due_date: null,
    estimated_minutes: 25,
    status: 'active',
    times_postponed: 1,
    project_id: 'p-002',
    created_at: daysAgo(5),
    updated_at: daysAgo(1),
  },
  {
    id: 't-008',
    title: 'Clean up capture inbox',
    description: 'Archive processed WhatsApp captures older than a month.',
    priority: 4,
    due_date: null,
    estimated_minutes: 20,
    status: 'active',
    times_postponed: 4,
    created_at: daysAgo(12),
    updated_at: daysAgo(6),
  },
  {
    id: 't-009',
    title: 'Set up GitHub Actions for CI',
    description: 'Typecheck + build frontend on push.',
    priority: 7,
    due_date: daysAgo(2),
    estimated_minutes: 45,
    status: 'completed',
    actual_minutes: 55,
    times_postponed: 0,
    project_id: 'p-002',
    created_at: daysAgo(5),
    updated_at: daysAgo(2),
    completed_at: daysAgo(2),
  },
  {
    id: 't-010',
    title: 'Onboard Jake to the workspace',
    description: 'Grant access to Supabase and the WhatsApp connector repo.',
    priority: 6,
    due_date: daysAgo(1),
    estimated_minutes: 10,
    status: 'completed',
    actual_minutes: 8,
    times_postponed: 0,
    created_at: daysAgo(3),
    updated_at: daysAgo(1),
    completed_at: daysAgo(1),
  },
  {
    id: 't-011',
    title: 'Refactor prioritization service',
    description: 'Extract score calculation into pure function.',
    priority: 5,
    due_date: daysAgo(0),
    estimated_minutes: 120,
    status: 'completed',
    actual_minutes: 100,
    times_postponed: 1,
    project_id: 'p-002',
    created_at: daysAgo(4),
    updated_at: daysAgo(0),
    completed_at: daysAgo(0),
  },
  {
    id: 't-012',
    title: 'Backup WhatsApp auth directory',
    description: 'Copy auth/ to the encrypted vault before the weekend.',
    priority: 3,
    due_date: null,
    estimated_minutes: 5,
    status: 'completed',
    actual_minutes: 5,
    times_postponed: 0,
    created_at: daysAgo(1),
    updated_at: daysAgo(0),
    completed_at: daysAgo(0),
  },
];

export const captures: Capture[] = [
  {
    id: 'c-001',
    content:
      "Hey, the internship portal for Google opens next week — make sure you submit before the 15th. I'll send the link later.",
    source: 'whatsapp',
    channel: 'University Group',
    sender: 'Rahul',
    source_timestamp: daysAgo(0, 9),
    status: 'inbox',
    created_at: daysAgo(0, 9),
  },
  {
    id: 'c-002',
    content: 'Discord: sprint retro notes posted — review the action items for the frontend board.',
    source: 'discord',
    channel: 'dev-team',
    sender: 'alice-dev',
    source_timestamp: daysAgo(0, 8),
    status: 'inbox',
    created_at: daysAgo(0, 8),
  },
  {
    id: 'c-003',
    content: 'Email: Your request to access the research cluster was approved.',
    source: 'email',
    channel: 'inbox',
    sender: 'infra@university.edu',
    source_timestamp: daysAgo(1, 16),
    status: 'inbox',
    created_at: daysAgo(1, 16),
  },
  {
    id: 'c-004',
    content: 'Reminder: pay the hosting invoice for the vps before it auto-renews on Sunday.',
    source: 'manual',
    sender: null,
    source_timestamp: daysAgo(1, 11),
    status: 'inbox',
    created_at: daysAgo(1, 11),
  },
  {
    id: 'c-005',
    content: 'WhatsApp from Mom: call me when you are free this weekend, we need to plan the trip.',
    source: 'whatsapp',
    channel: 'Family',
    sender: 'Mom',
    source_timestamp: daysAgo(2, 19),
    status: 'inbox',
    created_at: daysAgo(2, 19),
  },
  {
    id: 'c-006',
    content: 'Found: a nice reference on priority queues — saved to pocket for later reading.',
    source: 'dashboard',
    sender: null,
    source_timestamp: daysAgo(3, 13),
    status: 'processed',
    created_at: daysAgo(3, 13),
    processed_at: daysAgo(3, 14),
  },
];

export const projects: Project[] = [
  {
    id: 'p-001',
    name: 'Internship Hunt',
    goal: 'Land a summer internship in AI infrastructure.',
    deadline: daysFromNow(21),
    status: 'active',
    created_at: daysAgo(15),
    updated_at: daysAgo(1),
  },
  {
    id: 'p-002',
    name: 'Personal OS Platform',
    goal: 'Ship a self-hosted personal assistant dashboard.',
    deadline: daysFromNow(45),
    status: 'active',
    created_at: daysAgo(30),
    updated_at: daysAgo(0),
  },
  {
    id: 'p-003',
    name: 'Research Paper Reading',
    goal: 'Read 20 papers on retrieval-augmented generation.',
    deadline: daysFromNow(60),
    status: 'active',
    created_at: daysAgo(10),
    updated_at: daysAgo(2),
  },
  {
    id: 'p-004',
    name: 'Portfolio Site',
    goal: 'Relaunch personal site with new projects.',
    deadline: daysAgo(5),
    status: 'completed',
    created_at: daysAgo(40),
    updated_at: daysAgo(5),
  },
];

const activeTasks = tasks.filter((t) => t.status === 'active');
const priorityColor = (p: number): string =>
  p >= 9 ? '#ef4444' : p >= 7 ? '#f59e0b' : '#22c55e';

export const dashboard: DashboardData = {
  active_tasks: activeTasks.length,
  completed_today: tasks.filter((t) => {
    const done = t.completed_at ? new Date(t.completed_at).getTime() : 0;
    return done > new Date().setHours(0, 0, 0, 0);
  }).length,
  overdue: activeTasks.filter(
    (t) => t.due_date && new Date(t.due_date) < new Date(),
  ).length,
  inbox_count: captures.filter((c) => c.status === 'inbox').length,
  critical: activeTasks.filter((t) => t.priority >= 9),
  important: activeTasks.filter((t) => t.priority >= 7 && t.priority < 9),
  inbox: captures.filter((c) => c.status === 'inbox').slice(0, 5),
  next_actions: activeTasks
    .slice()
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 5)
    .map((t, i) => ({
      task_id: t.id,
      title: t.title,
      score: t.priority * 10 + (5 - i) * 4 + (t.times_postponed * 2),
    })),
};

export const taskTimeline: TimelinePoint[] = Array.from({ length: 7 }, (_, i) => {
  const n = 6 - i;
  const d = new Date(Date.now() - n * 86400000);
  const label = d.toLocaleDateString('en-US', { weekday: 'short' });
  const created = tasks.filter(
    (t) =>
      new Date(t.created_at).toDateString() ===
      new Date(Date.now() - n * 86400000).toDateString(),
  ).length;
  const completed = tasks.filter(
    (t) =>
      t.completed_at &&
      new Date(t.completed_at).toDateString() ===
        new Date(Date.now() - n * 86400000).toDateString(),
  ).length;
  return { date: d.toISOString(), label, created, completed };
});

const tierDefs: Array<{ tier: string; min: number; max: number; color: string }> = [
  { tier: 'Critical', min: 9, max: 10, color: '#ef4444' },
  { tier: 'Important', min: 7, max: 8, color: '#f59e0b' },
  { tier: 'Normal', min: 4, max: 6, color: '#38bdf8' },
  { tier: 'Low', min: 0, max: 3, color: '#22c55e' },
];

export const priorityBreakdown: PrioritySlice[] = tierDefs.map(({ tier, min, max, color }) => ({
  tier,
  color,
  count: activeTasks.filter((t) => t.priority >= min && t.priority <= max).length,
}));

export const sourceBreakdown: SourceSlice[] = (() => {
  const groups = new Map<string, number>();
  for (const c of captures) groups.set(c.source, (groups.get(c.source) ?? 0) + 1);
  const colors: Record<string, string> = {
    whatsapp: '#25D366',
    discord: '#5865F2',
    email: '#f59e0b',
    manual: '#38bdf8',
    dashboard: '#a78bfa',
  };
  return [...groups.entries()].map(([name, value]) => ({
    name,
    value,
    color: colors[name] ?? '#71717a',
  }));
})();

export const priorityColorFor = priorityColor;
export const activeTasksList = activeTasks;
