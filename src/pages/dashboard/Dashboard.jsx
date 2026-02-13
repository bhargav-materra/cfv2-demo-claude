import Header from '../../components/layout/Header';
import {
  Users, UserPlus, CalendarDays, Clock, Briefcase, Cake, GraduationCap, Star,
  FileText, TrendingUp, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import {
  dashboardKPIs, monthlyAttendanceTrend, departmentHeadcount,
  recentActivities, announcements
} from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area
} from 'recharts';

const kpiCards = [
  { key: 'totalEmployees', label: 'Total Employees', icon: Users, color: 'blue', change: '+2', positive: true },
  { key: 'newHiresThisMonth', label: 'New Hires (Month)', icon: UserPlus, color: 'green', change: '+1', positive: true },
  { key: 'pendingLeaveRequests', label: 'Pending Leaves', icon: CalendarDays, color: 'yellow', change: null },
  { key: 'attendanceRate', label: 'Attendance Rate', icon: Clock, color: 'green', suffix: '%', change: '+1.2%', positive: true },
  { key: 'openPositions', label: 'Open Positions', icon: Briefcase, color: 'purple', change: '-1', positive: false },
  { key: 'upcomingBirthdays', label: 'Upcoming Birthdays', icon: Cake, color: 'red', change: null },
  { key: 'trainingCompletion', label: 'Training Completion', icon: GraduationCap, color: 'blue', suffix: '%', change: '+5%', positive: true },
  { key: 'avgSatisfactionScore', label: 'Satisfaction Score', icon: Star, color: 'yellow', suffix: '/5', change: '+0.3', positive: true },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#ec4899'];

const activityIcons = {
  leave: CalendarDays,
  attendance: Clock,
  document: FileText,
  learning: GraduationCap,
  progression: TrendingUp,
  onboarding: UserPlus,
};

export default function Dashboard() {
  const { leaveRequests } = useApp();
  const pendingLeaves = leaveRequests.filter(lr => lr.status === 'pending').length;

  const kpiData = { ...dashboardKPIs, pendingLeaveRequests: pendingLeaves };

  return (
    <>
      <Header title="Dashboard" subtitle="Welcome back, Sarah! Here's what's happening today." />
      <div className="page-content">
        {/* KPI Grid */}
        <div className="kpi-grid">
          {kpiCards.map(kpi => {
            const Icon = kpi.icon;
            const value = kpiData[kpi.key];
            return (
              <div className="kpi-card" key={kpi.key}>
                <div className={`kpi-icon ${kpi.color}`}>
                  <Icon size={24} />
                </div>
                <div className="kpi-info">
                  <h4>{kpi.label}</h4>
                  <div className="kpi-value">
                    {value}{kpi.suffix || ''}
                  </div>
                  {kpi.change && (
                    <div className={`kpi-change ${kpi.positive ? 'positive' : 'negative'}`}>
                      {kpi.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                      {' '}{kpi.change} from last month
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div className="card-header">
              <h3>Attendance Trend</h3>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyAttendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-200)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="present" stackId="1" stroke="#3b82f6" fill="#dbeafe" />
                <Area type="monotone" dataKey="late" stackId="1" stroke="#f59e0b" fill="#fef3c7" />
                <Area type="monotone" dataKey="absent" stackId="1" stroke="#ef4444" fill="#fee2e2" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Department Headcount</h3>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={departmentHeadcount}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="count"
                  nameKey="name"
                >
                  {departmentHeadcount.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid-2">
          {/* Recent Activity */}
          <div className="card">
            <div className="card-header">
              <h3>Recent Activity</h3>
              <button className="btn btn-secondary btn-sm">View All</button>
            </div>
            <div>
              {recentActivities.map(activity => {
                const Icon = activityIcons[activity.type] || FileText;
                return (
                  <div
                    key={activity.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      padding: '10px 0',
                      borderBottom: '1px solid var(--gray-100)',
                    }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        background: 'var(--gray-100)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} color="var(--gray-500)" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, color: 'var(--gray-700)' }}>{activity.message}</p>
                      <p style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Announcements */}
          <div className="card">
            <div className="card-header">
              <h3>Announcements</h3>
              <button className="btn btn-primary btn-sm">+ New</button>
            </div>
            <div>
              {announcements.map(a => (
                <div
                  key={a.id}
                  style={{
                    padding: '14px 0',
                    borderBottom: '1px solid var(--gray-100)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span
                      className={`badge ${a.priority === 'high' ? 'danger' : a.priority === 'medium' ? 'pending' : 'info'}`}
                    >
                      {a.priority}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>{a.date}</span>
                  </div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{a.title}</h4>
                  <p style={{ fontSize: 12, color: 'var(--gray-500)' }}>{a.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
