import { Button, Form, Input, Modal, Table, Tag } from 'antd';
import { MapPinPlus, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { branches } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';
import { BranchMap } from '../components/map/BranchMap';

export function BranchesPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Shoxobchalar"
        description="Filial manzili, radiusi va xodimlar sonini boshqaring. Xarita bilan birga ishlaydi."
        actions={
          <>
            <Button icon={<Search size={16} />}>Filtr</Button>
            <Button type="primary" icon={<Plus size={16} />} onClick={() => setOpen(true)}>Yangi shoxobcha</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <BranchMap branches={branches} active={branches[0]} />
        <SectionCard title="Filiallar ro'yxati">
          <Table
            dataSource={branches}
            pagination={false}
            rowKey="id"
            columns={[
              { title: 'Nomi', dataIndex: 'name' },
              { title: 'Manzil', dataIndex: 'address' },
              { title: 'Xodimlar', dataIndex: 'employees' },
              { title: 'Radius', dataIndex: 'radius', render: (value: number) => `${value} m` },
              { title: 'Holat', dataIndex: 'status', render: (value: string) => <Tag color={value === 'Working' ? 'green' : 'gold'}>{value}</Tag> },
            ]}
          />
        </SectionCard>
      </div>

      <Modal title="Yangi shoxobcha" open={open} onCancel={() => setOpen(false)} onOk={() => setOpen(false)} okText={"Qo'shish"} cancelText="Bekor qilish" width={820}>
        <div className="space-y-4 pt-2">
          <Form layout="vertical" className="grid gap-4 md:grid-cols-2">
            <Form.Item label="Nomi" className="md:col-span-2"><Input placeholder="Nomi" /></Form.Item>
            <Form.Item label="Manzil" className="md:col-span-2"><Input placeholder="Manzil" /></Form.Item>
            <Form.Item label="Radius (m)"><Input defaultValue="100" /></Form.Item>
            <Form.Item label="Lat / Lng"><Input placeholder="41.55, 60.63" /></Form.Item>
          </Form>
          <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-3">
            <div className="mb-2 flex items-center gap-2 text-sm text-white/55"><MapPinPlus size={14} /> Xarita preview</div>
            <BranchMap branches={branches} active={branches[0]} />
          </div>
        </div>
      </Modal>
    </div>
  );
}
