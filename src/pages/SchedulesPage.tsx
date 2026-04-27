import { Button, Form, Input, Modal, Select, Segmented, Switch, TimePicker } from 'antd';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { schedules } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';
import dayjs from 'dayjs';

export function SchedulesPage() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<'Flexible' | 'Adaptive'>('Adaptive');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Jadvallar"
        description="Moslashuvchan va erkin grafiklar, tanaffuslar va kunlar kesimida ish vaqtini sozlang."
        actions={<Button type="primary" icon={<Plus size={16} />} onClick={() => setOpen(true)}>Yangi jadval</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="Mavjud jadvallar">
          <div className="space-y-4">
            {schedules.map((schedule) => (
              <div key={schedule.id} className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold text-white">{schedule.name}</div>
                    <div className="text-sm text-white/45">{schedule.kind} · {schedule.cycle}</div>
                  </div>
                  <Switch checked={schedule.overtime} />
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-4 text-sm text-white/70">
                  <div className="rounded-2xl border border-white/8 bg-black/10 p-3">Boshlanish: {schedule.startDate}</div>
                  <div className="rounded-2xl border border-white/8 bg-black/10 p-3">Ish vaqti: {schedule.start} — {schedule.end}</div>
                  <div className="rounded-2xl border border-white/8 bg-black/10 p-3">Tanaffus: {schedule.breakStart ?? '--'} — {schedule.breakEnd ?? '--'}</div>
                  <div className="rounded-2xl border border-white/8 bg-black/10 p-3">Qo'shimcha: {schedule.overtime ? "Yoqilgan" : "O\'chirilgan"}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Jadval shabloni">
          <div className="grid gap-3">
            <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-white/55">Haftalik yuklama</div>
              <div className="mt-2 text-3xl font-semibold text-white">7 kun</div>
            </div>
            <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-white/55">Ishchi kunlar</div>
              <div className="mt-2 text-3xl font-semibold text-white">5 / 7</div>
            </div>
            <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-white/55">Tushlik tanaffusi</div>
              <div className="mt-2 text-3xl font-semibold text-white">1 soat</div>
            </div>
          </div>
        </SectionCard>
      </div>

      <Modal title="Yangi jadval" open={open} onCancel={() => setOpen(false)} onOk={() => setOpen(false)} okText="Saqlash" cancelText="Bekor qilish" width={640}>
        <div className="space-y-4 pt-2">
          <Segmented options={['Adaptive', 'Flexible']} value={kind} onChange={(value) => setKind(value as 'Flexible' | 'Adaptive')} block />
          <Form layout="vertical" className="grid gap-4 md:grid-cols-2">
            <Form.Item label="Nomi" className="md:col-span-2"><Input placeholder="Jadval nomi" /></Form.Item>
            <Form.Item label="Boshlanish sanasi"><Input defaultValue={dayjs('2026-04-22').format('YYYY-MM-DD')} /></Form.Item>
            <Form.Item label="Sikl"><Input defaultValue="7" /></Form.Item>
            <Form.Item label="Ish boshlanishi"><TimePicker defaultValue={dayjs('09:00', 'HH:mm')} className="w-full" /></Form.Item>
            <Form.Item label="Ish tugashi"><TimePicker defaultValue={dayjs('18:00', 'HH:mm')} className="w-full" /></Form.Item>
            <Form.Item label="Tanaffus boshlanishi"><TimePicker defaultValue={dayjs('13:00', 'HH:mm')} className="w-full" /></Form.Item>
            <Form.Item label="Tanaffus tugashi"><TimePicker defaultValue={dayjs('14:00', 'HH:mm')} className="w-full" /></Form.Item>
            <Form.Item label="Qo'shimcha ish vaqti"><Switch defaultChecked /></Form.Item>
            <Form.Item label="Bo'lim"><Select options={[{ value: 'Savdo' }, { value: 'Kadrlar' }]} /></Form.Item>
          </Form>
        </div>
      </Modal>
    </div>
  );
}
