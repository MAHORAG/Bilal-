import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Sprinkler } from '../../types';
import { Droplet, AlertTriangle, Settings, LocateFixed } from 'lucide-react';

// Fix Leaflet icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface CourseMapProps {
  sprinklers: Sprinkler[];
  onSprinklerClick: (s: Sprinkler) => void;
  userLocation: [number, number] | null;
}

const LocationMarker = ({ position }: { position: [number, number] | null }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, map.getZoom());
    }
  }, [position, map]);

  return position === null ? null : (
    <Circle center={position} radius={50} pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.2 }}>
      <Popup>You are here</Popup>
    </Circle>
  );
};

export const CourseMap: React.FC<CourseMapProps> = ({ sprinklers, onSprinklerClick, userLocation }) => {
  const [mapCenter] = useState<[number, number]>([33.9161, -6.8273]);

  const getStatusColor = (status: Sprinkler['status']) => {
    switch (status) {
      case 'Working': return 'var(--color-golf-accent)';
      case 'Broken': return 'var(--color-golf-danger)';
      case 'Maintenance': return 'var(--color-golf-warning)';
      default: return '#94a3b8';
    }
  };

  const createCustomIcon = (status: Sprinkler['status'], id: string) => {
    const color = getStatusColor(status);
    return L.divIcon({
      className: 'custom-sprinkler-icon',
      html: `
        <div style="
          background-color: ${color};
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 10px;
        ">
          ${id}
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
  };

  // Mock Boundaries for the 3 courses
  const redCourseBoundary: [number, number][] = [
    [33.920, -6.835], [33.925, -6.825], [33.920, -6.815], [33.915, -6.825]
  ];
  const blueCourseBoundary: [number, number][] = [
    [33.915, -6.835], [33.910, -6.825], [33.905, -6.830], [33.910, -6.840]
  ];
  const greenCourseBoundary: [number, number][] = [
    [33.915, -6.820], [33.910, -6.810], [33.905, -6.815], [33.910, -6.825]
  ];

  const pipelines: [number, number][][] = [
    [[33.9165, -6.8275], [33.9168, -6.8280], [33.9175, -6.8290]],
    [[33.9162, -6.8270], [33.9155, -6.8260]]
  ];

  const drainage: [number, number][][] = [
    [[33.9180, -6.8300], [33.9170, -6.8320], [33.9160, -6.8310]]
  ];

  return (
    <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
      <MapContainer center={mapCenter} zoom={15} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Course Boundaries */}
        <Polyline positions={redCourseBoundary} pathOptions={{ color: 'red', weight: 2, dashArray: '5, 10' }} />
        <Polyline positions={blueCourseBoundary} pathOptions={{ color: 'blue', weight: 2, dashArray: '5, 10' }} />
        <Polyline positions={greenCourseBoundary} pathOptions={{ color: 'green', weight: 2, dashArray: '5, 10' }} />

        {/* Irrigation Systems */}
        {pipelines.map((p, i) => (
          <Polyline key={`p-${i}`} positions={p} pathOptions={{ color: 'cyan', weight: 3 }} />
        ))}

        {/* Drainage Systems */}
        {drainage.map((d, i) => (
          <Polyline key={`d-${i}`} positions={d} pathOptions={{ color: 'purple', weight: 2, dashArray: '2, 5' }} />
        ))}

        <LocationMarker position={userLocation} />

        {sprinklers.map((sprinkler) => (
          <Marker
            key={sprinkler.id}
            position={[sprinkler.lat, sprinkler.lng]}
            icon={createCustomIcon(sprinkler.status, sprinkler.id)}
            eventHandlers={{
              click: () => onSprinklerClick(sprinkler),
            }}
          >
            <Popup className="rounded-xl overflow-hidden">
              <div className="p-2 min-w-[200px]">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">Sprinkler {sprinkler.id}</h3>
                  <div className={`px-2 py-0.5 rounded-full text-xs text-white bg-[${getStatusColor(sprinkler.status)}]`}>
                    {sprinkler.status}
                  </div>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <p className="flex items-center gap-2"><Droplet size={14}/> {sprinkler.flowRate} L/min</p>
                  <p className="flex items-center gap-2"><Settings size={14}/> Zone: {sprinkler.zone}</p>
                </div>
                <button 
                  className="mt-3 w-full bg-golf-primary text-white py-2 rounded-lg text-xs font-medium hover:bg-golf-dark transition-colors"
                  onClick={() => onSprinklerClick(sprinkler)}
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* Floating UI */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <button className="p-3 bg-white rounded-full shadow-lg text-golf-primary hover:bg-golf-soft transition-colors border border-gray-100">
          <LocateFixed size={24} />
        </button>
      </div>
    </div>
  );
};
