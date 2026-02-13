import { useState } from 'react';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/shared/StatusBadge';
import { progressionData } from '../../data/dummyData';
import {
  TrendingUp, Target, Award, Star, ChevronRight, CheckCircle2,
  Circle, ArrowRight
} from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
} from 'recharts';

const { currentRole, nextRole, careerTimeline, goals, performanceReviews, competencies } = progressionData;

const radarData = competencies.map(c => ({
  subject: c.name,
  value: c.level,
  fullMark: c.maxLevel,
}));

export default function Progression() {
  const [activeTab, setActiveTab] = useState('overview');

  const completedGoals = goals.filter(g => g.status === 'completed').length;
  const inProgressGoals = goals.filter(g => g.status === 'in-progress').length;

  const skillGapData = nextRole.requirements.map(r => ({
    name: r.skill,
    current: r.current,
    required: r.required,
    gap: Math.max(0, r.required - r.current),
    met: r.current >= r.required,
  }));

  return (
    <>
      <Header title="Career Progression" subtitle="Track your career growth, goals, and performance" />
      <div className="page-content">
        {/* Current → Next Role Banner */}
        <div className="card" style={{ marginBottom: 24, background: 'linear-gradient(135deg, var(--gray-900), var(--gray-800))', color: 'white', border: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 4 }}>Current Role</p>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{currentRole.title}</h2>
              <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>
                Level {currentRole.level} &middot; Band {currentRole.band} &middot; Since {currentRole.since}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <ArrowRight size={24} color="var(--primary-400)" />
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 4 }}>Next Role</p>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{nextRole.title}</h2>
              <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>
                Level {nextRole.level} &middot; Band {nextRole.band}
              </p>
            </div>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="kpi-grid" style={{ marginBottom: 24 }}>
          <div className="kpi-card">
            <div className="kpi-icon green"><Target size={22} /></div>
            <div className="kpi-info">
              <h4>Goals Completed</h4>
              <div className="kpi-value">{completedGoals}/{goals.length}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon yellow"><TrendingUp size={22} /></div>
            <div className="kpi-info">
              <h4>In Progress</h4>
              <div className="kpi-value">{inProgressGoals}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon blue"><Star size={22} /></div>
            <div className="kpi-info">
              <h4>Latest Rating</h4>
              <div className="kpi-value">{performanceReviews[0].rating}/{performanceReviews[0].maxRating}</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon purple"><Award size={22} /></div>
            <div className="kpi-info">
              <h4>Skills Met</h4>
              <div className="kpi-value">{skillGapData.filter(s => s.met).length}/{skillGapData.length}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {['overview', 'goals', 'reviews', 'timeline'].map(tab => (
            <button key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid-2">
            {/* Skill Gap Analysis */}
            <div className="card">
              <div className="card-header">
                <h3>Skill Gap Analysis</h3>
                <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>vs {nextRole.title} requirements</span>
              </div>
              <div>
                {skillGapData.map(skill => (
                  <div key={skill.name} style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{skill.name}</span>
                      <span style={{ fontSize: 12, color: skill.met ? 'var(--success)' : 'var(--warning)' }}>
                        {skill.current}% / {skill.required}%
                      </span>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <div className="progress-bar" style={{ height: 10 }}>
                        <div
                          className={`progress-fill ${skill.met ? 'green' : skill.current >= skill.required - 5 ? 'yellow' : 'red'}`}
                          style={{ width: `${skill.current}%` }}
                        />
                      </div>
                      <div style={{
                        position: 'absolute', top: 0, left: `${skill.required}%`, height: 10,
                        width: 2, background: 'var(--gray-600)',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Competency Radar */}
            <div className="card">
              <div className="card-header">
                <h3>Competency Radar</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--gray-200)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{ fontSize: 10 }} />
                  <Radar name="Current" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Goals Tab */}
        {activeTab === 'goals' && (
          <div className="card">
            <div className="card-header">
              <h3>Development Goals</h3>
              <button className="btn btn-primary btn-sm">+ Add Goal</button>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Goal</th>
                    <th>Category</th>
                    <th>Due Date</th>
                    <th>Progress</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {goals.map(goal => (
                    <tr key={goal.id}>
                      <td style={{ fontWeight: 500, maxWidth: 300 }}>{goal.title}</td>
                      <td>
                        <span className="course-tag">{goal.category}</span>
                      </td>
                      <td>{goal.dueDate}</td>
                      <td style={{ width: 150 }}>
                        {goal.status === 'in-progress' ? (
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                              <span>{goal.progress}%</span>
                            </div>
                            <div className="progress-bar">
                              <div className="progress-fill blue" style={{ width: `${goal.progress}%` }} />
                            </div>
                          </div>
                        ) : goal.status === 'completed' ? (
                          <span style={{ color: 'var(--success)', fontSize: 13 }}>100%</span>
                        ) : (
                          <span style={{ color: 'var(--gray-400)', fontSize: 13 }}>Not started</span>
                        )}
                      </td>
                      <td><StatusBadge status={goal.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="card">
            <div className="card-header">
              <h3>Performance Reviews</h3>
            </div>
            <div style={{ display: 'grid', gap: 16 }}>
              {performanceReviews.map((review, idx) => (
                <div key={idx} style={{
                  padding: 20, border: '1px solid var(--gray-200)', borderRadius: 'var(--border-radius)',
                  display: 'flex', alignItems: 'flex-start', gap: 20
                }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: '50%',
                    background: review.rating >= 4.5 ? 'var(--success-light)' : review.rating >= 4 ? 'var(--info-light)' : 'var(--warning-light)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 20, fontWeight: 700, color: review.rating >= 4.5 ? 'var(--success)' : review.rating >= 4 ? 'var(--info)' : 'var(--warning)' }}>
                        {review.rating}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--gray-500)' }}>/{review.maxRating}</div>
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                      <h4 style={{ fontSize: 15, fontWeight: 600 }}>{review.period}</h4>
                      <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>Reviewed by {review.reviewer}</span>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--gray-600)' }}>{review.summary}</p>
                    <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star
                          key={s}
                          size={16}
                          fill={s <= Math.round(review.rating) ? '#f59e0b' : 'none'}
                          color={s <= Math.round(review.rating) ? '#f59e0b' : 'var(--gray-300)'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <div className="card">
            <div className="card-header">
              <h3>Career Timeline</h3>
            </div>
            <div className="timeline">
              {careerTimeline.map((entry, idx) => (
                <div key={idx} className={`timeline-item ${idx === careerTimeline.length - 1 ? 'current' : ''}`}>
                  <h4>{entry.role}</h4>
                  <p>Level {entry.level} &middot; {entry.period} &middot; {entry.duration}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
