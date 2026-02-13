import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  CalendarDays,
  FileText,
  User,
  GraduationCap,
  TrendingUp,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const navItems = [
  { section: 'Main' },
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/profile', label: 'My Profile', icon: User },
  { section: 'Management' },
  { path: '/attendance', label: 'Attendance', icon: Clock },
  { path: '/leave', label: 'Leave', icon: CalendarDays },
  { path: '/documents', label: 'Documents', icon: FileText },
  { section: 'Growth' },
  { path: '/learning', label: 'Learning & Dev', icon: GraduationCap },
  { path: '/progression', label: 'Progression', icon: TrendingUp },
  { section: 'Admin' },
  { path: '/employees', label: 'Employees', icon: Users },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { user, sidebarCollapsed, toggleSidebar } = useApp();

  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  return (
    <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">HR</div>
        <div className="logo-text">
          HRM<span>Portal</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item, idx) => {
          if (item.section) {
            return (
              <div key={idx} className="nav-section-title">
                {item.section}
              </div>
            );
          }
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon className="nav-icon" size={20} />
              <span className="nav-label">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="avatar">{initials}</div>
        <div className="sidebar-footer-text">
          <div className="name">{user.firstName} {user.lastName}</div>
          <div className="role">{user.designation}</div>
        </div>
      </div>

      <button
        onClick={toggleSidebar}
        style={{
          position: 'absolute',
          top: '50%',
          right: '-14px',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: 'white',
          border: '1px solid var(--gray-300)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-sm)',
          zIndex: 10,
        }}
      >
        {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
}
