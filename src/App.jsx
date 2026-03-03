import { useState } from 'react';
import ConflictMap from './components/ConflictMap';
import ConflictPanel from './components/ConflictPanel';
import StatsBar from './components/StatsBar';
import { CONFLICTS } from './data/conflicts';
import './App.css';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: '🔴 High', value: 'high' },
  { label: '🟡 Medium', value: 'medium' },
  { label: '🟢 Low', value: 'low' },
  { label: '⚔️ Civil War', value: 'Civil War' },
  { label: '💣 Insurgency', value: 'Insurgency' },
];

export default function App() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [listOpen, setListOpen] = useState(false);

  const filteredConflicts = CONFLICTS.filter(c => {
    const matchesFilter = filter === 'all' || c.intensity === filter || c.type === filter;
    const matchesSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.country.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="layout">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="app-title">🌍 World Conflicts</div>
          <div className="app-sub">Live conflict tracker · {CONFLICTS.length} active situations</div>
        </div>
        <div className="header-right">
          <input
            className="search-input"
            placeholder="Search conflicts..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="list-btn" onClick={() => setListOpen(v => !v)}>
            {listOpen ? '🗺 Map' : '📋 List'}
          </button>
        </div>
      </header>

      {/* Filters */}
      <div className="filter-bar">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`filter-btn ${filter === f.value ? 'active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <StatsBar />

      {/* Main content */}
      <div className="content">
        {listOpen ? (
          <div className="conflict-list">
            {filteredConflicts.map(c => (
              <div
                key={c.id}
                className={`list-item ${selected?.id === c.id ? 'active' : ''}`}
                onClick={() => { setSelected(c); setListOpen(false); }}
              >
                <div className={`list-dot ${c.intensity}`}></div>
                <div className="list-info">
                  <div className="list-name">{c.name}</div>
                  <div className="list-meta">{c.country} · {c.type} · Since {c.started}</div>
                </div>
                <div className="list-casualties">{c.casualties}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="map-wrapper">
            <ConflictMap selected={selected} onSelect={setSelected} filter={filter} />
          </div>
        )}

        {selected && (
          <ConflictPanel conflict={selected} onClose={() => setSelected(null)} />
        )}
      </div>

      {/* Legend */}
      <div className="legend">
        <span className="legend-item"><span className="dot high"></span> High</span>
        <span className="legend-item"><span className="dot medium"></span> Medium</span>
        <span className="legend-item"><span className="dot low"></span> Low/Fragile</span>
        <span className="legend-sep">·</span>
        <span className="legend-text">Click a marker for details · Data: ReliefWeb + curated research</span>
      </div>
    </div>
  );
}
