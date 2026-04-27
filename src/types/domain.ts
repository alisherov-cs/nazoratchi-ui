export type NavItem = {
  key: string;
  label: string;
  icon: string;
  path: string;
};

export type DashboardStat = {
  title: string;
  value: string;
  delta?: string;
  tone: 'emerald' | 'sky' | 'violet' | 'amber' | 'rose';
};

export type Employee = {
  id: number;
  fullName: string;
  role: string;
  department: string;
  branch: string;
  schedule: string;
  phone: string;
  status: 'Active' | 'Late' | 'Absent';
  avatar?: string;
};

export type Branch = {
  id: number;
  name: string;
  address: string;
  radius: number;
  employees: number;
  status: 'Working' | 'Paused';
  lat: number;
  lng: number;
};

export type AttendanceRecord = {
  id: number;
  employeeName: string;
  branch: string;
  checkIn: string;
  checkOut: string;
  bonus: string;
  total: string;
  source: 'Mobile' | 'Terminal' | 'Manual';
};

export type ScheduleItem = {
  id: number;
  name: string;
  kind: 'Flexible' | 'Adaptive';
  startDate: string;
  cycle: string;
  overtime: boolean;
  start: string;
  end: string;
  breakStart?: string;
  breakEnd?: string;
};

export type TaskItem = {
  id: number;
  title: string;
  description: string;
  assignee: string;
  status: 'Backlog' | 'In progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
};

export type HolidayItem = {
  id: number;
  name: string;
  date: string;
  scope: string;
  status: 'Planned' | 'Confirmed';
};

export type FineTemplate = {
  id: number;
  name: string;
  type: string;
  limit: string;
  amount: number;
};

export type SalaryItem = {
  id: number;
  type: 'Monthly' | 'Hourly' | 'Project';
  amount: number;
  startDate: string;
  fixed: boolean;
};

export type AnalyticsPoint = {
  day: string;
  late: number;
  absent: number;
  onTime: number;
};

export type TerminalDevice = {
  id: number;
  name: string;
  branch: string;
  status: 'Online' | 'Offline' | 'Syncing';
  updatedAt: string;
};

export type TrackingRecord = {
  id: number;
  time: string;
  activity: string;
  status: 'Kirish' | 'Chiqish' | 'Kechikish' | 'Yo‘q';
  source: 'Mobile' | 'Terminal' | 'Manual';
  confirmedBy: string;
  note?: string;
};

export type RolePermission = {
  name: string;
  read: boolean;
  write: boolean;
  remove: boolean;
};

export type AppRole = {
  id: number;
  name: string;
  description: string;
  users: number;
  permissions: number;
};

export type ProfileMetric = {
  label: string;
  value: string;
  icon: 'phone' | 'calendar' | 'shield';
};
