import { Button, Tag } from 'antd';
import { ArrowLeft, CalendarDays, MapPin, Smartphone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SectionCard } from '../components/common/SectionCard';

export function AttendancePage() {
  const params = useParams();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/employees" className="grid h-11 w-11 place-items-center rounded-2xl border border-white/8 bg-white/5 text-white/80">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-white">Davomat</h1>
          <p className="text-sm text-white/50">Xodim #{params.id}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SectionCard title="Kutgan soatlar">
          <div className="text-3xl font-semibold text-white">128</div>
        </SectionCard>
        <SectionCard title="Haqiqiy soatlar">
          <div className="text-3xl font-semibold text-white">0</div>
          <div className="mt-2 text-sm text-rose-300">0.0% davomat</div>
        </SectionCard>
        <SectionCard title="Kechikish daqiqalari">
          <div className="text-3xl font-semibold text-white">420</div>
        </SectionCard>
        <SectionCard title="Yo'q kunlar">
          <div className="text-3xl font-semibold text-white">2</div>
        </SectionCard>
      </div>

      <SectionCard title="2026-04-22 ga tegishli belgilar" extra={<Button icon={<CalendarDays size={16} />}>April 2026</Button>}>
        <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03]">
          <div className="grid grid-cols-6 gap-3 border-b border-white/8 px-4 py-3 text-sm text-white/45">
            <div>Vaqt</div><div>Faoliyat</div><div>Holati</div><div>Izohlar va Manzil</div><div>Manba</div><div>Tasdiqlash</div>
          </div>
          <div className="grid grid-cols-6 gap-3 px-4 py-5 text-sm items-center">
            <div className="font-medium text-white">16:00</div>
            <div><Tag color="green">Kirish</Tag></div>
            <div><Tag color="gold">Kechikkan 420 daqiqa</Tag></div>
            <div className="flex items-center gap-2 text-sky-300"><MapPin size={14} /> Xaritada ochish</div>
            <div className="flex items-center gap-2 text-white/70"><Smartphone size={14} /> Mobil</div>
            <div className="h-10 w-10 rounded-full bg-white/10" />
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
