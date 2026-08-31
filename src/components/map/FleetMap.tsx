import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { 
  Layers, 
  Navigation, 
  Crosshair, 
  Plus, 
  Minus, 
  Info,
  PenTool,
  Ruler,
  AlertOctagon,
  Mountain
} from 'lucide-react';
import { Vehicle, GeofenceZone, CADAnnotation } from '../../types/fleet';
import { getSoulStatus } from '../../utils/formatters';

interface FleetMapProps {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  selectedVehicleId: string | null;
  onSelectVehicle: (id: string) => void;
  geofences: GeofenceZone[];
  cadAnnotations?: CADAnnotation[];
  showGeofences: boolean;
  setShowGeofences: (val: boolean) => void;
  showTraffic: boolean;
  setShowTraffic: (val: boolean) => void;
  showContours?: boolean;
  setShowContours?: (val: boolean) => void;
  showCadFeatures?: boolean;
  setShowCadFeatures?: (val: boolean) => void;
  mapStyle: 'dark' | 'light' | 'satellite' | 'street';
  setMapStyle: (val: 'dark' | 'light' | 'satellite' | 'street') => void;
  isDrawerOpen: boolean;
}

export const FleetMap: React.FC<FleetMapProps> = ({
  vehicles,
  selectedVehicle,
  selectedVehicleId,
  onSelectVehicle,
  geofences,
  cadAnnotations = [],
  showGeofences,
  setShowGeofences,
  mapStyle,
  setMapStyle,
  isDrawerOpen
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routePolylineRef = useRef<L.Polyline | null>(null);
  const geofencesLayerRef = useRef<L.LayerGroup | null>(null);
  const cadLayerRef = useRef<L.LayerGroup | null>(null);

  const [cursorCoords, setCursorCoords] = useState<{ lat: number; lng: number }>({
    lat: -23.3642,
    lng: 119.7214
  });
  const [zoomLevel, setZoomLevel] = useState<number>(14);
  const [showLayerMetadata, setShowLayerMetadata] = useState<boolean>(false);
  const [activeCadTool, setActiveCadTool] = useState<'pointer' | 'measure' | 'blast_draw'>('pointer');

  // Initialize Map Centered on Mining Pit
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-23.3642, 119.7214],
      zoom: 14,
      zoomControl: false,
    });

    map.on('mousemove', (e) => {
      setCursorCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
    });

    map.on('zoomend', () => {
      setZoomLevel(map.getZoom());
    });

    markersLayerRef.current = L.layerGroup().addTo(map);
    geofencesLayerRef.current = L.layerGroup().addTo(map);
    cadLayerRef.current = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Basemap Tiles (Soul §11.1)
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    if (tileLayerRef.current) {
      mapInstanceRef.current.removeLayer(tileLayerRef.current);
    }

    let tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    let attribution = '&copy; Esri, Maxar, Earthstar';

    if (mapStyle === 'dark') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
      attribution = '&copy; OpenStreetMap &copy; CARTO';
    } else if (mapStyle === 'light') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
    } else if (mapStyle === 'street') {
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }

    const newTileLayer = L.tileLayer(tileUrl, {
      attribution,
      maxZoom: 19,
      subdomains: 'abcd',
      className: mapStyle === 'satellite' ? 'brightness-75' : ''
    }).addTo(mapInstanceRef.current);

    tileLayerRef.current = newTileLayer;
  }, [mapStyle]);

  // Render Mine Geofences & Blast Exclusion Zones (Soul §11.2)
  useEffect(() => {
    if (!mapInstanceRef.current || !geofencesLayerRef.current) return;

    geofencesLayerRef.current.clearLayers();
    if (!showGeofences) return;

    geofences.forEach((geo) => {
      const isBlast = geo.type === 'blast_exclusion';
      const polygon = L.polygon(geo.coordinates, {
        color: geo.color,
        fillColor: geo.color,
        fillOpacity: isBlast ? 0.25 : 0.12,
        weight: isBlast ? 2.5 : 1.5,
        dashArray: isBlast ? '6, 6' : '4, 4'
      });

      polygon.bindTooltip(
        `<div class="text-[11px] font-bold text-[var(--soul-fg-primary)]">${geo.name}</div>
         <div class="soul-micro mt-0.5">RL: +${geo.elevationRL}m · ${geo.vehiclesInsideCount} units · ${geo.safetyStatus.toUpperCase()}</div>`,
        { permanent: false, direction: 'center', className: 'soul-tooltip' }
      );

      geofencesLayerRef.current?.addLayer(polygon);
    });
  }, [geofences, showGeofences]);

  // Render Mining Machinery Vehicle Markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    vehicles.forEach((vehicle) => {
      const isSelected = vehicle.id === selectedVehicleId;
      const statusInfo = getSoulStatus(vehicle.status);

      let markerColor = statusInfo.colorVar;
      if (isSelected) markerColor = 'var(--soul-accent)';

      const customIcon = L.divIcon({
        className: 'soul-vehicle-marker',
        html: `
          <div class="relative flex items-center justify-center cursor-pointer transition-transform duration-200 ${
            isSelected ? 'scale-125 z-50' : 'hover:scale-110'
          }">
            <div 
              class="w-10 h-10 rounded-soul-sm flex items-center justify-center border-2 transition-all shadow-soul-e2"
              style="
                background-color: var(--soul-bg-surface); 
                border-color: ${markerColor};
              "
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${markerColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="transform: rotate(${vehicle.heading}deg)">
                <polygon points="12 2 19 21 12 17 5 21 12 2"></polygon>
              </svg>
            </div>
            <div 
              class="absolute -bottom-4 whitespace-nowrap px-1.5 py-0.2 rounded-soul-xs font-mono font-bold text-[9px] text-[var(--soul-fg-primary)] shadow-soul-e1 border border-[var(--soul-line)] pointer-events-none"
              style="background-color: var(--soul-bg-raised);"
            >
              ${vehicle.code} (${vehicle.sensors.payloadTonnes > 0 ? `${Math.round(vehicle.sensors.payloadTonnes)}t` : 'MT'})
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const marker = L.marker([vehicle.lat, vehicle.lng], { icon: customIcon });

      marker.on('click', () => {
        onSelectVehicle(vehicle.id);
      });

      marker.bindTooltip(
        `<div class="text-[12px] font-bold text-[var(--soul-fg-primary)]">${vehicle.code} · ${vehicle.name}</div>
         <div class="text-[11px] text-[var(--soul-fg-secondary)] mt-0.5">Operator: <strong>${vehicle.driver.name}</strong></div>
         <div class="text-[10px] text-[var(--soul-accent)] font-mono mt-0.5 tabular-nums">RL +${vehicle.elevationM}m · ${vehicle.speedKmh} km/h (${vehicle.haulRoadGradePct}% grade)</div>
         <div class="text-[10px] text-[var(--soul-status-ok)] font-mono mt-0.5">Payload: ${vehicle.sensors.payloadTonnes}t · TKPH: ${vehicle.sensors.tkphTireRating}</div>`,
        { direction: 'top', offset: [0, -20] }
      );

      markersLayerRef.current?.addLayer(marker);
    });

    // Route Polyline
    if (routePolylineRef.current) {
      mapInstanceRef.current.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }

    if (selectedVehicle && selectedVehicle.routeHistory && selectedVehicle.routeHistory.length > 1) {
      const latlngs = selectedVehicle.routeHistory.map((p) => [p.lat, p.lng] as [number, number]);
      routePolylineRef.current = L.polyline(latlngs, {
        color: 'var(--soul-accent)',
        weight: 4,
        opacity: 0.9,
        dashArray: '4, 6',
      }).addTo(mapInstanceRef.current);
    }
  }, [vehicles, selectedVehicleId, selectedVehicle, onSelectVehicle]);

  // Controls
  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleResetBearing = () => {
    if (selectedVehicle) {
      mapInstanceRef.current?.flyTo([selectedVehicle.lat, selectedVehicle.lng], 15);
    }
  };
  const handleFitAll = () => {
    if (!mapInstanceRef.current || vehicles.length === 0) return;
    const bounds = L.latLngBounds(vehicles.map((v) => [v.lat, v.lng]));
    mapInstanceRef.current.fitBounds(bounds, { padding: [60, 60] });
  };

  return (
    <div className="relative w-full h-full flex flex-col">
      <div className="relative flex-1 w-full h-full">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* CAD & Spatial Drawing Toolbar (Soul §11.5) */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 bg-[var(--soul-bg-glass)] backdrop-blur-md border border-[var(--soul-line)] rounded-soul-lg p-1 shadow-soul-e2">
          <button
            onClick={() => setActiveCadTool('pointer')}
            className={`p-2 rounded-soul-sm transition ${
              activeCadTool === 'pointer' ? 'bg-[var(--soul-action-bg)] text-white' : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
            }`}
            title="Inspect / Pointer Tool"
          >
            <PenTool className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveCadTool('measure')}
            className={`p-2 rounded-soul-sm transition ${
              activeCadTool === 'measure' ? 'bg-[var(--soul-action-bg)] text-white' : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
            }`}
            title="Measure Haul Ramp Distance & Grade %"
          >
            <Ruler className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveCadTool('blast_draw')}
            className={`p-2 rounded-soul-sm transition ${
              activeCadTool === 'blast_draw' ? 'bg-[var(--soul-action-bg)] text-white' : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
            }`}
            title="Plot Blast Exclusion Perimeter"
          >
            <AlertOctagon className="w-4 h-4 text-[var(--soul-status-alert)]" />
          </button>
        </div>

        {/* Basemap & Layer Overlays (Top Right) */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <div className="bg-[var(--soul-bg-glass)] backdrop-blur-md border border-[var(--soul-line)] rounded-soul-lg p-1 shadow-soul-e2 flex items-center gap-1 text-[var(--soul-text-xs)]">
            {(['satellite', 'dark', 'light', 'street'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setMapStyle(st)}
                className={`px-2.5 py-1 rounded-soul-sm font-semibold capitalize transition ${
                  mapStyle === st
                    ? 'bg-[var(--soul-action-bg)] text-white shadow-soul-e1'
                    : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
                }`}
              >
                {st === 'satellite' ? '3D Topo' : st}
              </button>
            ))}
          </div>

          <div className="bg-[var(--soul-bg-glass)] backdrop-blur-md border border-[var(--soul-line)] rounded-soul-lg p-2.5 shadow-soul-e2 space-y-1.5 text-[var(--soul-text-xs)]">
            <div className="flex items-center justify-between">
              <span className="soul-micro">MINE GEOSPATIAL LAYERS</span>
              <button
                onClick={() => setShowLayerMetadata(!showLayerMetadata)}
                className="text-[var(--soul-fg-muted)] hover:text-[var(--soul-accent)]"
                title="Layer Metadata (R4)"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>

            <label className="flex items-center justify-between gap-3 px-1 py-0.5 hover:bg-[var(--soul-bg-hover)] rounded-soul-xs cursor-pointer">
              <span className="text-[var(--soul-fg-secondary)] flex items-center gap-1.5">
                <Mountain className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
                Pit Benches & Zones
              </span>
              <input
                type="checkbox"
                checked={showGeofences}
                onChange={(e) => setShowGeofences(e.target.checked)}
                className="accent-[var(--soul-accent)]"
              />
            </label>
          </div>

          {showLayerMetadata && (
            <div className="bg-[var(--soul-bg-raised)] border border-[var(--soul-line)] rounded-soul-lg p-3 shadow-soul-e3 text-[10px] space-y-1.5 max-w-[240px]">
              <div className="soul-micro text-[var(--soul-accent)]">MINE CRS & DATUM (R4)</div>
              <div><strong className="text-[var(--soul-fg-primary)]">Mine Grid:</strong> Pilbara Mine Grid 2026</div>
              <div><strong className="text-[var(--soul-fg-primary)]">Projected CRS:</strong> EPSG:28350 (MGA Zone 50)</div>
              <div><strong className="text-[var(--soul-fg-primary)]">Vertical Datum:</strong> AHD (Australian Height Datum)</div>
              <div><strong className="text-[var(--soul-fg-primary)]">DEM Resolution:</strong> 0.25m LiDAR Drone Surface</div>
            </div>
          )}
        </div>

        {/* Map Control Cluster (Bottom Right) */}
        <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-1.5">
          <button
            onClick={handleZoomIn}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-primary)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Zoom In"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-primary)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Zoom Out"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetBearing}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-accent)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Focus Selected Mining Rig"
          >
            <Crosshair className="w-4 h-4" />
          </button>
          <button
            onClick={handleFitAll}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-primary)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Fit Entire Open Pit"
          >
            <Navigation className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Soul Spatial Status Strip (28px) */}
      <div className="h-7 px-4 bg-[var(--soul-bg-base)] border-t border-[var(--soul-line)] flex items-center justify-between text-[10px] font-mono text-[var(--soul-fg-muted)] shrink-0 select-none">
        <div className="flex items-center gap-3">
          <span>CRS: <strong className="text-[var(--soul-fg-secondary)]">EPSG:28350 (MGA 50)</strong></span>
          <span>·</span>
          <span>
            COORD: <strong className="text-[var(--soul-fg-secondary)] tabular-nums">{Math.abs(cursorCoords.lat).toFixed(4)}°S {cursorCoords.lng.toFixed(4)}°E</strong>
          </span>
          <span>·</span>
          <span>ELEV: <strong className="text-[var(--soul-accent)]">RL +{selectedVehicle ? selectedVehicle.elevationM : 184.2}m AHD</strong></span>
        </div>

        <div className="flex items-center gap-3">
          <span>{vehicles.length} HEAVY TELEMETRY NODES</span>
          <span>·</span>
          <span className="text-[var(--soul-status-ok)] flex items-center gap-1 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--soul-status-ok)]" />
            PIT MESH CONNECTED
          </span>
        </div>
      </div>
    </div>
  );
};
