import { useState, useMemo } from 'react';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/shared/StatusBadge';
import { attendanceRecords, attendanceSummary } from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import { Clock, CheckCircle2, XCircle, AlertTriangle, Laptop, Timer } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const summaryCards = [
  { label: 'Present', value: attendanceSummary.present, icon: CheckCircle2, color: 'green' },
  { label: 'Absent', value: attendanceSummary.absent, icon: XCircle, color: 'red' },
  { label: 'Late', value: attendanceSummary.late, icon: AlertTriangle, color: 'yellow' },
  { label: 'Half Day', value: attendanceSummary.halfDay, icon: Timer, color: 'purple' },
  { label: 'WFH', value: attendanceSummary.wfh, icon: Laptop, color: 'blue' },
  { label: 'Avg Hours', value: attendanceSummary.averageHours, icon: Clock, color: 'blue' },
];

export default function Attendance() {
  const { user } = useApp();
  const [selectedMonth, setSelectedMonth] = useState('2026-02');
  const [filterStatus, setFilterStatus] = useState('all');

  const monthRecords = useMemo(() => {
    return attendanceRecords.filter(r =>
      r.employeeId === user.id && r.date.startsWith(selectedMonth)
    );
  }, [selectedMonth, user.id]);

  const filteredRecords = useMemo(() => {
    if (filterStatus === 'all') return monthRecords;
    return monthRecords.filter(r => r.status === filterStatus);
  }, [monthRecords, filterStatus]);

  const weeklyData = useMemo(() => {
    const weeks = [];
    for (let i = 0; i < monthRecords.length; i += 5) {
      const chunk = monthRecords.slice(i, i + 5);
      const avgHours = chunk.reduce((s, r) => s + r.hoursWorked, 0) / chunk.length;
      weeks.push({
        week: `Week ${Math.floor(i / 5) + 1}`,
        hours: parseFloat(avgHours.toFixed(1)),
        target: 9,
      });
    }
    return weeks;
  }, [monthRecords]);

  const [checkedIn, setCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);

  const handleCheckIn = () => {
    const now = new Date();
    setCheckedIn(true);
    setCheckInTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  };

  const handleCheckOut = () => {
    setCheckedIn(false);
    setCheckInTime(null);
  };

  return (
    <>
      <Header title="Attendance" subtitle="Track your daily attendance and work hours" />
      <div className="page-content">
        {/* Check In/Out Card */}
        <div className="card" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </h3>
            {checkedIn ? (
              <p style={{ fontSize: 13, color: 'var(--success)' }}>
                Checked in at {checkInTime}
              </p>
            ) : (
              <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>You haven't checked in yet today.</p>
            )}
          </div>
          {!checkedIn ? (
            <button className="btn btn-success" onClick={handleCheckIn}>
              <CheckCircle2 size={16} /> Check In
            </button>
          ) : (
            <button className="btn btn-danger" onClick={handleCheckOut}>
              <XCircle size={16} /> Check Out
            </button>
          )}
        </div>

        {/* Summary Cards */}
        <div className="kpi-grid" style={{ marginBottom: 24 }}>
          {summaryCards.map(card => {
            const Icon = card.icon;
            return (
              <div className="kpi-card" key={card.label}>
                <div className={`kpi-icon ${card.color}`}>
                  <Icon size={22} />
                </div>
                <div className="kpi-info">
                  <h4>{card.label}</h4>
                  <div className="kpi-value">{card.value}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts & Table Row */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div className="card-header">
              <h3>Weekly Avg Hours</h3>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-200)" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 12]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="hours" fill="#3b82f6" name="Avg Hours" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#e5e7eb" name="Target" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Monthly Summary</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ textAlign: 'center', padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--border-radius)' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--primary-600)' }}>{attendanceSummary.totalWorkingDays}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>Working Days</div>
              </div>
              <div style={{ textAlign: 'center', padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--border-radius)' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--success)' }}>{attendanceSummary.present}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>Days Present</div>
              </div>
              <div style={{ textAlign: 'center', padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--border-radius)' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--warning)' }}>{attendanceSummary.late}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>Late Arrivals</div>
              </div>
              <div style={{ textAlign: 'center', padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--border-radius)' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--primary-600)' }}>{attendanceSummary.averageHours}h</div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>Avg Hours/Day</div>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Log Table */}
        <div className="card">
          <div className="card-header">
            <h3>Attendance Log</h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="month"
                className="form-control"
                value={selectedMonth}
                onChange={e => setSelectedMonth(e.target.value)}
                style={{ width: 170 }}
              />
            </div>
          </div>

          <div className="filter-bar">
            {['all', 'present', 'late', 'half-day', 'wfh'].map(status => (
              <button
                key={status}
                className={`filter-chip ${filterStatus === status ? 'active' : ''}`}
                onClick={() => setFilterStatus(status)}
              >
                {status === 'all' ? 'All' : status.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </button>
            ))}
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                  <th>Hours</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>No records found</td></tr>
                ) : (
                  filteredRecords.map(record => (
                    <tr key={record.id}>
                      <td style={{ fontWeight: 500 }}>
                        {new Date(record.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </td>
                      <td>{record.checkIn}</td>
                      <td>{record.checkOut}</td>
                      <td>{record.hoursWorked}h</td>
                      <td><StatusBadge status={record.status} /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
