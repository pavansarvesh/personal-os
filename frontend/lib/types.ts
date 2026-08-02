export type TaskStatus = 'active' | 'completed' | 'archived';

export interface Task {
  id: string;
  title: string;
  description?: string | null;
  priority: number;
  due_date?: string | null;
  estimated_minutes?: number | null;
  status: TaskStatus;
  actual_minutes?: number | null;
  times_postponed: number;
  project_id?: string | null;
  created_at: string;
  updated_at: string;
  completed_at?: string | null;
}

export type CaptureSource = 'dashboard' | 'whatsapp' | 'email' | 'discord' | 'manual';
export type CaptureStatus = 'inbox' | 'processed' | 'archived';

export interface Capture {
  id: string;
  content: string;
  source: CaptureSource;
  channel?: string | null;
  channel_id?: string | null;
  sender?: string | null;
  source_timestamp?: string | null;
  status: CaptureStatus;
  created_at: string;
  processed_at?: string | null;
}

export type ProjectStatus = 'active' | 'completed' | 'archived';

export interface Project {
  id: string;
  name: string;
  goal?: string | null;
  deadline?: string | null;
  status: ProjectStatus;
  created_at: string;
  updated_at: string;
}

export interface NextAction {
  task_id: string;
  title: string;
  score: number;
}

export interface DashboardData {
  active_tasks: number;
  completed_today: number;
  overdue: number;
  inbox_count: number;
  critical: Task[];
  important: Task[];
  inbox: Capture[];
  next_actions: NextAction[];
}

export interface TimelinePoint {
  date: string;
  label: string;
  created: number;
  completed: number;
}

export interface PrioritySlice {
  tier: string;
  count: number;
  color: string;
}

export interface SourceSlice {
  name: string;
  value: number;
  color: string;
}

export type FinanceCategory =
  | 'Housing'
  | 'Groceries'
  | 'Dining'
  | 'Transport'
  | 'Subscriptions'
  | 'Shopping'
  | 'Health'
  | 'Utilities'
  | 'Salary'
  | 'Freelance';

export interface FinanceTransaction {
  id: string;
  description: string;
  category: FinanceCategory;
  amount: number;
  type: 'income' | 'expense';
  date: string;
  method?: string;
}

export interface AccountBalance {
  id: string;
  name: string;
  type: string;
  balance: number;
  color: string;
}

export interface MonthlyFinance {
  key: string;
  label: string;
  short: string;
  income: number;
  expenses: number;
  savings: number;
  savings_rate: number;
  transactions: FinanceTransaction[];
}

export interface FinanceSummary {
  balance: number;
  month: string;
  income: number;
  expenses: number;
  savings: number;
  savings_rate: number;
  trend: TimelinePoint[];
}

