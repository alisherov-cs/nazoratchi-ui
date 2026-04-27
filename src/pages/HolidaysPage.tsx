import { Button, Form, Input, Modal, Select, Switch, Table, Tag } from 'antd';
import { Filter, Plus } from 'lucide-react';
import { useState } from 'react';
import { holidays } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';

export function HolidaysPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bayramlar"
        description="Milliy va korporativ dam olish kunlarini filial, bo'lim, lavozim yoki jadval bo'yicha sozlang."
        actions={
          <>
            <Button icon={<Filter size={16} />}>Filtr</Button>
            <Button type="primary" icon={<Plus size={16} />} onClick={() => setOpen(true)}>Bayram qo'shish</Button>
          </>
        }
      />

      <SectionCard title="Bayramlar ro'yxati">
        <Table
          dataSource={holidays}
          pagination={false}
          rowKey="id"
          columns={[
            { title: 'Bayram', dataIndex: 'name' },
            { title: 'Sana', dataIndex: 'date' },
            { title: 'Qamrov', dataIndex: 'scope' },
            { title: 'Holat', dataIndex: 'status', render: (value: string) => <Tag color={value === 'Confirmed' ? 'green' : 'gold'}>{value}</Tag> },
          ]}
        />
      </SectionCard>

      <Modal title="Bayram yaratish" open={open} onCancel={() => setOpen(false)} onOk={() => setOpen(false)} okText={"O'zgarishlarni saqlash"} cancelText="Bekor qilish" width={720}>
        <div className="space-y-4 pt-2">
          <Form layout="vertical" className="grid gap-4 md:grid-cols-2">
            <Form.Item label="Bayram nomi" className="md:col-span-2"><Input placeholder="Bayram nomi" /></Form.Item>
            <Form.Item label="Tavsif" className="md:col-span-2"><Input placeholder="Ixtiyoriy" /></Form.Item>
            <Form.Item label="Sana"><Input defaultValue="2026-04-22" /></Form.Item>
            <Form.Item label="Har yili takrorlanadi"><Switch /></Form.Item>
            <Form.Item label="Filiallar"><Select placeholder="Filiallarni tanlang" mode="multiple" options={[{ value: "Savdo bo'limi" }, { value: 'Avantika medex' }]} /></Form.Item>
            <Form.Item label="Bo'limlar"><Select placeholder="Bo'limlarni tanlang" mode="multiple" options={[{ value: 'Savdo' }, { value: 'Kadrlar' }]} /></Form.Item>
            <Form.Item label="Lavozimlar"><Select placeholder="Lavozimlarni tanlang" mode="multiple" options={[{ value: 'Ishchi' }, { value: 'Administrator' }]} /></Form.Item>
            <Form.Item label="Jadvallar"><Select placeholder="Jadvallarni tanlang" mode="multiple" options={[{ value: 'Moslashuvchan' }, { value: 'Erkin' }]} /></Form.Item>
          </Form>
        </div>
      </Modal>
    </div>
  );
}
