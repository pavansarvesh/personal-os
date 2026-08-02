import type { AccountBalance, FinanceTransaction, MonthlyFinance } from './types';

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const shortNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function monthDate(monthsAgo: number, day: number): string {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - monthsAgo);
  d.setDate(Math.min(day, 28));
  return d.toISOString();
}

interface MonthTemplate {
  income: number;
  freelance: number;
  housing: number;
  groceries: number;
  dining: number;
  transport: number;
  subscriptions: number;
  shopping: number;
  health: number;
  utilities: number;
  extra: Array<Omit<FinanceTransaction, 'date'>>;
}

const templates: MonthTemplate[] = [
  {
    income: 4200,
    freelance: 1450,
    housing: 1250,
    groceries: 480,
    dining: 360,
    transport: 180,
    subscriptions: 96,
    shopping: 210,
    health: 90,
    utilities: 150,
    extra: [
      { id: 'ex-1', description: 'New monitor', category: 'Shopping', amount: 320, type: 'expense' },
    ],
  },
  {
    income: 4200,
    freelance: 2200,
    housing: 1250,
    groceries: 520,
    dining: 410,
    transport: 190,
    subscriptions: 96,
    shopping: 180,
    health: 90,
    utilities: 165,
    extra: [
      { id: 'ex-2', description: 'Trip to Goa', category: 'Dining', amount: 640, type: 'expense' },
    ],
  },
  {
    income: 4200,
    freelance: 1100,
    housing: 1250,
    groceries: 465,
    dining: 335,
    transport: 175,
    subscriptions: 96,
    shopping: 260,
    health: 90,
    utilities: 145,
    extra: [
      { id: 'ex-3', description: 'Annual insurance premium', category: 'Health', amount: 480, type: 'expense' },
    ],
  },
  {
    income: 4200,
    freelance: 1900,
    housing: 1250,
    groceries: 510,
    dining: 395,
    transport: 185,
    subscriptions: 120,
    shopping: 150,
    health: 90,
    utilities: 158,
    extra: [
      { id: 'ex-4', description: 'Conference ticket', category: 'Dining', amount: 290, type: 'expense' },
    ],
  },
  {
    income: 4200,
    freelance: 1550,
    housing: 1250,
    groceries: 490,
    dining: 370,
    transport: 170,
    subscriptions: 96,
    shopping: 230,
    health: 90,
    utilities: 160,
    extra: [
      { id: 'ex-5', description: 'Keyboard & accessories', category: 'Shopping', amount: 175, type: 'expense' },
    ],
  },
  {
    income: 4200,
    freelance: 2600,
    housing: 1250,
    groceries: 505,
    dining: 385,
    transport: 175,
    subscriptions: 96,
    shopping: 200,
    health: 90,
    utilities: 152,
    extra: [
      { id: 'ex-6', description: 'Gift for parents', category: 'Shopping', amount: 140, type: 'expense' },
    ],
  },
];

function buildMonth(monthsAgo: number, t: MonthTemplate): MonthlyFinance {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - monthsAgo);
  const year = d.getFullYear();
  const month = d.getMonth();

  const transactions: FinanceTransaction[] = [
    { id: `sal-${monthsAgo}`, description: 'Monthly salary', category: 'Salary', amount: t.income, type: 'income', date: monthDate(monthsAgo, 1), method: 'Bank transfer' },
    { id: `fr-${monthsAgo}`, description: 'Freelance project', category: 'Freelance', amount: t.freelance, type: 'income', date: monthDate(monthsAgo, 15), method: 'UPI' },
    { id: `ren-${monthsAgo}`, description: 'Rent', category: 'Housing', amount: t.housing, type: 'expense', date: monthDate(monthsAgo, 3), method: 'Bank transfer' },
    { id: `gr-${monthsAgo}`, description: 'Groceries', category: 'Groceries', amount: t.groceries, type: 'expense', date: monthDate(monthsAgo, 8), method: 'Card' },
    { id: `dn-${monthsAgo}`, description: 'Dining & outings', category: 'Dining', amount: t.dining, type: 'expense', date: monthDate(monthsAgo, 12), method: 'UPI' },
    { id: `tr-${monthsAgo}`, description: 'Transport & fuel', category: 'Transport', amount: t.transport, type: 'expense', date: monthDate(monthsAgo, 18), method: 'UPI' },
    { id: `su-${monthsAgo}`, description: 'Subscriptions', category: 'Subscriptions', amount: t.subscriptions, type: 'expense', date: monthDate(monthsAgo, 20), method: 'Card' },
    { id: `sh-${monthsAgo}`, description: 'Shopping', category: 'Shopping', amount: t.shopping, type: 'expense', date: monthDate(monthsAgo, 22), method: 'Card' },
    { id: `he-${monthsAgo}`, description: 'Health & fitness', category: 'Health', amount: t.health, type: 'expense', date: monthDate(monthsAgo, 25), method: 'UPI' },
    { id: `ut-${monthsAgo}`, description: 'Utilities', category: 'Utilities', amount: t.utilities, type: 'expense', date: monthDate(monthsAgo, 27), method: 'Bank transfer' },
    ...t.extra.map((e) => ({ ...e, date: monthDate(monthsAgo, 24) })),
  ];

  const income = t.income + t.freelance;
  const expenses =
    t.housing + t.groceries + t.dining + t.transport + t.subscriptions + t.shopping + t.health + t.utilities +
    t.extra.reduce((sum, e) => sum + e.amount, 0);
  const savings = income - expenses;

  return {
    key: `${year}-${month}`,
    label: `${monthNames[month]} ${year}`,
    short: shortNames[month],
    income,
    expenses,
    savings,
    savings_rate: Math.round((savings / income) * 100),
    transactions: transactions.sort((a, b) => +new Date(b.date) - +new Date(a.date)),
  };
}

export const monthlyFinance: MonthlyFinance[] = templates
  .map((t, i) => buildMonth(templates.length - 1 - i, t));

export const currentMonth = monthlyFinance[monthlyFinance.length - 1];

export const accounts: AccountBalance[] = [
  { id: 'acc-1', name: 'Checking Account', type: 'HDFC ······4210', balance: 3820.5, color: '#ff8c42' },
  { id: 'acc-2', name: 'Savings Account', type: 'SBI ······7712', balance: 12450.0, color: '#38bdf8' },
  { id: 'acc-3', name: 'UPI Wallet', type: 'GPay ······0091', balance: 640.25, color: '#a78bfa' },
  { id: 'acc-4', name: 'Credit Card', type: 'ICICI ······3388', balance: -1430.0, color: '#ef4444' },
];

export const financeTrend = monthlyFinance.map((m) => ({
  date: m.key,
  label: m.short,
  income: m.income,
  expenses: m.expenses,
  net: m.savings,
}));
