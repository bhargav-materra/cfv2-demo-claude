import { useState } from 'react';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/shared/StatusBadge';
import Modal from '../../components/shared/Modal';
import { useApp } from '../../context/AppContext';
import { leaveTypes, holidays } from '../../data/dummyData';
import { CalendarDays, Plus, Check, X, Calendar, Gift } from 'lucide-react';

export default function Leave() {
  const { user, leaveRequests, approveLeave, rejectLeave, addLeaveRequest } = useApp();
  const [activeTab, setActiveTab] = useState('balance');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [newLeave, setNewLeave] = useState({
    type: 'Annual Leave',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const myRequests = leaveRequests.filter(lr => lr.employeeId === user.id);
  const teamRequests = leaveRequests.filter(lr => lr.employeeId !== user.id);

  const filteredMyRequests = filterStatus === 'all'
    ? myRequests
    : myRequests.filter(lr => lr.status === filterStatus);

  const filteredTeamRequests = filterStatus === 'all'
    ? teamRequests
    : teamRequests.filter(lr => lr.status === filterStatus);

  const handleApplyLeave = () => {
    const daysDiff = Math.ceil(
      (new Date(newLeave.endDate) - new Date(newLeave.startDate)) / (1000 * 60 * 60 * 24)
    ) + 1;

    addLeaveRequest({
      id: `LR${String(leaveRequests.length + 1).padStart(3, '0')}`,
      employeeId: user.id,
      employeeName: `${user.firstName} ${user.lastName}`,
      type: newLeave.type,
      startDate: newLeave.startDate,
      endDate: newLeave.endDate,
      days: daysDiff,
      reason: newLeave.reason,
      status: 'pending',
      appliedOn: new Date().toISOString().split('T')[0],
    });

    setShowApplyModal(false);
    setNewLeave({ type: 'Annual Leave', startDate: '', endDate: '', reason: '' });
    setActiveTab('my-requests');
  };

  return (
    <>
      <Header title="Leave Management" subtitle="Manage your leave balance, requests, and team leaves" />
      <div className="page-content">
        {/* Leave Balance Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
          {leaveTypes.map(lt => {
            const available = lt.totalAllotted - lt.used - lt.pending;
            const usedPct = (lt.used / lt.totalAllotted) * 100;
            return (
              <div className="card" key={lt.id} style={{ position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: lt.color }} />
                <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, marginTop: 4 }}>{lt.name}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 24, fontWeight: 700, color: lt.color }}>{available}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>Available</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--gray-400)' }}>{lt.used}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>Used</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--warning)' }}>{lt.pending}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>Pending</div>
                  </div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill blue" style={{ width: `${usedPct}%`, background: lt.color }} />
                </div>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>
                  {lt.used} of {lt.totalAllotted} days used
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 0 }}>
          <div className="tabs" style={{ marginBottom: 0, flex: 1 }}>
            {[
              { id: 'balance', label: 'My Requests' },
              { id: 'my-requests', label: 'My Requests' },
              { id: 'team', label: 'Team Requests' },
              { id: 'holidays', label: 'Holidays' },
            ].filter((t, i) => i !== 0).map(tab => (
              <button
                key={tab.id}
                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => setShowApplyModal(true)}>
            <Plus size={16} /> Apply Leave
          </button>
        </div>

        <div style={{ marginTop: 20 }}>
          {(activeTab === 'my-requests' || activeTab === 'balance') && (
            <div className="card">
              <div className="card-header">
                <h3>My Leave Requests</h3>
              </div>
              <div className="filter-bar">
                {['all', 'pending', 'approved', 'rejected'].map(status => (
                  <button
                    key={status}
                    className={`filter-chip ${filterStatus === status ? 'active' : ''}`}
                    onClick={() => setFilterStatus(status)}
                  >
                    {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Days</th>
                      <th>Reason</th>
                      <th>Applied On</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMyRequests.length === 0 ? (
                      <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>No leave requests found</td></tr>
                    ) : (
                      filteredMyRequests.map(lr => (
                        <tr key={lr.id}>
                          <td style={{ fontWeight: 500 }}>{lr.type}</td>
                          <td>{lr.startDate}</td>
                          <td>{lr.endDate}</td>
                          <td>{lr.days}</td>
                          <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lr.reason}</td>
                          <td>{lr.appliedOn}</td>
                          <td><StatusBadge status={lr.status} /></td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="card">
              <div className="card-header">
                <h3>Team Leave Requests</h3>
              </div>
              <div className="filter-bar">
                {['all', 'pending', 'approved', 'rejected'].map(status => (
                  <button
                    key={status}
                    className={`filter-chip ${filterStatus === status ? 'active' : ''}`}
                    onClick={() => setFilterStatus(status)}
                  >
                    {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Type</th>
                      <th>Dates</th>
                      <th>Days</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTeamRequests.map(lr => (
                      <tr key={lr.id}>
                        <td style={{ fontWeight: 500 }}>{lr.employeeName}</td>
                        <td>{lr.type}</td>
                        <td>{lr.startDate} to {lr.endDate}</td>
                        <td>{lr.days}</td>
                        <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lr.reason}</td>
                        <td><StatusBadge status={lr.status} /></td>
                        <td>
                          {lr.status === 'pending' && (
                            <div style={{ display: 'flex', gap: 6 }}>
                              <button className="btn btn-success btn-sm" onClick={() => approveLeave(lr.id)}>
                                <Check size={14} />
                              </button>
                              <button className="btn btn-danger btn-sm" onClick={() => rejectLeave(lr.id, 'Declined by manager')}>
                                <X size={14} />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'holidays' && (
            <div className="card">
              <div className="card-header">
                <h3>Public Holidays 2026</h3>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Day</th>
                      <th>Holiday</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holidays.map(h => (
                      <tr key={h.date}>
                        <td style={{ fontWeight: 500 }}>{h.date}</td>
                        <td>{new Date(h.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' })}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Gift size={14} color="var(--primary-500)" />
                            {h.name}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Apply Leave Modal */}
        <Modal
          isOpen={showApplyModal}
          onClose={() => setShowApplyModal(false)}
          title="Apply for Leave"
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setShowApplyModal(false)}>Cancel</button>
              <button
                className="btn btn-primary"
                onClick={handleApplyLeave}
                disabled={!newLeave.startDate || !newLeave.endDate || !newLeave.reason}
              >
                Submit Request
              </button>
            </>
          }
        >
          <div className="form-group">
            <label>Leave Type</label>
            <select className="form-control" value={newLeave.type} onChange={e => setNewLeave({ ...newLeave, type: e.target.value })}>
              {leaveTypes.map(lt => (
                <option key={lt.id} value={lt.name}>{lt.name}</option>
              ))}
            </select>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Start Date</label>
              <input type="date" className="form-control" value={newLeave.startDate}
                onChange={e => setNewLeave({ ...newLeave, startDate: e.target.value })} />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input type="date" className="form-control" value={newLeave.endDate}
                onChange={e => setNewLeave({ ...newLeave, endDate: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Reason</label>
            <textarea className="form-control" value={newLeave.reason}
              onChange={e => setNewLeave({ ...newLeave, reason: e.target.value })}
              placeholder="Provide a reason for your leave request..."
            />
          </div>
        </Modal>
      </div>
    </>
  );
}
