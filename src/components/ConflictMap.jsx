import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { CONFLICTS, INTENSITY_COLORS } from '../data/conflicts';

const INTENSITY_RADIUS = { high: 18, medium: 12, low: 8 };
const PULSE_CLASS = { high: 'pulse-high', medium: 'pulse-medium', low: 'pulse-low' };

export default function ConflictMap({ selected, onSelect, filter }) {
  const filtered = CONFLICTS.filter(c => {
    if (filter === 'all') return true;
    return c.intensity === filter || c.type === filter;
  });

  return (
    <MapContainer
      center={[20, 20]}
      zoom={2}
      minZoom={2}
      maxZoom={8}
      style={{ width: '100%', height: '100%' }}
      worldCopyJump={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
      />

      {filtered.map(conflict => (
        <CircleMarker
          key={conflict.id}
          center={[conflict.lat, conflict.lng]}
          radius={INTENSITY_RADIUS[conflict.intensity]}
          pathOptions={{
            color: selected?.id === conflict.id ? '#ffffff' : INTENSITY_COLORS[conflict.intensity],
            fillColor: INTENSITY_COLORS[conflict.intensity],
            fillOpacity: selected?.id === conflict.id ? 0.9 : 0.6,
            weight: selected?.id === conflict.id ? 3 : 1.5,
          }}
          eventHandlers={{ click: () => onSelect(conflict) }}
        >
          <Tooltip direction="top" offset={[0, -8]} opacity={0.95}>
            <div style={{ fontFamily: 'system-ui', fontSize: '13px', padding: '2px 0' }}>
              <strong>{conflict.name}</strong><br />
              <span style={{ color: INTENSITY_COLORS[conflict.intensity] }}>
                ● {conflict.intensity.toUpperCase()}
              </span>
              &nbsp;·&nbsp;{conflict.type}<br />
              <span style={{ color: '#aaa' }}>Since {conflict.started} · {conflict.casualties}</span>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
