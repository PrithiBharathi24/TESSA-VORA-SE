import React, { useContext, useEffect, useState } from 'react';
import { ChildContext } from '../context/ChildContext';
import api from '../services/api';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { FaUserGraduate, FaBookReader, FaTrophy, FaClock, FaFire, FaChartLine } from 'react-icons/fa';

const COLORS = ['#7C5CFC', '#00CEC9', '#FD79A8', '#FDCB6E', '#A55EEA'];

const ParentDashboard = () => {
  const { activeChild, childrenList, selectActiveChild } = useContext(ChildContext);
  const [analytics, setAnalytics] = useState(null);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeChild) {
      setLoading(true);
      api.get(`/progress/${activeChild.id}/analytics`)
        .then((res) => {
          if (res.data.success) {
            setAnalytics(res.data.data);
          }
        })
        .catch((err) => console.error(err));

      api.get(`/progress/${activeChild.id}`)
        .then((res) => {
          if (res.data.success) {
            setRecentActivities(res.data.data.recentActivities || []);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [activeChild]);

  return (
    <div className="animate-fade-in">
      {/* Header & Child Selector */}
      <div className="glass-card p-4 mb-4 glow-purple">
        <div className="row align-items-center">
          <div className="col-12 col-md-7">
            <h2 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
              Parent Analytics Dashboard 📊
            </h2>
            <p className="text-muted mb-0">
              Track learning progress, quiz performance, and active study hours for your children.
            </p>
          </div>
          <div className="col-12 col-md-5 text-md-end mt-3 mt-md-0 d-flex justify-content-md-end align-items-center gap-2">
            <span className="text-muted small fw-bold">Active Child:</span>
            <select
              className="form-select bg-dark border-purple text-white w-auto"
              value={activeChild ? activeChild.id : ''}
              onChange={(e) => {
                const child = childrenList.find((c) => c.id === parseInt(e.target.value, 10));
                if (child) selectActiveChild(child);
              }}
            >
              {childrenList.map((c) => (
                <option key={c.id} value={c.id}>
                  👧 {c.name} ({c.age} yrs)
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="row g-4 mb-4">
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-purple text-white fs-4">
              <FaUserGraduate />
            </div>
            <div>
              <div className="text-muted small">Child Profile</div>
              <div className="h5 text-white fw-bold mb-0">{activeChild?.name || 'Tessa'}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-info text-dark fs-4">
              <FaBookReader />
            </div>
            <div>
              <div className="text-muted small">Lessons Completed</div>
              <div className="h5 text-white fw-bold mb-0">
                {analytics ? `${analytics.completedCount} / ${analytics.totalLessons}` : '12 / 20'}
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-warning text-dark fs-4">
              <FaTrophy />
            </div>
            <div>
              <div className="text-muted small">Average Quiz Score</div>
              <div className="h5 text-white fw-bold mb-0">
                {analytics ? `${analytics.avgQuizScore}%` : '85%'}
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-danger text-white fs-4">
              <FaFire />
            </div>
            <div>
              <div className="text-muted small">Learning Streak</div>
              <div className="h5 text-white fw-bold mb-0">
                {analytics ? `${analytics.streakDays} Days` : '7 Days'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="row g-4 mb-4">
        {/* Weekly Activity Line Chart */}
        <div className="col-12 col-lg-8">
          <div className="glass-card p-4 h-100">
            <h5 className="text-white fw-bold mb-3 d-flex align-items-center gap-2" style={{ fontFamily: 'Fredoka' }}>
              <FaChartLine className="text-purple" /> Weekly Learning Activity (Minutes)
            </h5>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analytics?.weeklyActivity || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" stroke="#B8B0DA" />
                  <YAxis stroke="#B8B0DA" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0B0714', borderColor: '#7C5CFC', color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="minutes" stroke="#7C5CFC" strokeWidth={3} dot={{ r: 6, fill: '#A55EEA' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Subject Performance Bar Chart */}
        <div className="col-12 col-lg-4">
          <div className="glass-card p-4 h-100">
            <h5 className="text-white fw-bold mb-3" style={{ fontFamily: 'Fredoka' }}>
              Subject Performance
            </h5>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics?.subjectPerformance || []} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} stroke="#B8B0DA" />
                  <YAxis dataKey="subject" type="category" stroke="#B8B0DA" width={80} />
                  <Tooltip contentStyle={{ backgroundColor: '#0B0714', borderColor: '#7C5CFC', color: '#fff' }} />
                  <Bar dataKey="score" fill="#00CEC9" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Logs Timeline */}
      <div className="glass-card p-4">
        <h5 className="text-white fw-bold mb-3" style={{ fontFamily: 'Fredoka' }}>
          Recent Activity Log ⏱️
        </h5>
        {recentActivities.length === 0 ? (
          <div className="text-muted py-3">No activity logged yet.</div>
        ) : (
          <div className="list-group list-group-flush bg-transparent">
            {recentActivities.map((act) => (
              <div key={act.id} className="list-group-item bg-transparent text-light border-secondary d-flex justify-content-between align-items-center py-2.5">
                <div>
                  <span className="badge bg-purple me-2">{act.activity_type}</span>
                  <span className="fw-bold">{act.activity_name}</span>
                  <span className="text-muted ms-2 small">— {act.details}</span>
                </div>
                <span className="text-muted small">
                  {new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentDashboard;
