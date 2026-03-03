import { CONFLICTS } from '../data/conflicts';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const TYPE_ORDER = ['Civil War', 'Insurgency', 'Interstate', 'Interstate/Civil', 'Civil/Interstate', 'Regional/Interstate', 'Gang/State collapse', 'Post-conflict tension'];

export default function StatsBar() {
  const high = CONFLICTS.filter(c => c.intensity === 'high').length;
  const medium = CONFLICTS.filter(c => c.intensity === 'medium').length;
  const low = CONFLICTS.filter(c => c.intensity === 'low').length;

  const byType = TYPE_ORDER.map(t => ({
    name: t.replace('Interstate/', 'Cross-').replace('/Civil', '').replace('/Interstate', ''),
    count: CONFLICTS.filter(c => c.type === t).length
  })).filter(x => x.count > 0);

  return (
    <div className="stats-bar">
      <div className="stat-summary">
        <div className="stat-item">
          <span className="stat-num">{CONFLICTS.length}</span>
          <span className="stat-label">Active Conflicts</span>
        </div>
        <div className="stat-item high">
          <span className="stat-num">{high}</span>
          <span className="stat-label">High Intensity</span>
        </div>
        <div className="stat-item medium">
          <span className="stat-num">{medium}</span>
          <span className="stat-label">Medium Intensity</span>
        </div>
        <div className="stat-item low">
          <span className="stat-num">{low}</span>
          <span className="stat-label">Low / Fragile</span>
        </div>
      </div>
      <div className="stat-chart">
        <div className="chart-label">Conflicts by Type</div>
        <ResponsiveContainer width="100%" height={80}>
          <BarChart data={byType} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fill: '#888', fontSize: 10 }} />
            <YAxis tick={{ fill: '#888', fontSize: 10 }} allowDecimals={false} />
            <Tooltip
              contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e', color: '#eee', fontSize: 12 }}
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {byType.map((_, i) => (
                <Cell key={i} fill={['#e74c3c','#f39c12','#9b59b6','#c0392b','#27ae60','#8e44ad','#e67e22'][i % 7]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
