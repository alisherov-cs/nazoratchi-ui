import { Avatar, Button, Segmented, Table, Tag } from 'antd';
import { Filter, MapPinned, RotateCw } from 'lucide-react';
import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { employees, trackingRecords } from '../data/mock';
import { PageHeader } from '../components/common/PageHeader';
import { SectionCard } from '../components/common/SectionCard';

function statusColor(status: string) {
  if (status === 'Kechikish') return 'gold';
  if (status === 'Chiqish') return 'green';
  if (status === 'Kirish') return 'blue';
  return 'default';
}

export function TrackingPage() {
  const { id } = useParams();
  const employee = useMemo(() => employees.find((item) => String(item.id) === id) ?? employees[0], [id]);

  if (id) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={employee.fullName}
          description="Kuzatuv, kirish-chiqish holatlari va qaydlar bir joyda ko'rsatiladi."
          actions={
            <>
              <Button icon={<MapPinned size={16} />}>Xaritada ochish</Button>
              <Button icon={<RotateCw size={16} />}>Yangilash</Button>
            </>
          }
        />

        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <SectionCard title="Xodim kartasi">
            <div className="flex items-center gap-4">
              <Avatar size={72}>{employee.fullName.slice(0, 2).toUpperCase()}</Avatar>
              <div>
                <div className="text-xl font-semibold text-white">{employee.fullName}</div>
                <div className="text-sm text-white/55">{employee.role} • {employee.branch}</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Tag color="gold">Kechikkan 420 daqiqa</Tag>
                  <Tag color="green">Ishda</Tag>
                  <Tag color="blue">Mobil manba</Tag>
                </div>
              </div>
            </div>
          </SectionCard>
          <SectionCard title="Bugungi xulosa">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="text-xs text-white/45">Kirishlar</div>
                <div className="mt-2 text-2xl font-semibold text-white">1</div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="text-xs text-white/45">Chiqishlar</div>
                <div className="mt-2 text-2xl font-semibold text-white">1</div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="text-xs text-white/45">Kechikish</div>
                <div className="mt-2 text-2xl font-semibold text-rose-300">420</div>
              </div>
            </div>
          </SectionCard>
        </div>

        <SectionCard title="2026-04-22 ga tegishli belgilar">
          <Table
            dataSource={trackingRecords}
            pagination={false}
            rowKey="id"
            columns={[
              { title: 'Vaqt', dataIndex: 'time' },
              { title: 'Faoliyat', dataIndex: 'activity', render: (value: string) => <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" />{value}</span> },
              { title: 'Holati', dataIndex: 'status', render: (value: string) => <Tag color={statusColor(value)}>{value}</Tag> },
              { title: 'Izohlar va Manzil', dataIndex: 'note', render: (value: string | undefined) => <button className="text-sky-400 hover:text-sky-300">Xaritada ochish</button> },
              { title: 'Manba', dataIndex: 'source' },
              { title: 'Tasdiqlash', dataIndex: 'confirmedBy', render: (value: string) => <span className="text-white/70">{value}</span> },
            ]}
          />
        </SectionCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Xodimlarni kuzatish"
        description="Bugungi holat, manba va kechikishlarni tez ko'rish uchun mo'ljallangan panel."
        actions={
          <>
            <Button icon={<Filter size={16} />}>Filtr</Button>
            <Button icon={<RotateCw size={16} />}>Yangilash</Button>
          </>
        }
      />

      <SectionCard title="Holatlar" extra={<Segmented options={["Barchasi", "Ishda", "Kechikkan", "Ishda emas"]} />}> 
        <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03]">
          <div className="grid grid-cols-5 gap-3 border-b border-white/8 px-4 py-3 text-sm text-white/45">
            <div>Xodim</div><div>Lavozim</div><div>Holati</div><div>Filiallar</div><div>Jadval</div>
          </div>
          {employees.map((emp) => (
            <div key={emp.id} className="grid grid-cols-5 gap-3 border-b border-white/6 px-4 py-4 text-sm last:border-0">
              <div className="flex items-center gap-3">
                <Avatar size={38}>{emp.fullName.slice(0, 2).toUpperCase()}</Avatar>
                <div>
                  <div className="font-medium text-white">{emp.fullName}</div>
                  <div className="text-xs text-white/45">{emp.phone}</div>
                </div>
              </div>
              <div className="text-white/75">{emp.role}</div>
              <div className="flex flex-wrap gap-2">
                <Tag color={emp.status === 'Active' ? 'green' : emp.status === 'Late' ? 'gold' : 'magenta'}>{emp.status === 'Active' ? 'Ishda' : emp.status === 'Late' ? 'Kechikkan' : 'Ishda emas'}</Tag>
              </div>
              <div className="text-white/75">{emp.branch}</div>
              <div className="text-white/75">{emp.schedule}</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
