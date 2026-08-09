import Sparkline from '@/components/charts/Sparkline';
import { widgetFinance } from '@/lib/widget-data';

interface Props {
  data: typeof widgetFinance;
}

export default function FinanceWidget({ data }: Props) {
  const { netWorth, monthlySpend, cashRemaining, savingsRate, trend, topCategory } = data;

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Net Worth</p>
          <p className="mt-1 font-tabular font-mono text-2xl font-semibold text-zinc-50">
            ${netWorth.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Cash Left</p>
          <p className="mt-1 font-tabular font-mono text-2xl font-semibold text-success-bright">
            ${cashRemaining.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Monthly Spend</p>
          <p className="mt-1 font-tabular font-mono text-2xl font-semibold text-red-400">
            ${monthlySpend.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Savings Rate</p>
          <p className="mt-1 font-tabular font-mono text-2xl font-semibold text-accent-bright">
            {savingsRate}%
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-end gap-4">
        <Sparkline data={trend} color="#6C63FF" height={40} />
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Top Category</p>
          <p className="mt-1 font-mono text-[13px] font-medium text-accent-bright">Housing</p>
        </div>
      </div>
    </div>
  );
}