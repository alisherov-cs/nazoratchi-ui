import { Button, Table, Tag } from 'antd';
import { CalendarDays, Filter, Plus, TrendingUp, UserCheck, UserX, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { dashboardStats, attendanceRows, employees } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';
import { StatCard } from '../components/common/StatCard';
import { initials } from '../utils/format';
import { TrendChart } from '../components/charts/TrendChart';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Boshqaruv paneli"
        description="Bir joyda davomat, ish jadvali, topshiriqlar, jarimalar va filiallarni kuzatib boring."
        actions={
          <>
            <Button icon={<Filter size={16} />}>Filtr</Button>
            <Button type="primary" icon={<Plus size={16} />}>Qo'lda qayd yaratish</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title={dashboardStats[0].title} value={dashboardStats[0].value} delta={dashboardStats[0].delta} tone="emerald" icon={Users} />
        <StatCard title={dashboardStats[1].title} value={dashboardStats[1].value} delta={dashboardStats[1].delta} tone="sky" icon={UserCheck} />
        <StatCard title={dashboardStats[2].title} value={dashboardStats[2].value} delta={dashboardStats[2].delta} tone="amber" icon={CalendarDays} />
        <StatCard title={dashboardStats[3].title} value={dashboardStats[3].value} delta={dashboardStats[3].delta} tone="rose" icon={UserX} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <SectionCard title="Xodimlar davomati" extra={<Link to="/employees" className="text-sm text-sky-300 hover:text-sky-200">Ko\'proq</Link>}>
          <Table
            dataSource={attendanceRows}
            pagination={false}
            rowKey="id"
            columns={[
              {
                title: 'Xodim',
                dataIndex: 'employeeName',
                render: (value: string, row) => (
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/6 text-sm font-semibold text-white/80">{initials(value)}</div>
                    <div>
                      <div className="font-medium text-white">{value}</div>
                      <div className="text-xs text-white/45">{row.branch}</div>
                    </div>
                  </div>
                ),
              },
              { title: 'Kirish', dataIndex: 'checkIn', render: (value: string) => <Tag color={value === '--:--' ? 'red' : 'green'}>{value}</Tag> },
              { title: 'Chiqish', dataIndex: 'checkOut' },
              { title: 'Qo\'shimcha', dataIndex: 'bonus' },
              { title: 'Jami', dataIndex: 'total' },
              { title: 'Manba', dataIndex: 'source' },
            ]}
          />
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Tezkor amallar">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <Button size="large" block icon={<Plus size={16} />}>Yangi xodim</Button>
              <Button size="large" block icon={<CalendarDays size={16} />}>Yangi jadval</Button>
              <Button size="large" block icon={<TrendingUp size={16} />}>Analitikani ko'rish</Button>
              <Button size="large" block icon={<Filter size={16} />}>Filter ochish</Button>
            </div>
          </SectionCard>

          <SectionCard title="Smena xulosasi">
            <div className="space-y-4">
              {employees.slice(0, 3).map((employee) => (
                <div key={employee.id} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div>
                    <div className="font-medium text-white">{employee.fullName}</div>
                    <div className="text-sm text-white/45">{employee.role} · {employee.branch}</div>
                  </div>
                  <Tag color={employee.status === 'Active' ? 'green' : employee.status === 'Late' ? 'gold' : 'red'}>{employee.status}</Tag>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <TrendChart />
        <SectionCard title="Bugungi izohlar">
          <div className="space-y-3">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-white/60">Kechikish bo'yicha</div>
              <div className="mt-1 text-lg font-semibold text-white">2 nafar xodim</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-white/60">Tushuntirish kutilyapti</div>
              <div className="mt-1 text-lg font-semibold text-white">1 ta qayd</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-white/60">Tasdiqlanmagan soatlar</div>
              <div className="mt-1 text-lg font-semibold text-white">8 soat</div>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
