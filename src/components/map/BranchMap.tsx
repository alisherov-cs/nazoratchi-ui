import { MapContainer, Marker, Circle, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import { Fragment } from 'react';
import type { Branch } from '../../types/domain';

const branchIcon = L.divIcon({
  className: '',
  html: '<div class="branch-marker"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export function BranchMap({ branches, active }: { branches: Branch[]; active?: Branch }) {
  const center = active ?? branches[0];

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/8 bg-white/[0.03] p-3">
      <div className="mb-3 flex items-center justify-between px-2 text-sm text-white/55">
        <span>Filial hududi</span>
        <span>Leaflet</span>
      </div>
      <MapContainer center={[center.lat, center.lng]} zoom={14} scrollWheelZoom={false} style={{ height: 340, width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {branches.map((branch) => (
          <Fragment key={branch.id}>
            <Marker position={[branch.lat, branch.lng]} icon={branchIcon} />
            <Circle
              center={[branch.lat, branch.lng]}
              radius={branch.radius}
              pathOptions={{ color: '#38bdf8', fillColor: '#22c55e', fillOpacity: 0.14 }}
            />
          </Fragment>
        ))}
      </MapContainer>
    </div>
  );
}
