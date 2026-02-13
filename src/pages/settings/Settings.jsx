import { useState } from 'react';
import Header from '../../components/layout/Header';
import { useApp } from '../../context/AppContext';
import { Building2, Globe, Bell, Shield, Palette, Users } from 'lucide-react';

export default function Settings() {
  const { user } = useApp();
  const [activeSection, setActiveSection] = useState('company');

  const sections = [
    { id: 'company', label: 'Company Profile', icon: Building2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'roles', label: 'Roles & Permissions', icon: Users },
    { id: 'integrations', label: 'Integrations', icon: Globe },
  ];

  return (
    <>
      <Header title="Settings" subtitle="Configure your HRM portal preferences" />
      <div className="page-content">
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 24 }}>
          {/* Settings Nav */}
          <div className="card" style={{ padding: '12px 8px', alignSelf: 'start' }}>
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
                  style={{
                    color: activeSection === section.id ? 'var(--primary-600)' : 'var(--gray-600)',
                    background: activeSection === section.id ? 'var(--primary-50)' : 'transparent',
                  }}
                  onClick={() => setActiveSection(section.id)}
                >
                  <Icon size={18} />
                  <span style={{ fontSize: 13 }}>{section.label}</span>
                </div>
              );
            })}
          </div>

          {/* Settings Content */}
          <div className="card">
            {activeSection === 'company' && (
              <>
                <div className="card-header"><h3>Company Profile</h3></div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Company Name</label>
                    <input className="form-control" defaultValue="Acme Corporation" />
                  </div>
                  <div className="form-group">
                    <label>Industry</label>
                    <input className="form-control" defaultValue="Technology" />
                  </div>
                  <div className="form-group">
                    <label>Company Size</label>
                    <select className="form-control" defaultValue="50-200">
                      <option>1-10</option>
                      <option>11-50</option>
                      <option>50-200</option>
                      <option>200-500</option>
                      <option>500+</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input className="form-control" defaultValue="United States" />
                  </div>
                  <div className="form-group">
                    <label>Timezone</label>
                    <select className="form-control" defaultValue="PST">
                      <option>PST (UTC-8)</option>
                      <option>MST (UTC-7)</option>
                      <option>CST (UTC-6)</option>
                      <option>EST (UTC-5)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Date Format</label>
                    <select className="form-control" defaultValue="MM/DD/YYYY">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: 16 }}>
                  <button className="btn btn-primary">Save Changes</button>
                </div>
              </>
            )}

            {activeSection === 'notifications' && (
              <>
                <div className="card-header"><h3>Notification Preferences</h3></div>
                {[
                  { label: 'Leave request approvals', desc: 'Get notified when leave requests need your attention' },
                  { label: 'Attendance alerts', desc: 'Get alerts for late check-ins and absences' },
                  { label: 'Document uploads', desc: 'Notify when new documents are shared with you' },
                  { label: 'Performance review reminders', desc: 'Reminders for upcoming review cycles' },
                  { label: 'Course enrollment', desc: 'Notify about new available courses' },
                  { label: 'Birthday reminders', desc: 'Get reminders for team member birthdays' },
                ].map((pref, idx) => (
                  <div key={idx} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '14px 0', borderBottom: '1px solid var(--gray-100)',
                  }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{pref.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{pref.desc}</div>
                    </div>
                    <label style={{ position: 'relative', width: 44, height: 24, cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked={idx < 4} style={{ opacity: 0, width: 0, height: 0 }} />
                      <span style={{
                        position: 'absolute', inset: 0, borderRadius: 12,
                        background: idx < 4 ? 'var(--primary-500)' : 'var(--gray-300)',
                        transition: 'var(--transition-fast)',
                      }}>
                        <span style={{
                          position: 'absolute', top: 2, left: idx < 4 ? 22 : 2,
                          width: 20, height: 20, borderRadius: '50%', background: 'white',
                          transition: 'var(--transition-fast)', boxShadow: 'var(--shadow-sm)',
                        }} />
                      </span>
                    </label>
                  </div>
                ))}
              </>
            )}

            {activeSection === 'security' && (
              <>
                <div className="card-header"><h3>Security Settings</h3></div>
                <div style={{ display: 'grid', gap: 20 }}>
                  <div style={{ padding: 16, border: '1px solid var(--gray-200)', borderRadius: 'var(--border-radius)' }}>
                    <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Change Password</h4>
                    <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 12 }}>Update your password regularly for security</p>
                    <button className="btn btn-secondary btn-sm">Change Password</button>
                  </div>
                  <div style={{ padding: 16, border: '1px solid var(--gray-200)', borderRadius: 'var(--border-radius)' }}>
                    <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Two-Factor Authentication</h4>
                    <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 12 }}>Add an extra layer of security to your account</p>
                    <button className="btn btn-primary btn-sm">Enable 2FA</button>
                  </div>
                  <div style={{ padding: 16, border: '1px solid var(--gray-200)', borderRadius: 'var(--border-radius)' }}>
                    <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Active Sessions</h4>
                    <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 12 }}>You are logged in on 2 devices</p>
                    <button className="btn btn-secondary btn-sm">Manage Sessions</button>
                  </div>
                </div>
              </>
            )}

            {activeSection === 'appearance' && (
              <>
                <div className="card-header"><h3>Appearance</h3></div>
                <div className="form-group">
                  <label>Theme</label>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {['Light', 'Dark', 'System'].map(theme => (
                      <div key={theme} style={{
                        padding: '12px 24px', border: `2px solid ${theme === 'Light' ? 'var(--primary-500)' : 'var(--gray-200)'}`,
                        borderRadius: 'var(--border-radius)', cursor: 'pointer', fontSize: 13, fontWeight: 500,
                        background: theme === 'Light' ? 'var(--primary-50)' : 'white',
                      }}>
                        {theme}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Primary Color</label>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {['#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#f59e0b'].map(color => (
                      <div key={color} style={{
                        width: 36, height: 36, borderRadius: '50%', background: color, cursor: 'pointer',
                        border: color === '#3b82f6' ? '3px solid var(--gray-900)' : '3px solid transparent',
                      }} />
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Sidebar Position</label>
                  <select className="form-control" defaultValue="left" style={{ width: 200 }}>
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                  </select>
                </div>
              </>
            )}

            {activeSection === 'roles' && (
              <>
                <div className="card-header">
                  <h3>Roles & Permissions</h3>
                  <button className="btn btn-primary btn-sm">+ Add Role</button>
                </div>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Role</th>
                        <th>Description</th>
                        <th>Members</th>
                        <th>Permissions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: 'Super Admin', desc: 'Full system access', members: 1, perms: 'All' },
                        { name: 'HR Manager', desc: 'Manage employees, leaves, and policies', members: 1, perms: 'Read, Write, Approve' },
                        { name: 'Manager', desc: 'Manage team leaves and reviews', members: 2, perms: 'Read, Approve (Team)' },
                        { name: 'Employee', desc: 'View own data and apply leaves', members: 4, perms: 'Read (Own), Apply' },
                      ].map(role => (
                        <tr key={role.name}>
                          <td style={{ fontWeight: 500 }}>{role.name}</td>
                          <td>{role.desc}</td>
                          <td>{role.members}</td>
                          <td><span style={{ fontSize: 12, color: 'var(--gray-500)' }}>{role.perms}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {activeSection === 'integrations' && (
              <>
                <div className="card-header"><h3>Integrations</h3></div>
                <div style={{ display: 'grid', gap: 16 }}>
                  {[
                    { name: 'Slack', desc: 'Send notifications to Slack channels', connected: true },
                    { name: 'Google Workspace', desc: 'Sync calendars and emails', connected: true },
                    { name: 'Jira', desc: 'Link project management tasks', connected: false },
                    { name: 'Zoom', desc: 'Schedule and join meetings', connected: false },
                  ].map(integration => (
                    <div key={integration.name} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: 16, border: '1px solid var(--gray-200)', borderRadius: 'var(--border-radius)',
                    }}>
                      <div>
                        <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{integration.name}</h4>
                        <p style={{ fontSize: 12, color: 'var(--gray-500)' }}>{integration.desc}</p>
                      </div>
                      {integration.connected ? (
                        <span className="badge active">Connected</span>
                      ) : (
                        <button className="btn btn-secondary btn-sm">Connect</button>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
