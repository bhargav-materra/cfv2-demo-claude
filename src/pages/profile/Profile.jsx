import { useState } from 'react';
import Header from '../../components/layout/Header';
import { useApp } from '../../context/AppContext';
import {
  Mail, Phone, MapPin, Calendar, Building2, Shield, CreditCard,
  AlertCircle, Edit3, Save, X
} from 'lucide-react';

export default function Profile() {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState('personal');
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'employment', label: 'Employment' },
    { id: 'bank', label: 'Bank & Tax' },
    { id: 'emergency', label: 'Emergency Contact' },
    { id: 'skills', label: 'Skills' },
  ];

  const handleSave = () => {
    setEditing(false);
  };

  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  return (
    <>
      <Header title="My Profile" subtitle="Manage your personal information and preferences" />
      <div className="page-content">
        {/* Profile Header Card */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div className="avatar xl" style={{ background: 'var(--primary-100)', color: 'var(--primary-700)' }}>
              {initials}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
                {user.firstName} {user.lastName}
              </h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 8 }}>
                {user.designation} &middot; {user.department}
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--gray-500)' }}>
                  <Mail size={14} /> {user.email}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--gray-500)' }}>
                  <Phone size={14} /> {user.phone}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--gray-500)' }}>
                  <MapPin size={14} /> {user.address}
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge active">Active</span>
              <span className="badge info">{user.id}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="card">
          <div className="card-header">
            <h3 style={{ textTransform: 'capitalize' }}>{activeTab.replace(/([A-Z])/g, ' $1')}</h3>
            {!editing ? (
              <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>
                <Edit3 size={14} /> Edit
              </button>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-primary btn-sm" onClick={handleSave}>
                  <Save size={14} /> Save
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setEditing(false)}>
                  <X size={14} /> Cancel
                </button>
              </div>
            )}
          </div>

          {activeTab === 'personal' && (
            <div className="grid-2">
              <div className="form-group">
                <label>First Name</label>
                <input
                  className="form-control"
                  value={formData.firstName}
                  disabled={!editing}
                  onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  className="form-control"
                  value={formData.lastName}
                  disabled={!editing}
                  onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input className="form-control" value={formData.email} disabled />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  className="form-control"
                  value={formData.phone}
                  disabled={!editing}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input className="form-control" type="date" value={formData.dateOfBirth} disabled={!editing}
                  onChange={e => setFormData({ ...formData, dateOfBirth: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select className="form-control" value={formData.gender} disabled={!editing}
                  onChange={e => setFormData({ ...formData, gender: e.target.value })}>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Address</label>
                <input
                  className="form-control"
                  value={formData.address}
                  disabled={!editing}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
            </div>
          )}

          {activeTab === 'employment' && (
            <div className="grid-2">
              <div className="form-group">
                <label>Employee ID</label>
                <input className="form-control" value={user.id} disabled />
              </div>
              <div className="form-group">
                <label>Department</label>
                <input className="form-control" value={user.department} disabled />
              </div>
              <div className="form-group">
                <label>Designation</label>
                <input className="form-control" value={user.designation} disabled />
              </div>
              <div className="form-group">
                <label>Date of Joining</label>
                <input className="form-control" value={user.dateOfJoining} disabled />
              </div>
              <div className="form-group">
                <label>Role</label>
                <input className="form-control" value={user.role} disabled style={{ textTransform: 'capitalize' }} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <input className="form-control" value={user.status} disabled style={{ textTransform: 'capitalize' }} />
              </div>
            </div>
          )}

          {activeTab === 'bank' && (
            <div className="grid-2">
              <div className="form-group">
                <label>Bank Name</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CreditCard size={16} color="var(--gray-400)" />
                  <input className="form-control" value={user.bankDetails.bankName} disabled />
                </div>
              </div>
              <div className="form-group">
                <label>Account Number</label>
                <input className="form-control" value={user.bankDetails.accountNumber} disabled />
              </div>
              <div className="form-group">
                <label>Routing Number</label>
                <input className="form-control" value={user.bankDetails.routingNumber} disabled />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 12, background: 'var(--warning-light)', borderRadius: 'var(--border-radius)', fontSize: 13 }}>
                  <AlertCircle size={16} color="var(--warning)" />
                  <span>Bank details are managed by the finance department. Contact HR to request changes.</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'emergency' && (
            <div className="grid-2">
              <div className="form-group">
                <label>Contact Name</label>
                <input
                  className="form-control"
                  value={formData.emergencyContact.name}
                  disabled={!editing}
                  onChange={e => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, name: e.target.value } })}
                />
              </div>
              <div className="form-group">
                <label>Relationship</label>
                <input
                  className="form-control"
                  value={formData.emergencyContact.relation}
                  disabled={!editing}
                  onChange={e => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, relation: e.target.value } })}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  className="form-control"
                  value={formData.emergencyContact.phone}
                  disabled={!editing}
                  onChange={e => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, phone: e.target.value } })}
                />
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {user.skills.map(skill => (
                  <span
                    key={skill}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 20,
                      background: 'var(--primary-50)',
                      color: 'var(--primary-700)',
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
              {editing && (
                <div style={{ marginTop: 16 }}>
                  <input className="form-control" placeholder="Add a new skill and press Enter..." />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
