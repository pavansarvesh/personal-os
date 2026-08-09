export interface WidgetNextAction {
  title: string;
  project: string;
  priority: number;
  estimated_minutes: number;
  due: string;
  reasoning: string;
}

export interface WidgetInboxItem {
  id: string;
  source: 'whatsapp' | 'email' | 'discord' | 'voice' | 'manual';
  title: string;
  preview: string;
  time: string;
}

export interface WidgetBriefLine {
  icon: 'deadline' | 'finance' | 'reminder' | 'focus';
  text: string;
}

export interface WidgetCriticalTask {
  id: string;
  title: string;
  due: string;
  priority: number;
  progress: number;
  done: boolean;
}

export interface WidgetEvent {
  time: string;
  title: string;
  type: 'deadline' | 'meeting' | 'reminder';
}

export interface WidgetProject {
  id: string;
  name: string;
  progress: number;
  due: string;
  openTasks: number;
  health: 'green' | 'yellow' | 'red';
}

export interface WidgetHabit {
  name: string;
  streak: number;
  completion: number;
}

export interface WidgetActivity {
  id: string;
  type: 'task' | 'capture' | 'reminder' | 'priority' | 'finance';
  text: string;
  time: string;
}

export const widgetNextAction: WidgetNextAction = {
  title: 'Ship internship application to Stripe',
  project: 'Internship Hunt',
  priority: 10,
  estimated_minutes: 45,
  due: 'Tomorrow',
  reasoning:
    'Highest priority because deadline is tomorrow and blocks your internship pipeline.',
};

export const widgetInbox: WidgetInboxItem[] = [
  {
    id: 'in-1',
    source: 'whatsapp',
    title: 'Rahul — Internship portal',
    preview: 'Google portal opens next week, submit before the 15th.',
    time: '12m',
  },
  {
    id: 'in-2',
    source: 'discord',
    title: 'alice-dev — Sprint retro',
    preview: 'Action items posted for the frontend board.',
    time: '1h',
  },
  {
    id: 'in-3',
    source: 'email',
    title: 'Infra — Cluster access',
    preview: 'Your request to access the research cluster was approved.',
    time: '3h',
  },
  {
    id: 'in-4',
    source: 'voice',
    title: 'Voice note — Mom',
    preview: 'Call this weekend to plan the trip.',
    time: '5h',
  },
];

export const widgetBrief: WidgetBriefLine[] = [
  { icon: 'deadline', text: 'You have 2 deadlines today.' },
  { icon: 'finance', text: 'Finance spending is 18% above average.' },
  { icon: 'reminder', text: 'One internship reminder expires tomorrow.' },
  { icon: 'focus', text: 'Deep-work block is free 2–4pm.' },
];

export const widgetCriticalTasks: WidgetCriticalTask[] = [
  { id: 'ct-1', title: 'Submit Stripe application', due: 'Tomorrow', priority: 10, progress: 60, done: false },
  { id: 'ct-2', title: 'Fix dashboard caching bug', due: 'Today', priority: 9, progress: 25, done: false },
  { id: 'ct-3', title: 'Prepare weekly review notes', due: 'In 3d', priority: 8, progress: 40, done: false },
  { id: 'ct-4', title: 'Renew domain registration', due: 'Overdue', priority: 8, progress: 0, done: false },
  { id: 'ct-5', title: 'Reply to design team thread', due: 'In 2d', priority: 7, progress: 80, done: false },
];

export const widgetWeek = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export const widgetEvents: WidgetEvent[] = [
  { time: '09:00', title: 'Deep work — Stripe application', type: 'deadline' },
  { time: '11:30', title: 'Sync with design team', type: 'meeting' },
  { time: '15:00', title: 'Fix dashboard caching', type: 'reminder' },
  { time: '18:30', title: 'Submit weekly review', type: 'deadline' },
];

export const widgetFinance = {
  netWorth: 24120,
  monthlySpend: 2310,
  cashRemaining: 1890,
  savingsRate: 44,
  trend: [1800, 2100, 1900, 2300, 2200, 2600, 2540],
  topCategory: 'Housing',
};

export const widgetProjects: WidgetProject[] = [
  { id: 'p-1', name: 'Internship Hunt', progress: 65, due: 'In 21d', openTasks: 4, health: 'green' },
  { id: 'p-2', name: 'Personal OS Platform', progress: 45, due: 'In 45d', openTasks: 9, health: 'yellow' },
  { id: 'p-3', name: 'Research Paper Reading', progress: 30, due: 'In 60d', openTasks: 6, health: 'green' },
];

export const widgetHabits: WidgetHabit[] = [
  { name: 'Coding', streak: 12, completion: 86 },
  { name: 'Reading', streak: 7, completion: 70 },
  { name: 'Exercise', streak: 4, completion: 55 },
];

export const widgetInsights: string[] = [
  'You usually complete coding tasks in the evening.',
  'Finance reviews are postponed frequently.',
  'Interview preparation is becoming your highest priority.',
  'Deep-work blocks are most productive on Tue & Thu.',
];

export const widgetActivity: WidgetActivity[] = [
  { id: 'a-1', type: 'task', text: 'Completed "Set up CI"', time: '2h' },
  { id: 'a-2', type: 'capture', text: 'Imported WhatsApp capture', time: '3h' },
  { id: 'a-3', type: 'reminder', text: 'Reminder generated for domain renewal', time: '5h' },
  { id: 'a-4', type: 'priority', text: 'Stripe application moved to critical', time: '8h' },
  { id: 'a-5', type: 'finance', text: 'Finance snapshot updated', time: '1d' },
];
