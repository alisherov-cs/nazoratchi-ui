import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthGuard } from '../components/auth/AuthGuard';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { EmployeesPage } from '../pages/EmployeesPage';
import { BranchesPage } from '../pages/BranchesPage';
import { SchedulesPage } from '../pages/SchedulesPage';
import { TasksPage } from '../pages/TasksPage';
import { HolidaysPage } from '../pages/HolidaysPage';
import { FinesPage } from '../pages/FinesPage';
import { SalaryPage } from '../pages/SalaryPage';
import { AnalyticsPage } from '../pages/AnalyticsPage';
import { ReportsPage } from '../pages/ReportsPage';
import { TerminalsPage } from '../pages/TerminalsPage';
import { AttendancePage } from '../pages/AttendancePage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AuthGuard />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="employees/:id/attendance" element={<AttendancePage />} />
          <Route path="branches" element={<BranchesPage />} />
          <Route path="schedules" element={<SchedulesPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="holidays" element={<HolidaysPage />} />
          <Route path="fines" element={<FinesPage />} />
          <Route path="salary" element={<SalaryPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="terminals" element={<TerminalsPage />} />
          <Route path="workflows" element={<Navigate to="/tasks" replace />} />
          <Route path="routes" element={<Navigate to="/branches" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
