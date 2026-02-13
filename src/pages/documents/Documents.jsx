import { useState } from 'react';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/shared/StatusBadge';
import Modal from '../../components/shared/Modal';
import { useApp } from '../../context/AppContext';
import { documentCategories } from '../../data/dummyData';
import {
  FileText, Upload, Download, Eye, Trash2, Search, Grid, List,
  File, FileSpreadsheet, Image as ImageIcon, FolderOpen
} from 'lucide-react';

const fileIcons = {
  pdf: { icon: FileText, color: '#ef4444' },
  xlsx: { icon: FileSpreadsheet, color: '#10b981' },
  png: { icon: ImageIcon, color: '#3b82f6' },
  jpg: { icon: ImageIcon, color: '#3b82f6' },
  default: { icon: File, color: '#6b7280' },
};

export default function Documents() {
  const { user, docs, addDocument } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [newDoc, setNewDoc] = useState({ name: '', category: 'Contracts' });

  const personalDocs = docs.filter(d => d.employeeId === user.id);
  const companyDocs = docs.filter(d => d.employeeId === null);
  const activeDocs = activeTab === 'personal' ? personalDocs : companyDocs;

  const filteredDocs = activeDocs.filter(d => {
    const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUpload = () => {
    addDocument({
      id: `DOC${String(docs.length + 1).padStart(3, '0')}`,
      name: newDoc.name,
      category: newDoc.category,
      uploadedBy: `${user.firstName} ${user.lastName}`,
      uploadedDate: new Date().toISOString().split('T')[0],
      fileSize: `${Math.floor(Math.random() * 500 + 50)} KB`,
      fileType: 'pdf',
      status: 'verified',
      employeeId: user.id,
    });
    setShowUploadModal(false);
    setNewDoc({ name: '', category: 'Contracts' });
  };

  const getFileIcon = (type) => {
    const config = fileIcons[type] || fileIcons.default;
    const Icon = config.icon;
    return <Icon size={20} color={config.color} />;
  };

  return (
    <>
      <Header title="Documents" subtitle="Manage your personal and company documents" />
      <div className="page-content">
        {/* Summary Row */}
        <div className="kpi-grid" style={{ marginBottom: 24 }}>
          <div className="kpi-card">
            <div className="kpi-icon blue"><FolderOpen size={22} /></div>
            <div className="kpi-info">
              <h4>My Documents</h4>
              <div className="kpi-value">{personalDocs.length}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon green"><FileText size={22} /></div>
            <div className="kpi-info">
              <h4>Company Policies</h4>
              <div className="kpi-value">{companyDocs.length}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon purple"><Upload size={22} /></div>
            <div className="kpi-info">
              <h4>Total Documents</h4>
              <div className="kpi-value">{docs.length}</div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
            <div className="tabs" style={{ marginBottom: 0 }}>
              <button className={`tab ${activeTab === 'personal' ? 'active' : ''}`} onClick={() => setActiveTab('personal')}>
                My Documents
              </button>
              <button className={`tab ${activeTab === 'company' ? 'active' : ''}`} onClick={() => setActiveTab('company')}>
                Company Documents
              </button>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div className="header-search" style={{ width: 220 }}>
                <Search size={16} color="var(--gray-400)" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <button
                className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setViewMode('list')}
              >
                <List size={14} />
              </button>
              <button
                className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid size={14} />
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => setShowUploadModal(true)}>
                <Upload size={14} /> Upload
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className="filter-bar">
            {documentCategories.map(cat => (
              <button
                key={cat}
                className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Document List / Grid */}
          {viewMode === 'list' ? (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>Category</th>
                    <th>Uploaded By</th>
                    <th>Date</th>
                    <th>Size</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDocs.length === 0 ? (
                    <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>No documents found</td></tr>
                  ) : (
                    filteredDocs.map(doc => (
                      <tr key={doc.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            {getFileIcon(doc.fileType)}
                            <span style={{ fontWeight: 500 }}>{doc.name}</span>
                          </div>
                        </td>
                        <td>{doc.category}</td>
                        <td>{doc.uploadedBy}</td>
                        <td>{doc.uploadedDate}</td>
                        <td>{doc.fileSize}</td>
                        <td><StatusBadge status={doc.status} /></td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button className="btn btn-secondary btn-sm btn-icon" title="Preview"><Eye size={14} /></button>
                            <button className="btn btn-secondary btn-sm btn-icon" title="Download"><Download size={14} /></button>
                            {doc.employeeId === user.id && (
                              <button className="btn btn-secondary btn-sm btn-icon" title="Delete"><Trash2 size={14} /></button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid-4">
              {filteredDocs.map(doc => (
                <div key={doc.id} className="card" style={{ padding: 16, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 'var(--border-radius)',
                      background: 'var(--gray-50)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      {getFileIcon(doc.fileType)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</h4>
                      <p style={{ fontSize: 11, color: 'var(--gray-500)' }}>{doc.category}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--gray-400)' }}>
                    <span>{doc.uploadedDate}</span>
                    <span>{doc.fileSize}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upload Modal */}
        <Modal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          title="Upload Document"
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setShowUploadModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpload} disabled={!newDoc.name}>Upload</button>
            </>
          }
        >
          <div className="form-group">
            <label>Document Name</label>
            <input className="form-control" value={newDoc.name}
              onChange={e => setNewDoc({ ...newDoc, name: e.target.value })}
              placeholder="Enter document name" />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select className="form-control" value={newDoc.category}
              onChange={e => setNewDoc({ ...newDoc, category: e.target.value })}>
              {documentCategories.filter(c => c !== 'All').map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>File</label>
            <div style={{
              border: '2px dashed var(--gray-300)', borderRadius: 'var(--border-radius)',
              padding: 40, textAlign: 'center', color: 'var(--gray-400)', cursor: 'pointer',
            }}>
              <Upload size={32} style={{ marginBottom: 8 }} />
              <p style={{ fontSize: 13 }}>Click to browse or drag and drop your file here</p>
              <p style={{ fontSize: 11, marginTop: 4 }}>PDF, PNG, JPG, XLSX up to 10MB</p>
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
}
