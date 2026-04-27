import { Button, Segmented, Table, Tag } from 'antd';
import { Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { permissions, roles } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sozlamalar"
        description="Rollar, ruxsatlar va tizim siyosatlarini bitta joyda boshqaring."
        actions={
          <>
            <Button icon={<Sparkles size={16} />}>Siyosat ko'rinishi</Button>
            <Button type="primary" icon={<Plus size={16} />}>Rol yaratish</Button>
          </>
        }
      />

      <SectionCard title="Ruxsatlarni boshqarish" extra={<Segmented options={["Joriy rollar", "Arxiv", "Audit"]} />}>
        <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            {roles.map((role) => (
              <div key={role.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-semibold text-white">{role.name}</div>
                    <div className="text-sm text-white/45">{role.description}</div>
                  </div>
                  <Tag color="purple">{role.users} user</Tag>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/65">
                  <span className="rounded-full border border-white/8 px-2.5 py-1">{role.permissions} permissions</span>
                  <span className="rounded-full border border-white/8 px-2.5 py-1">Aktiv</span>
                </div>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03]">
            <div className="grid grid-cols-4 gap-3 border-b border-white/8 px-4 py-3 text-sm text-white/45">
              <div>Modul</div><div>O'qish</div><div>Yozish</div><div>O'chirish</div>
            </div>
            {permissions.map((permission) => (
              <div key={permission.name} className="grid grid-cols-4 gap-3 border-b border-white/6 px-4 py-4 text-sm last:border-0">
                <div className="font-medium text-white">{permission.name}</div>
                <div>{permission.read ? <Tag color="green">Yoqilgan</Tag> : <Tag>O'chirilgan</Tag>}</div>
                <div>{permission.write ? <Tag color="green">Yoqilgan</Tag> : <Tag>O'chirilgan</Tag>}</div>
                <div>{permission.remove ? <Tag color="red">Yoqilgan</Tag> : <Tag>O'chirilgan</Tag>}</div>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Maxfiylik siyosati">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-white/55">
            HRD ilovasi orqali shaxsiy ma'lumotlarni qanday to'plash, ishlatish va uzatish haqida ma'lumot.
          </div>
        </SectionCard>
        <SectionCard title="Yordam va qo'llab-quvvatlash">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-white/55">
            HRD -Staff Track yordam markaziga murojaat qiling yoki tizim administratoriga yozing.
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
