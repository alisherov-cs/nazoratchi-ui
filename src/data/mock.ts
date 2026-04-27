import type {
  AnalyticsPoint,
  AppRole,
  AttendanceRecord,
  Branch,
  DashboardStat,
  Employee,
  FineTemplate,
  HolidayItem,
  ProfileMetric,
  RolePermission,
  SalaryItem,
  ScheduleItem,
  TaskItem,
  TerminalDevice,
  TrackingRecord,
} from "../types/domain";

export const dashboardStats: DashboardStat[] = [
  { title: "Barcha xodimlar", value: "128", delta: "+12%", tone: "emerald" },
  { title: "Ishda", value: "94", delta: "+8%", tone: "sky" },
  { title: "Kech kelganlar", value: "14", delta: "+3%", tone: "amber" },
  { title: "Ishda emas", value: "20", delta: "-2%", tone: "rose" },
];

export const attendanceRows: AttendanceRecord[] = [
  {
    id: 1,
    employeeName: "Sadulla Alisherov",
    branch: "Savdo markazi",
    checkIn: "08:58",
    checkOut: "18:03",
    bonus: "0 so'm",
    total: "8h 55m",
    source: "Mobile",
  },
  {
    id: 2,
    employeeName: "Sunnat Axmetov",
    branch: "Avantika medex",
    checkIn: "09:14",
    checkOut: "--:--",
    bonus: "0 so'm",
    total: "--",
    source: "Terminal",
  },
  {
    id: 3,
    employeeName: "Madina Tursunova",
    branch: "Xorazm ishlab chiqarish",
    checkIn: "--:--",
    checkOut: "--:--",
    bonus: "0 so'm",
    total: "--",
    source: "Manual",
  },
];

export const employees: Employee[] = [
  {
    id: 23280,
    fullName: "Sadulla Alisherov",
    role: "Ishchi",
    department: "Savdo",
    branch: "Savdo bo'limi",
    schedule: "(09:00 18:00) Moslashuvchan",
    phone: "+998 90 123 45 67",
    status: "Active",
  },
  {
    id: 23281,
    fullName: "Sunnat Axmetov",
    role: "Ishchi",
    department: "Savdo",
    branch: "Avantika medex",
    schedule: "(09:00 18:00) Moslashuvchan",
    phone: "+998 90 765 43 21",
    status: "Late",
  },
  {
    id: 23282,
    fullName: "Dildora Karimova",
    role: "Administrator",
    department: "Kadrlar",
    branch: "Bosh ofis",
    schedule: "(08:30 17:30) Erkin",
    phone: "+998 97 111 22 33",
    status: "Active",
  },
  {
    id: 23283,
    fullName: "Maqsud Qo'chqorov",
    role: "Operator",
    department: "Ishlab chiqarish",
    branch: "Zavod",
    schedule: "(08:00 17:00) Moslashuvchan",
    phone: "+998 99 333 44 55",
    status: "Absent",
  },
];

export const branches: Branch[] = [
  {
    id: 1,
    name: "Savdo bo'limi",
    address: "Urganch, Mustaqillik ko'chasi 12",
    radius: 100,
    employees: 18,
    status: "Working",
    lat: 41.55,
    lng: 60.63,
  },
  {
    id: 2,
    name: "Avantika medex",
    address: "Urganch, Beruniy ko'chasi 18",
    radius: 120,
    employees: 9,
    status: "Working",
    lat: 41.56,
    lng: 60.64,
  },
  {
    id: 3,
    name: "Bosh ofis",
    address: "Urganch, Al-Xorazmiy ko'chasi 4",
    radius: 75,
    employees: 31,
    status: "Paused",
    lat: 41.54,
    lng: 60.62,
  },
];

export const schedules: ScheduleItem[] = [
  {
    id: 1,
    name: "Standart jadval",
    kind: "Adaptive",
    startDate: "2026-04-22",
    cycle: "7 kun",
    overtime: true,
    start: "09:00",
    end: "18:00",
    breakStart: "13:00",
    breakEnd: "14:00",
  },
  {
    id: 2,
    name: "Erkin jadval",
    kind: "Flexible",
    startDate: "2026-04-22",
    cycle: "4 kun",
    overtime: false,
    start: "10:00",
    end: "19:00",
  },
];

export const tasks: TaskItem[] = [
  {
    id: 1,
    title: "Yangi xodimlar onboarding",
    description: "Hujjatlar, kirish yo'riqnomasi va jadval tayyorlash",
    assignee: "Kadrlar bo'limi",
    status: "In progress",
    priority: "High",
  },
  {
    id: 2,
    title: "Smena nazorati",
    description: "Kechikishlar bo'yicha hisobotni tekshirish",
    assignee: "Admin panel",
    status: "Backlog",
    priority: "Medium",
  },
  {
    id: 3,
    title: "Terminal tekshiruvi",
    description: "Ish vaqtini qayd etish qurilmalarini test qilish",
    assignee: "IT jamoa",
    status: "Done",
    priority: "Low",
  },
  {
    id: 4,
    title: "Oylik bonuslar",
    description: "Davomatga qarab bonuslar hisoblash",
    assignee: "Buxgalteriya",
    status: "In progress",
    priority: "High",
  },
];

export const holidays: HolidayItem[] = [
  {
    id: 1,
    name: "Navro'z",
    date: "2026-03-21",
    scope: "Barcha filiallar",
    status: "Confirmed",
  },
  {
    id: 2,
    name: "Yangi yil",
    date: "2026-12-31",
    scope: "Barcha xodimlar",
    status: "Planned",
  },
];

export const fineTemplates: FineTemplate[] = [
  {
    id: 1,
    name: "Kech kelish",
    type: "Kechikish",
    limit: "00:15",
    amount: 25000,
  },
  {
    id: 2,
    name: "Erta ketish",
    type: "Erta chiqish",
    limit: "00:10",
    amount: 20000,
  },
  {
    id: 3,
    name: "Chiqish yo'q",
    type: "Ishtirok",
    limit: "Kun bo'yi",
    amount: 50000,
  },
];

export const salaryItems: SalaryItem[] = [
  {
    id: 1,
    type: "Monthly",
    amount: 4500000,
    startDate: "2026-04-01",
    fixed: false,
  },
  {
    id: 2,
    type: "Hourly",
    amount: 25000,
    startDate: "2026-04-01",
    fixed: true,
  },
];

export const analyticsSeries: AnalyticsPoint[] = [
  { day: "Mar 22", late: 2, absent: 0, onTime: 0 },
  { day: "Mar 23", late: 2, absent: 0, onTime: 1 },
  { day: "Mar 24", late: 2, absent: 1, onTime: 1 },
  { day: "Mar 25", late: 1, absent: 0, onTime: 2 },
  { day: "Mar 26", late: 1, absent: 0, onTime: 2 },
  { day: "Mar 27", late: 1, absent: 0, onTime: 3 },
  { day: "Mar 28", late: 0, absent: 0, onTime: 3 },
  { day: "Mar 29", late: 0, absent: 0, onTime: 4 },
  { day: "Mar 30", late: 1, absent: 0, onTime: 4 },
  { day: "Mar 31", late: 1, absent: 1, onTime: 4 },
  { day: "Apr 1", late: 1, absent: 0, onTime: 5 },
  { day: "Apr 2", late: 0, absent: 0, onTime: 5 },
  { day: "Apr 3", late: 0, absent: 0, onTime: 5 },
  { day: "Apr 4", late: 0, absent: 0, onTime: 5 },
  { day: "Apr 5", late: 0, absent: 0, onTime: 6 },
  { day: "Apr 6", late: 0, absent: 0, onTime: 6 },
  { day: "Apr 7", late: 1, absent: 0, onTime: 6 },
  { day: "Apr 8", late: 1, absent: 0, onTime: 6 },
  { day: "Apr 9", late: 0, absent: 0, onTime: 7 },
  { day: "Apr 10", late: 0, absent: 1, onTime: 6 },
];

export const terminals: TerminalDevice[] = [
  {
    id: 1,
    name: "Terminal A",
    branch: "Savdo bo'limi",
    status: "Online",
    updatedAt: "2 min oldin",
  },
  {
    id: 2,
    name: "Terminal B",
    branch: "Avantika medex",
    status: "Offline",
    updatedAt: "11 min oldin",
  },
  {
    id: 3,
    name: "Terminal C",
    branch: "Bosh ofis",
    status: "Syncing",
    updatedAt: "Hozir sinxronlanmoqda",
  },
];

export const trackingRecords: TrackingRecord[] = [
  {
    id: 1,
    time: "16:00",
    activity: "Kirish",
    status: "Kechikish",
    source: "Mobile",
    confirmedBy: "Admin",
    note: "420 daqiqa kechikkan",
  },
  {
    id: 2,
    time: "18:00",
    activity: "Chiqish",
    status: "Chiqish",
    source: "Terminal",
    confirmedBy: "Supervisor",
    note: "Reja bo'yicha",
  },
  {
    id: 3,
    time: "13:00",
    activity: "Tanaffus",
    status: "Yo‘q",
    source: "Manual",
    confirmedBy: "Admin",
  },
];

export const roles: AppRole[] = [
  {
    id: 1,
    name: "ADMINISTRATOR",
    description: "To" + "liq kirish va nazorat",
    users: 4,
    permissions: 18,
  },
  {
    id: 2,
    name: "EMPLOYEE",
    description: "O'z jadvali va topshiriqlari",
    users: 72,
    permissions: 7,
  },
  {
    id: 3,
    name: "MANAGER",
    description: "Bo" + "lim va filial boshqaruvi",
    users: 12,
    permissions: 13,
  },
];

export const permissions: RolePermission[] = [
  { name: "Xodimlar", read: true, write: true, remove: false },
  { name: "Jadvallar", read: true, write: true, remove: false },
  { name: "Filiallar", read: true, write: true, remove: false },
  { name: "Bayramlar", read: true, write: true, remove: false },
  { name: "Jarimalar", read: true, write: true, remove: true },
  { name: "Ish haqi", read: true, write: true, remove: false },
  { name: "Hisobotlar", read: true, write: false, remove: false },
  { name: "Sozlamalar", read: true, write: false, remove: true },
  { name: "Analitika", read: true, write: false, remove: false },
];

export const profileMetrics: ProfileMetric[] = [
  { label: "Telefon raqami", value: "+998 99 890 60 074", icon: "phone" },
  { label: "To" + "lov muddati", value: "4/26/2026", icon: "calendar" },
  { label: "Holat", value: "Faol", icon: "shield" },
];
