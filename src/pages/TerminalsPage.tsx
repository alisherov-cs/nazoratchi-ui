import { Button, Tag } from 'antd';
import { Filter, Plus, RefreshCw } from 'lucide-react';
import { terminals } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';

function statusTag(status: string) {
  if (status === 'Online') return <Tag color="green">Online</Tag>;
  if (status === 'Syncing') return <Tag color="gold">Sinxronlanmoqda</Tag>;
  return <Tag color="red">Offline</Tag>;
}

export function TerminalsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Terminallar"
        description="Qurilma holati, sinxronlash va xodimlarga bog'langan terminallar."
        actions={
          <>
            <Button icon={<RefreshCw size={16} />}>Ro'yxatni yangilash</Button>
            <Button icon={<Filter size={16} />}>Filtr</Button>
            <Button type="primary" icon={<Plus size={16} />}>Terminal qo'shish</Button>
          </>
        }
      />

      <SectionCard title="Qurilmalar">
        <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03]">
          <div className="grid grid-cols-4 gap-3 border-b border-white/8 px-4 py-3 text-sm text-white/45">
            <div>Nomi</div><div>Holati</div><div>So'nggi yangilanish</div><div>Sinxronlashtirish</div>
          </div>
          {terminals.map((terminal) => (
            <div key={terminal.id} className="grid grid-cols-4 gap-3 border-b border-white/6 px-4 py-4 text-sm last:border-0">
              <div className="font-medium text-white">{terminal.name}</div>
              <div>{statusTag(terminal.status)}</div>
              <div className="text-white/70">{terminal.updatedAt}</div>
              <div><Button size="small">Tekshirish</Button></div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
