import { Search, Bell, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Header({ title, subtitle }) {
  const { notifications } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="header">
      <div className="header-left">
        <div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      <div className="header-right">
        <div className="header-search">
          <Search size={16} color="var(--gray-400)" />
          <input type="text" placeholder="Search employees, documents..." />
        </div>
        <button className="header-icon-btn">
          <Bell size={20} />
          {unreadCount > 0 && <span className="badge" />}
        </button>
        <button className="header-icon-btn">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
