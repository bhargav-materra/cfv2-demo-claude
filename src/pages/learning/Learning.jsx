import { useState } from 'react';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/shared/StatusBadge';
import { useApp } from '../../context/AppContext';
import { learningPaths } from '../../data/dummyData';
import {
  GraduationCap, BookOpen, Clock, Star, Play, CheckCircle2,
  Trophy, Target, ChevronRight
} from 'lucide-react';

const categoryIcons = {
  Technical: '💻',
  'Soft Skills': '🤝',
  Certification: '📜',
  Business: '📊',
};

export default function Learning() {
  const { courseList, enrollCourse } = useApp();
  const [activeTab, setActiveTab] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = ['All', ...new Set(courseList.map(c => c.category))];

  const inProgress = courseList.filter(c => c.status === 'in-progress');
  const completed = courseList.filter(c => c.status === 'completed');
  const available = courseList.filter(c => c.status === 'available');

  const displayCourses = activeTab === 'all'
    ? courseList
    : activeTab === 'in-progress'
      ? inProgress
      : activeTab === 'completed'
        ? completed
        : available;

  const filteredCourses = categoryFilter === 'All'
    ? displayCourses
    : displayCourses.filter(c => c.category === categoryFilter);

  const totalHoursCompleted = completed.reduce((s, c) => s + parseInt(c.duration), 0);

  return (
    <>
      <Header title="Learning & Development" subtitle="Grow your skills with curated courses and learning paths" />
      <div className="page-content">
        {/* Summary */}
        <div className="kpi-grid" style={{ marginBottom: 24 }}>
          <div className="kpi-card">
            <div className="kpi-icon blue"><BookOpen size={22} /></div>
            <div className="kpi-info">
              <h4>In Progress</h4>
              <div className="kpi-value">{inProgress.length}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon green"><CheckCircle2 size={22} /></div>
            <div className="kpi-info">
              <h4>Completed</h4>
              <div className="kpi-value">{completed.length}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon yellow"><Clock size={22} /></div>
            <div className="kpi-info">
              <h4>Hours Learned</h4>
              <div className="kpi-value">{totalHoursCompleted}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon purple"><Trophy size={22} /></div>
            <div className="kpi-info">
              <h4>Certificates</h4>
              <div className="kpi-value">{completed.length}</div>
            </div>
          </div>
        </div>

        {/* Learning Paths */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <h3>My Learning Paths</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {learningPaths.map(lp => (
              <div key={lp.id} style={{
                padding: 16, border: '1px solid var(--gray-200)', borderRadius: 'var(--border-radius)',
                display: 'flex', flexDirection: 'column', gap: 10,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h4 style={{ fontSize: 14, fontWeight: 600 }}>{lp.name}</h4>
                  <span style={{ fontSize: 13, fontWeight: 600, color: lp.progress === 100 ? 'var(--success)' : 'var(--primary-600)' }}>
                    {lp.progress}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div className={`progress-fill ${lp.progress === 100 ? 'green' : 'blue'}`} style={{ width: `${lp.progress}%` }} />
                </div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                  {lp.courses.length} courses &middot; {lp.progress === 100 ? 'Completed' : 'In Progress'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Course Catalog */}
        <div className="card">
          <div className="card-header">
            <h3>Course Catalog</h3>
          </div>

          <div className="tabs" style={{ marginBottom: 16 }}>
            {['all', 'in-progress', 'completed', 'available'].map(tab => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'all' ? 'All Courses' : tab.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </button>
            ))}
          </div>

          <div className="filter-bar">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-chip ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-4">
            {filteredCourses.map(course => {
              const progress = course.modules > 0
                ? Math.round((course.completedModules / course.modules) * 100)
                : 0;

              return (
                <div key={course.id} className="course-card">
                  <div className={`course-card-thumb ${course.category.toLowerCase().replace(/\s/g, '-')}`}>
                    {categoryIcons[course.category] || '📚'}
                  </div>
                  <div className="course-card-body">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                      <StatusBadge status={course.status} />
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--warning)' }}>
                        <Star size={12} fill="currentColor" /> {course.rating}
                      </div>
                    </div>
                    <h4>{course.title}</h4>
                    <p>{course.description}</p>

                    <div className="course-meta">
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={12} /> {course.duration}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <BookOpen size={12} /> {course.modules} modules
                      </span>
                    </div>

                    {course.status === 'in-progress' && (
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                          <span style={{ color: 'var(--gray-500)' }}>{course.completedModules}/{course.modules} completed</span>
                          <span style={{ fontWeight: 600, color: 'var(--primary-600)' }}>{progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill blue" style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    )}

                    {course.status === 'available' ? (
                      <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}
                        onClick={() => enrollCourse(course.id)}>
                        <Play size={14} /> Enroll Now
                      </button>
                    ) : course.status === 'in-progress' ? (
                      <button className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                        Continue Learning <ChevronRight size={14} />
                      </button>
                    ) : (
                      <button className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                        <Trophy size={14} /> View Certificate
                      </button>
                    )}

                    <div className="course-tags">
                      {course.tags.map(tag => (
                        <span key={tag} className="course-tag">{tag}</span>
                      ))}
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
