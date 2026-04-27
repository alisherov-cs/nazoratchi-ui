import { Button } from 'antd';
import { Filter } from 'lucide-react';
import { analyticsSeries } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';
import { TrendChart } from '../components/charts/TrendChart';

function LeaderCard({ title, items }: { title: string; items: Array<{ name: string; badge: string }> }) {
  return (
    <SectionCard title={title}>
      <div className="space-y-3">
        {items.length ? items.map((item) => (
          <div key={item.name} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] p-4">
            <div>
              <div className="font-medium text-white">{item.name}</div>
              <div className="text-sm text-white/45">Ishchi</div>
            </div>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70">{item.badge}</span>
          </div>
        )) : <div className="text-sm text-white/45">Ma'lumot yo'q</div>}
      </div>
    </SectionCard>
  );
}

export function AnalyticsPage() {
  const late = [
    { name: 'Sunnat Axmetov', badge: '2 marta' },
    { name: 'Sadulla Alisherov', badge: '1 marta' },
  ];

  const absent = [
    { name: 'Sadulla Alisherov', badge: '2 marta' },
    { name: 'Sunnat Axmetov', badge: '1 marta' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Analitika" description="Davomat, kechikish, ishga kelmaslik va o'z vaqtida kelish trendlarini ko'ring." actions={<Button icon={<Filter size={16} />}>Filtr</Button>} />
      <TrendChart />
      <div className="grid gap-6 xl:grid-cols-3">
        <LeaderCard title="Kech qolish" items={late} />
        <LeaderCard title="Ishga kelmaslik" items={absent} />
        <LeaderCard title="O'z vaqtida kelish" items={[]} />
      </div>
      <SectionCard title="Trend jadvali">
        <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03]">
          <div className="grid grid-cols-4 gap-3 border-b border-white/8 px-4 py-3 text-sm text-white/45 md:grid-cols-5 xl:grid-cols-7">
            <div>Kun</div><div>Kech</div><div>Kelmagan</div><div>O'z vaqtida</div><div>Jami</div>
            <div className="hidden xl:block">Faol</div><div className="hidden xl:block">Izoh</div>
          </div>
          {analyticsSeries.slice(-6).map((point) => (
            <div key={point.day} className="grid grid-cols-4 gap-3 px-4 py-4 text-sm text-white/80 md:grid-cols-5 xl:grid-cols-7 border-b border-white/6 last:border-0">
              <div>{point.day}</div>
              <div>{point.late}</div>
              <div>{point.absent}</div>
              <div>{point.onTime}</div>
              <div>{point.late + point.absent + point.onTime}</div>
              <div className="hidden xl:block">Ha</div>
              <div className="hidden xl:block text-white/45">Kuzatuv davom etmoqda</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
