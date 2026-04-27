import { Button, Drawer, Form, Input, Select, Table, Tag } from 'antd';
import { Edit3, Plus, Search, Upload } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { employees } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';
import { initials } from '../utils/format';

export function EmployeesPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Xodimlar"
        description="Xodimlar ro'yxati, lavozim, filial va jadval holatini bitta sahifada boshqaring."
        actions={
          <>
            <Button icon={<Upload size={16} />}>Excel yuklab olish</Button>
            <Button type="primary" icon={<Plus size={16} />} onClick={() => setOpen(true)}>Xodim qo'shish</Button>
          </>
        }
      />

      <SectionCard
        title="Xodimlar ro'yxati"
        extra={
          <div className="flex flex-wrap items-center gap-2">
            <Input prefix={<Search size={14} />} placeholder="Xodimni qidiring..." className="w-[240px]" />
            <Select defaultValue="Barcha filiallar" options={[{ value: 'Barcha filiallar' }, { value: "Savdo bo'limi" }, { value: 'Avantika medex' }]} className="w-[180px]" />
            <Select defaultValue="Barcha lavozimlar" options={[{ value: 'Barcha lavozimlar' }, { value: 'Ishchi' }, { value: 'Administrator' }]} className="w-[180px]" />
            <Select defaultValue="Barcha bo'limlar" options={[{ value: "Barcha bo'limlar" }, { value: 'Savdo' }, { value: 'Kadrlar' }]} className="w-[180px]" />
          </div>
        }
      >
        <Table
          dataSource={employees}
          rowKey="id"
          pagination={false}
          columns={[
            {
              title: 'Xodim',
              dataIndex: 'fullName',
              render: (value: string, row) => (
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/6 text-sm font-semibold text-white/80">{initials(value)}</div>
                  <div>
                    <div className="font-medium text-white">{value}</div>
                    <div className="text-xs text-white/45">ID #{row.id}</div>
                  </div>
                </div>
              ),
            },
            { title: 'Lavozim', dataIndex: 'role' },
            { title: 'Filiallar', dataIndex: 'branch' },
            { title: 'Jadval', dataIndex: 'schedule' },
            {
              title: 'Holat',
              dataIndex: 'status',
              render: (status: string) => <Tag color={status === 'Active' ? 'green' : status === 'Late' ? 'gold' : 'red'}>{status}</Tag>,
            },
            {
              title: 'Amal',
              key: 'action',
              render: (_, row) => (
                <div className="flex items-center gap-3">
                  <Link to={`/employees/${row.id}/attendance`} className="text-sky-300 hover:text-sky-200">Davomat</Link>
                  <Button type="text" icon={<Edit3 size={16} />} />
                </div>
              ),
            },
          ]}
        />
      </SectionCard>

      <Drawer title="Yangi xodim" open={open} onClose={() => setOpen(false)} width={560}>
        <Form layout="vertical" className="pt-2">
          <Form.Item label="Ism"><Input placeholder="Ism" /></Form.Item>
          <Form.Item label="Familiya"><Input placeholder="Familiya" /></Form.Item>
          <Form.Item label="Otasining ismi (ixtiyoriy)"><Input placeholder="Otasining ismi" /></Form.Item>
          <Form.Item label="Telefon"><Input placeholder="+998 90 123 45 67" /></Form.Item>
          <Form.Item label="Lavozim"><Select options={[{ value: 'Ishchi' }, { value: 'Administrator' }]} /></Form.Item>
          <Form.Item label="Bo'lim"><Select options={[{ value: 'Savdo' }, { value: 'Kadrlar' }]} /></Form.Item>
        </Form>
      </Drawer>
    </div>
  );
}
