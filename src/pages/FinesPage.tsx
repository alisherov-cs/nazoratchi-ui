import { Button, Input, Modal, Select, Segmented, Switch, Table, Tag } from 'antd';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { fineTemplates } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';
import { formatMoney } from '../utils/format';

export function FinesPage() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"Yoqilgan" | "O'chirilgan">("Yoqilgan");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Jarimalar"
        description="Kechikish, erta ketish, chiqish yo'q va kelmagan kunlar uchun shablonlarni boshqaring."
        actions={<Button type="primary" icon={<Plus size={16} />} onClick={() => setOpen(true)}>Jarima yaratish</Button>}
      />

      <SectionCard title="Faol shablonlar">
        <Table
          dataSource={fineTemplates}
          pagination={false}
          rowKey="id"
          columns={[
            { title: 'Nomi', dataIndex: 'name' },
            { title: 'Turi', dataIndex: 'type' },
            { title: 'Vaqt chegarasi', dataIndex: 'limit' },
            { title: 'Miqdor', dataIndex: 'amount', render: (value: number) => formatMoney(value) },
          ]}
        />
      </SectionCard>

      <Modal title="Jarima yaratish" open={open} onCancel={() => setOpen(false)} onOk={() => setOpen(false)} okText="Keyingi" cancelText="Bekor qilish" width={760}>
        <div className="space-y-5 pt-2">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="text-sm text-white/70">Jarima nomi</div>
              <Input placeholder="Sotuvchilar, ofitsiantlar..." />
            </div>
            <div className="space-y-2">
              <div className="text-sm text-white/70">Holat</div>
              <Segmented value={status} onChange={(value) => setStatus(value as typeof status)} options={["Yoqilgan", "O\'chirilgan"]} block />
            </div>
          </div>
          <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
            <div className="mb-3 text-sm text-white/55">Jarima shablonlari</div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {['Kech kelish', 'Erta ketish', "Chiqish yo\'q", 'Kelmagan kun'].map((item) => (
                <button key={item} className="rounded-2xl border border-white/8 bg-black/10 px-3 py-4 text-left text-sm text-white/80 hover:bg-white/5">
                  + {item}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Input placeholder="Miqdor" defaultValue="0" />
            <Select defaultValue="Summada" options={[{ value: 'Summada' }, { value: 'Foizda' }]} />
            <Switch checkedChildren="Faol" unCheckedChildren="Nofaol" defaultChecked />
          </div>
        </div>
      </Modal>
    </div>
  );
}
