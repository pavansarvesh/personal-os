import { CreditCard, Landmark, Smartphone, Wallet } from 'lucide-react';
import type { AccountBalance } from '@/lib/types';

const iconMap: Record<string, typeof Wallet> = {
  Checking: Landmark,
  Savings: Landmark,
  UPI: Smartphone,
  Credit: CreditCard,
};

interface Props {
  accounts: AccountBalance[];
}

export default function AccountsCard({ accounts }: Props) {
  const total = accounts.reduce((sum, a) => sum + a.balance, 0);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Total balance
          </p>
          <p className="font-tabular font-mono text-2xl font-semibold text-zinc-50">
            ${total.toLocaleString()}
          </p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent-bright">
          <Wallet size={18} />
        </span>
      </div>

      <ul className="mt-4 flex-1 space-y-3">
        {accounts.map((account) => {
          const Icon = iconMap[account.type.split(' ')[0]] ?? Wallet;
          const positive = account.balance >= 0;
          return (
            <li key={account.id} className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${account.color}1f`, color: account.color }}
              >
                <Icon size={16} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-zinc-200">{account.name}</p>
                <p className="font-mono text-[11px] text-zinc-600">{account.type}</p>
              </div>
              <span
                className={`font-tabular font-mono text-sm font-semibold ${
                  positive ? 'text-zinc-100' : 'text-red-400'
                }`}
              >
                {positive ? '' : '-'}${Math.abs(account.balance).toLocaleString()}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
