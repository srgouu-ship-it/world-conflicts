import { useReliefWebReports } from '../hooks/useReliefWeb';
import { INTENSITY_COLORS, TYPE_COLORS } from '../data/conflicts';

export default function ConflictPanel({ conflict, onClose }) {
  const { reports, loading } = useReliefWebReports(conflict?.name);

  if (!conflict) return null;

  const intensityColor = INTENSITY_COLORS[conflict.intensity];
  const typeColor = TYPE_COLORS[conflict.type] || '#666';

  return (
    <div className="conflict-panel">
      <button className="panel-close" onClick={onClose}>✕</button>

      <div className="panel-header">
        <div className="panel-tags">
          <span className="badge" style={{ background: intensityColor }}>
            {conflict.intensity.toUpperCase()} INTENSITY
          </span>
          <span className="badge" style={{ background: typeColor }}>
            {conflict.type}
          </span>
        </div>
        <h2>{conflict.name}</h2>
        <div className="panel-meta">
          <span>📍 {conflict.country}</span>
          <span>📅 Since {conflict.started}</span>
          <span>💀 {conflict.casualties}</span>
        </div>
      </div>

      <div className="panel-status">
        <span className={`status-dot ${conflict.intensity}`}></span>
        {conflict.status}
      </div>

      <p className="panel-summary">{conflict.summary}</p>

      <div className="panel-section">
        <div className="panel-section-title">Parties Involved</div>
        <div className="panel-parties">
          {conflict.parties.map((p, i) => (
            <span key={i} className="party-tag">{p}</span>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <div className="panel-section-title">Keywords</div>
        <div className="panel-parties">
          {conflict.tags.map((t, i) => (
            <span key={i} className="keyword-tag">#{t}</span>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <div className="panel-section-title">
          Latest Reports
          {loading && <span className="loading-dot"> ...</span>}
        </div>
        {reports.length > 0 ? (
          <ul className="reports-list">
            {reports.map(r => (
              <li key={r.id}>
                <a
                  href={`https://reliefweb.int${r.fields.url_alias}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {r.fields.title}
                  <span className="report-date">
                    {new Date(r.fields.date?.created).toLocaleDateString()}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : !loading ? (
          <p className="no-reports">No recent reports found via ReliefWeb.</p>
        ) : null}
      </div>
    </div>
  );
}
