import { Target } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import BentoCard from '@/components/BentoCard';

export default function GoalsPage() {
  return (
    <div>
      <PageHeader
        title="Goals"
        subtitle="Long-term objectives and outcomes"
        icon={<Target size={18} />}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <BentoCard title="Career" subtitle="Land AI/ML internship" accent="violet" icon={<Target size={16} />}>
          <div className="space-y-3">
            <p className="text-zinc-300">Stripe, OpenAI, Anthropic applications in progress</p>
            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full rounded-full bg-accent-bright w-1/2" />
            </div>
            <p className="font-mono text-[11px] text-zinc-500">Due: Aug 2026</p>
          </div>
        </BentoCard>

        <BentoCard title="Learning" subtitle="Complete ML papers" accent="amber" icon={<Target size={16} />}>
          <div className="space-y-3">
            <p className="text-zinc-300">20 papers on RAG & agents</p>
            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full rounded-full bg-amber-400 w-3/10" />
            </div>
            <p className="font-mono text-[11px] text-zinc-500">Due: Dec 2026</p>
          </div>
        </BentoCard>

        <BentoCard title="Finance" subtitle="Build emergency fund" accent="sky" icon={<Target size={16} />}>
          <div className="space-y-3">
            <p className="text-zinc-300">3 months expenses saved</p>
            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full rounded-full bg-sky-400 w-1/3" />
            </div>
            <p className="font-mono text-[11px] text-zinc-500">Due: Jun 2026</p>
          </div>
        </BentoCard>
      </div>
    </div>
  );
}