import { Button, Card, Modal, Input, Select, Tag } from 'antd';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { tasks } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';

const columns = [
  { key: 'Backlog', label: 'Kutilmoqda' },
  { key: 'In progress', label: 'Jarayonda' },
  { key: 'Done', label: 'Tugallangan' },
] as const;

export function TasksPage() {
  const [open, setOpen] = useState(false);

  const grouped = useMemo(
    () => Object.fromEntries(columns.map((col) => [col.key, tasks.filter((task) => task.status === col.key)])) as Record<(typeof columns)[number]['key'], typeof tasks>,
    [],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Topshiriqlar"
        description="Xodimlarga vazifa berish, ustuvorlik belgilash va bajarilish holatini kuzatish uchun taxta."
        actions={<Button type="primary" icon={<Plus size={16} />} onClick={() => setOpen(true)}>Yangi topshiriq</Button>}
      />

      <div className="grid gap-4 xl:grid-cols-3">
        {columns.map((column) => (
          <div key={column.key} className="glass-card rounded-[28px] p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-white">{column.label}</h2>
              <Tag color="blue">{grouped[column.key].length}</Tag>
            </div>
            <div className="space-y-3">
              {grouped[column.key].map((task) => (
                <Card key={task.id} className="border-white/8 bg-white/[0.03] text-white" bordered={false}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-medium text-white">{task.title}</div>
                      <div className="mt-1 text-sm text-white/50">{task.description}</div>
                    </div>
                    <Tag color={task.priority === 'High' ? 'red' : task.priority === 'Medium' ? 'gold' : 'green'}>{task.priority}</Tag>
                  </div>
                  <div className="mt-4 text-sm text-white/60">{task.assignee}</div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal title="Yangi topshiriq" open={open} onCancel={() => setOpen(false)} onOk={() => setOpen(false)} okText="Saqlash" cancelText="Bekor qilish">
        <div className="space-y-4 pt-2">
          <Input placeholder="Topshiriq nomi" />
          <Input.TextArea rows={4} placeholder="Tavsif" />
          <Select className="w-full" placeholder="Mas'ul xodim" options={[{ value: "Kadrlar bo'limi" }, { value: 'IT jamoa' }, { value: 'Buxgalteriya' }]} />
          <Select className="w-full" placeholder="Ustuvorlik" options={[{ value: 'Low' }, { value: 'Medium' }, { value: 'High' }]} />
        </div>
      </Modal>
    </div>
  );
}
