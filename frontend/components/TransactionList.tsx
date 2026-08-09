import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import type { FinanceTransaction } from '@/lib/types';
import { relativeTime } from '@/lib/dates';

const categoryColor: Record<string, string> = {
  Housing: '#6C63FF',
  Groceries: '#f59e0b',
  Dining: '#fb923c',
  Transport: '#38bdf8',
  Subscriptions: '#a78bfa',
  Shopping: '#f472b6',
  Health: '#22d3ee',
  Utilities: '#facc15',
  Salary: '#22C55E',
  Freelance: '#4ade80',
};

interface Props {
  transactions: FinanceTransaction[];
}

export default function TransactionList({ transactions }: Props) {
  return (
    <ul className="divide-y divide-white/5">
      {transactions.map((tx) => {
        const income = tx.type === 'income';
        return (
          <li
            key={tx.id}
            className="flex items-center gap-3 py-3 transition-colors hover:bg-white/[0.02]"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                income ? 'bg-success/10 text-success-bright' : 'bg-red-500/10 text-red-400'
              }`}
            >
              {income ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-200">{tx.description}</p>
              <div className="mt-0.5 flex items-center gap-2">
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    color: categoryColor[tx.category] ?? '#a1a1aa',
                    backgroundColor: `${categoryColor[tx.category] ?? '#a1a1aa'}1a`,
                  }}
                >
                  {tx.category}
                </span>
                {tx.method && (
                  <span className="font-mono text-[11px] text-zinc-600">{tx.method}</span>
                )}
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p
                className={`font-tabular font-mono text-sm font-semibold ${
                  income ? 'text-success-bright' : 'text-zinc-100'
                }`}
              >
                {income ? '+' : '-'}${tx.amount.toLocaleString()}
              </p>
              <p className="font-mono text-[11px] text-zinc-600">
                {relativeTime(tx.date)}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
