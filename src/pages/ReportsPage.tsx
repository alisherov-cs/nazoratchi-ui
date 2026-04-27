import { Button, Checkbox, DatePicker, Select } from "antd";
import { Download, Filter } from "lucide-react";
import { PageHeader } from "../components/common/PageHeader";
import { SectionCard } from "../components/common/SectionCard";

const branchOptions = [
  { value: "all", label: "Barcha filiallar" },
  { value: "sales", label: "Savdo bo'limi" },
  { value: "medex", label: "Avantika medex" },
];

const employeeOptions = [
  { value: "all", label: "Barcha xodimlar" },
  { value: "sadulla", label: "Sadulla Alisherov" },
  { value: "sunnat", label: "Sunnat Axmetov" },
];

const fields = [
  "Kechikishlar",
  "Erta ketishlar",
  "Qo'shimcha soatlar",
  "Umumiy soatlar",
];

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Hisobotlar"
        description="Oylik ish haqi va davr hisobotlari uchun tayyor export paneli."
        actions={
          <>
            <Button icon={<Filter size={16} />}>Filtr</Button>
            <Button type="primary" icon={<Download size={16} />}>
              Hisobotni yuklash
            </Button>
          </>
        }
      />

      <SectionCard title="Oylik foydalanuvchilar ish haqi">
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <div className="mb-2 text-sm text-white/65">Boshlanish sanasi</div>
            <DatePicker className="w-full" />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Tugash sanasi</div>
            <DatePicker className="w-full" />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Filiallar</div>
            <Select
              className="w-full"
              options={branchOptions}
              defaultValue="all"
            />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Xodimlar</div>
            <Select
              className="w-full"
              options={employeeOptions}
              defaultValue="all"
            />
          </div>
        </div>
        <div className="mt-4 flex justify-start">
          <Button type="primary" icon={<Download size={16} />}>
            Hisobotni yuklash
          </Button>
        </div>
      </SectionCard>

      <SectionCard title="Davr hisoboti">
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <div className="mb-2 text-sm text-white/65">Boshlanish sanasi</div>
            <DatePicker className="w-full" />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Tugash sanasi</div>
            <DatePicker className="w-full" />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Filiallar</div>
            <Select
              className="w-full"
              options={branchOptions}
              defaultValue="all"
            />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Bo'limlar</div>
            <Select
              className="w-full"
              options={[{ value: "all", label: "Bo'limlarni tanlang" }]}
              defaultValue="all"
            />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Jadvallar</div>
            <Select
              className="w-full"
              options={[{ value: "all", label: "Jadvallarni tanlang" }]}
              defaultValue="all"
            />
          </div>
          <div>
            <div className="mb-2 text-sm text-white/65">Xodimlar</div>
            <Select
              className="w-full"
              options={employeeOptions}
              defaultValue="all"
            />
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-3 text-sm font-medium text-white/80">
            Kiritiladigan maydonlar
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {fields.map((field) => (
              <label
                key={field}
                className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
              >
                <Checkbox />
                {field}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-start">
          <Button type="primary" icon={<Download size={16} />}>
            Hisobotni yuklash
          </Button>
        </div>
      </SectionCard>
    </div>
  );
}
