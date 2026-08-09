'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowUpRight, Wallet } from 'lucide-react';
import BentoCard from '@/components/BentoCard';
import ChartSkeleton from '@/components/ChartSkeleton';
import { accounts, currentMonth, financeTrend } from '@/lib/finance-data';

const IncomeExpenseTrend = dynamic(() => import('@/components/charts/IncomeExpenseTrend'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

export default function FinanceOverview() {
  const total = accounts.reduce((sum, a) => sum + a.balance, 0);

  return (
    <BentoCard
      title="Finance"
      subtitle={`${currentMonth.label} snapshot`}
      icon={<Wallet size={16} />}
      accent="violet"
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
            <p className="mt-1 font-tabular font-mono text-lg font-semibold text-zinc-50 sm:text-xl">
              ${total.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Income
            </p>
            <p className="mt-1 font-tabular font-mono text-lg font-semibold text-success-bright sm:text-xl">
              +${currentMonth.income.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Expenses
            </p>
            <p className="mt-1 font-tabular font-mono text-lg font-semibold text-red-400 sm:text-xl">
              -${currentMonth.expenses.toLocaleString()}
            </p>
          </div>
        </div>
        <IncomeExpenseTrend data={financeTrend} />
      </div>
    </BentoCard>
  );
}
