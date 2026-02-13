import { useState } from 'react';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/shared/StatusBadge';
import { useApp } from '../../context/AppContext';
import { departments } from '../../data/dummyData';
import { Search, Filter, Mail, Phone, Building2 } from 'lucide-react';

export default function Employees() {
  const { allEmployees } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const filteredEmployees = allEmployees.filter(emp => {
    const matchesDept = deptFilter === 'All' || emp.department === deptFilter;
    const matchesSearch =
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <>
      <Header title="Employees" subtitle="View and manage all employees in the organization" />
      <div className="page-content">
        {/* Department Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12, marginBottom: 24 }}>
          {departments.map(dept => (
            <div
              key={dept.id}
              className="card"
              style={{
                padding: 14, cursor: 'pointer', textAlign: 'center',
                border: deptFilter === dept.name ? '2px solid var(--primary-500)' : undefined,
              }}
              onClick={() => setDeptFilter(deptFilter === dept.name ? 'All' : dept.name)}
            >
              <div style={{ fontSize: 11, color: 'var(--gray-500)', marginBottom: 4 }}>{dept.name}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--gray-900)' }}>{dept.headCount}</div>
              <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>employees</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div className="header-search" style={{ width: 300 }}>
              <Search size={16} color="var(--gray-400)" />
              <input
                type="text"
                placeholder="Search by name, email, or role..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>
              Showing {filteredEmployees.length} of {allEmployees.length} employees
            </div>
          </div>

          {/* Employee Cards Grid */}
          <div className="grid-4">
            {filteredEmployees.map(emp => {
              const initials = `${emp.firstName[0]}${emp.lastName[0]}`;
              return (
                <div key={emp.id} className="card" style={{ padding: 20, textAlign: 'center' }}>
                  <div className="avatar lg" style={{ margin: '0 auto 12px', background: 'var(--primary-100)', color: 'var(--primary-700)' }}>
                    {initials}
                  </div>
                  <h4 style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>
                    {emp.firstName} {emp.lastName}
                  </h4>
                  <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 8 }}>
                    {emp.designation}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 12 }}>
                    <StatusBadge status={emp.status} />
                    <span className="badge info">{emp.id}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--gray-500)', textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Building2 size={12} /> {emp.department}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Mail size={12} /> {emp.email}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Phone size={12} /> {emp.phone}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
