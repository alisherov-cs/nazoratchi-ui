import { ArrowUpRight, LucideIcon } from 'lucide-react';
import { cn } from '../../lib/cn';

const tones: Record<string, string> = {
  emerald: 'from-emerald-400/20 to-emerald-500/5 text-emerald-300',
  sky: 'from-sky-400/20 to-sky-500/5 text-sky-300',
  violet: 'from-violet-400/20 to-violet-500/5 text-violet-300',
  amber: 'from-amber-400/20 to-amber-500/5 text-amber-300',
  rose: 'from-rose-400/20 to-rose-500/5 text-rose-300',
};

type Props = {
  title: string;
  value: string;
  delta?: string;
  tone: keyof typeof tones;
  icon: LucideIcon;
};

export function StatCard({ title, value, delta, tone, icon: Icon }: Props) {
  return (
    <div className={cn('glass-card rounded-3xl p-5 relative overflow-hidden', 'bg-gradient-to-br', tones[tone])}>
      <div className="absolute inset-0 soft-grid opacity-[0.08] pointer-events-none" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/60">{title}</p>
          <div className="mt-2 flex items-end gap-3">
            <h3 className="text-3xl font-semibold tracking-tight text-white">{value}</h3>
            {delta ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70">
                <ArrowUpRight size={12} />
                {delta}
              </span>
            ) : null}
          </div>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/80">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}
