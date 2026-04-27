import { Button, Dropdown, Form, Input, Modal } from 'antd';
import { KeyRound, Languages, LockKeyhole, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { profileMetrics } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';

const langItems = [
  { key: 'uz', label: 'UZ' },
  { key: 'ru', label: 'RU' },
  { key: 'en', label: 'EN' },
];

export function ProfilePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profil"
        description="Shaxsiy hisobingiz va sozlamalaringizni boshqaring."
        actions={
          <>
            <Dropdown menu={{ items: langItems }} placement="bottomRight">
              <Button icon={<Languages size={16} />}>Til</Button>
            </Dropdown>
            <Button type="primary" icon={<KeyRound size={16} />} onClick={() => setOpen(true)}>Parolni o'zgartirish</Button>
          </>
        }
      />

      <SectionCard title="Hisob kartasi">
        <div className="overflow-hidden rounded-[28px] border border-white/8 bg-gradient-to-br from-violet-500/20 via-white/[0.03] to-cyan-500/10 p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid h-24 w-24 place-items-center rounded-full bg-violet-600 text-3xl font-semibold text-white shadow-lg shadow-violet-500/20">XO</div>
              <div>
                <div className="text-2xl font-semibold text-white">Xorazm farma DEMO</div>
                <div className="text-sm text-white/55">Shaxsiy hisobingiz va sozlamalaringizni boshqaring</div>
              </div>
            </div>
            <Button icon={<ShieldCheck size={16} />}>Parolni o'zgartirish</Button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {profileMetrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-white/8 bg-black/20 p-4">
                <div className="flex items-center gap-3 text-white/55">
                  {metric.icon === 'phone' ? <Phone size={16} /> : metric.icon === 'calendar' ? <LockKeyhole size={16} /> : <ShieldCheck size={16} />}
                  <span className="text-sm">{metric.label}</span>
                </div>
                <div className="mt-2 text-lg font-semibold text-white">{metric.value}</div>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Hisob faoliyati">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-white/75">Oxirgi kirish: bugun 16:30</div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-white/75">Tizim: Faol</div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-white/75">Ruxsatlar: Administrator</div>
        </div>
      </SectionCard>

      <Modal
        title="Parolni o'zgartirish"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => setOpen(false)}
        okText="O'zgartirish"
        cancelText="Bekor qilish"
      >
        <Form layout="vertical" className="pt-2">
          <Form.Item label="Joriy parol"><Input.Password placeholder="Joriy parol" /></Form.Item>
          <Form.Item label="Yangi parol"><Input.Password placeholder="Yangi parol" /></Form.Item>
          <Form.Item label="Yangi parolni tasdiqlang"><Input.Password placeholder="Yangi parolni tasdiqlang" /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
