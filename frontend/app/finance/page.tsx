'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDownToLine, ArrowUpFromLine, Banknote, PiggyBank, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import BentoCard from '@/components/BentoCard';
import ChartSkeleton from '@/components/ChartSkeleton';
import MonthSelector from '@/components/MonthSelector';
import TransactionList from '@/components/TransactionList';
import AccountsCard from '@/components/AccountsCard';
import { accounts, financeTrend, monthlyFinance } from '@/lib/finance-data';

const IncomeExpenseTrend = dynamic(() => import('@/components/charts/IncomeExpenseTrend'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});
const CashflowBars = dynamic(() => import('@/components/charts/CashflowBars'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});
const CategorySpending = dynamic(() => import('@/components/charts/CategorySpending'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

export default function FinancePage() {
  const [index, setIndex] = useState(monthlyFinance.length - 1);
  const month = monthlyFinance[index];

  const categorySlices = useMemo(() => {
    const groups = new Map<string, number>();
    for (const tx of month.transactions) {
      if (tx.type !== 'expense') continue;
      groups.set(tx.category, (groups.get(tx.category) ?? 0) + tx.amount);
    }
    return [...groups.entries()].map(([name, value]) => ({ name, value }));
  }, [month]);

  return (
    <div>
      <PageHeader
        title="Finance"
        subtitle="Monthly money tracker"
        icon={<Wallet size={18} />}
        actions={
          <MonthSelector
            label={month.label}
            canPrev={index > 0}
            canNext={index < monthlyFinance.length - 1}
            onPrev={() => setIndex((i) => Math.max(0, i - 1))}
            onNext={() => setIndex((i) => Math.min(monthlyFinance.length - 1, i + 1))}
          />
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Income"
          value={month.income}
          delta="+5% vs avg"
          deltaTone="up"
          icon={<ArrowDownToLine size={17} strokeWidth={2.4} />}
          accent="#22C55E"
          hint="salary + freelance"
        />
        <StatCard
          label="Expenses"
          value={month.expenses}
          delta="-2% vs avg"
          deltaTone="down"
          icon={<ArrowUpFromLine size={17} strokeWidth={2.4} />}
          accent="#ef4444"
          hint="all categories combined"
        />
        <StatCard
          label="Net Saved"
          value={month.savings}
          delta="+$410"
          deltaTone="up"
          icon={<PiggyBank size={17} strokeWidth={2.4} />}
          accent="#38bdf8"
          hint="income minus expenses"
        />
        <StatCard
          label="Savings Rate"
          value={month.savings_rate}
          delta="+4 pts"
          deltaTone="up"
          icon={<Banknote size={17} strokeWidth={2.4} />}
          accent="#f59e0b"
          hint="of income retained"
        />
      </div>

      <div className="mt-4 grid grid-cols-12 gap-4">
        <BentoCard
          title="Income vs Expenses"
          subtitle="6-month cashflow trend"
          icon={<TrendingUp size={16} />}
          accent="violet"
          className="col-span-12 lg:col-span-7"
        >
          <IncomeExpenseTrend data={financeTrend} />
        </BentoCard>

        <BentoCard
          title="Monthly Savings"
          subtitle="net cashflow per month"
          icon={<TrendingDown size={16} />}
          accent="sky"
          className="col-span-12 sm:col-span-6 lg:col-span-5"
        >
          <CashflowBars data={financeTrend.map((d) => ({ label: d.label, net: d.net }))} />
        </BentoCard>

        <BentoCard
          title="Spending by Category"
          subtitle={`${month.short} breakdown`}
          icon={<Banknote size={16} />}
          accent="amber"
          className="col-span-12 sm:col-span-6 lg:col-span-5"
        >
          <CategorySpending data={categorySlices} />
        </BentoCard>

        <BentoCard
          title="Accounts"
          subtitle="current balances"
          icon={<Wallet size={16} />}
          accent="violet"
          className="col-span-12 lg:col-span-7"
        >
          <AccountsCard accounts={accounts} />
        </BentoCard>

        <BentoCard
          title="Recent Transactions"
          subtitle={`${month.transactions.length} entries in ${month.short}`}
          icon={<Banknote size={16} />}
          accent="violet"
          className="col-span-12"
        >
          <TransactionList transactions={month.transactions} />
        </BentoCard>
      </div>
    </div>
  );
}
