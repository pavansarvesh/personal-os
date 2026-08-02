'use client';

import Link from 'next/link';
import { ArrowUpRight, Wallet } from 'lucide-react';
import BentoCard from '@/components/BentoCard';
import IncomeExpenseTrend from '@/components/charts/IncomeExpenseTrend';
import { accounts, currentMonth, financeTrend } from '@/lib/finance-data';

export default function FinanceOverview() {
  const total = accounts.reduce((sum, a) => sum + a.balance, 0);

  return (
    <BentoCard
      title="Finance"
      subtitle={`${currentMonth.label} snapshot`}
      icon={<Wallet size={16} />}
      accent="orange"
      className="col-span-12"
      action={
        <Link
          href="/finance"
          className="flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100"
        >
          Open tracker
          <ArrowUpRight size={12} />
        </Link>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Balance
            </p>
            <p className="mt-1 font-tabular font-mono text-xl font-semibold text-zinc-50">
              ${total.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Income
            </p>
            <p className="mt-1 font-tabular font-mono text-xl font-semibold text-success-bright">
              +${currentMonth.income.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Expenses
            </p>
            <p className="mt-1 font-tabular font-mono text-xl font-semibold text-red-400">
              -${currentMonth.expenses.toLocaleString()}
            </p>
          </div>
        </div>
        <IncomeExpenseTrend data={financeTrend} />
      </div>
    </BentoCard>
  );
}
