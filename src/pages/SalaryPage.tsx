import { Button, Input, Modal, Select, Switch, Table } from 'antd';
import { Plus, ReceiptText } from 'lucide-react';
import { useState } from 'react';
import { salaryItems } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';
import { formatMoney, safeDateLabel } from '../utils/format';

export function SalaryPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ish haqi tarixi"
        description="Xodimlar uchun ish haqi turlari, miqdorlar va boshlanish sanalarini boshqaring."
        actions={
          <>
            <Button icon={<ReceiptText size={16} />}>To'lovlar ro'yxati</Button>
            <Button type="primary" icon={<Plus size={16} />} onClick={() => setOpen(true)}>Ish haqini o'rnatish</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <SectionCard title="Asosiy ish haqi"><div className="text-2xl font-semibold text-white">0 so'm</div></SectionCard>
        <SectionCard title="Bonuslar"><div className="text-2xl font-semibold text-emerald-300">0 so'm</div></SectionCard>
        <SectionCard title="Jarimalar"><div className="text-2xl font-semibold text-rose-300">0 so'm</div></SectionCard>
        <SectionCard title="To'langan"><div className="text-2xl font-semibold text-sky-300">0 so'm</div></SectionCard>
        <SectionCard title="Qolgan"><div className="text-2xl font-semibold text-amber-300">0 so'm</div></SectionCard>
      </div>

      <SectionCard title="Hisoblangan ish haqi">
        <Table
          dataSource={salaryItems}
          pagination={false}
          rowKey="id"
          columns={[
            { title: 'Ish haqi turi', dataIndex: 'type' },
            { title: 'Summa', dataIndex: 'amount', render: (value: number) => formatMoney(value) },
            { title: 'Boshlanish sanasi', dataIndex: 'startDate', render: (value: string) => safeDateLabel(value) },
            { title: "Qat'iy", dataIndex: "fixed", render: (value: boolean) => (value ? 'Ha' : "Yo'q") },
          ]}
        />
      </SectionCard>

      <Modal title="Ish haqini o'rnatish" open={open} onCancel={() => setOpen(false)} onOk={() => setOpen(false)} okText="Saqlash" cancelText="Bekor qilish">
        <div className="space-y-4 pt-2">
          <Select className="w-full" defaultValue="Oylik" options={[{ value: 'Oylik' }, { value: 'Soatlik' }, { value: 'Loyiha' }]} />
          <Input placeholder="Summa" defaultValue="0" />
          <Input placeholder="Boshlanish sanasi" defaultValue="April 22nd, 2026" />
          <Switch checkedChildren="Qat'iy summa" unCheckedChildren="Hisoblanadi" />
        </div>
      </Modal>
    </div>
  );
}
