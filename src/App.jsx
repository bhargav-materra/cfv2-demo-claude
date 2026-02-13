import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/dashboard/Dashboard';
import Profile from './pages/profile/Profile';
import Attendance from './pages/attendance/Attendance';
import Leave from './pages/leave/Leave';
import Documents from './pages/documents/Documents';
import Learning from './pages/learning/Learning';
import Progression from './pages/progression/Progression';
import Employees from './pages/employees/Employees';
import Settings from './pages/settings/Settings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/leave" element={<Leave />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/progression" element={<Progression />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
