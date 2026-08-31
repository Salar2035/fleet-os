import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { 
  Layers, 
  Navigation, 
  Map as MapIcon, 
  Crosshair, 
  Users, 
  TrafficCone, 
  Plus, 
  Minus, 
  Compass, 
  Info,
  Maximize2,
  Table
} from 'lucide-react';
import { Vehicle, GeofenceZone } from '../../types/fleet';
import { getSoulStatus } from '../../utils/formatters';

interface FleetMapProps {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  selectedVehicleId: string | null;
  onSelectVehicle: (id: string) => void;
  geofences: GeofenceZone[];
  showGeofences: boolean;
  setShowGeofences: (val: boolean) => void;
  showTraffic: boolean;
  setShowTraffic: (val: boolean) => void;
  showWeather: boolean;
  setShowWeather: (val: boolean) => void;
  showPassengerStops: boolean;
  setShowPassengerStops: (val: boolean) => void;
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
  showGeofences,
  setShowGeofences,
  showTraffic,
  setShowTraffic,
  showPassengerStops,
  setShowPassengerStops,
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
  const passengerStopsLayerRef = useRef<L.LayerGroup | null>(null);

  const [cursorCoords, setCursorCoords] = useState<{ lat: number; lng: number }>({
    lat: 37.7749,
    lng: -122.4194
  });
  const [zoomLevel, setZoomLevel] = useState<number>(13);
  const [showLayerMetadata, setShowLayerMetadata] = useState<boolean>(false);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [37.7749, -122.4194],
      zoom: 13,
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
    passengerStopsLayerRef.current = L.layerGroup().addTo(map);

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

    let tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    let attribution = '&copy; OpenStreetMap &copy; CARTO';

    if (mapStyle === 'light') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
    } else if (mapStyle === 'satellite') {
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = '&copy; Esri, Maxar';
    } else if (mapStyle === 'street') {
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }

    const newTileLayer = L.tileLayer(tileUrl, {
      attribution,
      maxZoom: 19,
      subdomains: 'abcd',
      className: mapStyle === 'satellite' ? 'brightness-75' : '' // Dimmed satellite as per Soul §11.1
    }).addTo(mapInstanceRef.current);

    tileLayerRef.current = newTileLayer;
  }, [mapStyle]);

  // Render Geofences (Soul §11.2)
  useEffect(() => {
    if (!mapInstanceRef.current || !geofencesLayerRef.current) return;

    geofencesLayerRef.current.clearLayers();
    if (!showGeofences) return;

    geofences.forEach((geo) => {
      const polygon = L.polygon(geo.coordinates, {
        color: geo.color,
        fillColor: geo.color,
        fillOpacity: 0.12,
        weight: 1.5,
        dashArray: '4, 6'
      });

      polygon.bindTooltip(
        `<div class="text-[11px] font-bold text-[var(--soul-fg-primary)]">${geo.name}</div>
         <div class="soul-micro mt-0.5">${geo.vehiclesInsideCount} active units · EPSG:4326</div>`,
        { permanent: false, direction: 'center', className: 'soul-tooltip' }
      );

      geofencesLayerRef.current?.addLayer(polygon);
    });
  }, [geofences, showGeofences]);

  // Render Vehicle Markers with Soul Token Semantics
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    vehicles.forEach((vehicle) => {
      const isSelected = vehicle.id === selectedVehicleId;
      const statusInfo = getSoulStatus(vehicle.status);

      // Soul Semantics: Teal/Meridian for selection; Jade for Live; Amber for Warning
      let markerColor = statusInfo.colorVar;
      if (isSelected) markerColor = 'var(--soul-accent)';

      const customIcon = L.divIcon({
        className: 'soul-vehicle-marker',
        html: `
          <div class="relative flex items-center justify-center cursor-pointer transition-transform duration-200 ${
            isSelected ? 'scale-125 z-50' : 'hover:scale-110'
          }">
            <div 
              class="w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all shadow-soul-e2"
              style="
                background-color: var(--soul-bg-surface); 
                border-color: ${markerColor};
                transform: rotate(${vehicle.heading}deg);
              "
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${markerColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 19 21 12 17 5 21 12 2"></polygon>
              </svg>
            </div>
            <div 
              class="absolute -bottom-4 whitespace-nowrap px-1.5 py-0.2 rounded-soul-xs font-mono font-bold text-[9px] text-[var(--soul-fg-primary)] shadow-soul-e1 border border-[var(--soul-line)] pointer-events-none"
              style="background-color: var(--soul-bg-raised);"
            >
              ${vehicle.code}
            </div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([vehicle.lat, vehicle.lng], { icon: customIcon });

      marker.on('click', () => {
        onSelectVehicle(vehicle.id);
      });

      marker.bindTooltip(
        `<div class="text-[12px] font-bold text-[var(--soul-fg-primary)]">${vehicle.code} · ${vehicle.name}</div>
         <div class="text-[11px] text-[var(--soul-fg-secondary)] mt-0.5">Driver: <strong>${vehicle.driver.name}</strong></div>
         <div class="text-[10px] text-[var(--soul-accent)] font-mono mt-0.5 tabular-nums">${vehicle.speedKmh} km/h · ${vehicle.address}</div>
         ${vehicle.manifest.isCommunityTransport ? `<div class="text-[10px] text-[var(--soul-fg-muted)] mt-0.5 font-mono">👥 ${vehicle.manifest.currentCount}/${vehicle.manifest.maxCapacity} seats · ♿ ${vehicle.manifest.wheelchairsOnboard} WAV</div>` : ''}`,
        { direction: 'top', offset: [0, -18] }
      );

      markersLayerRef.current?.addLayer(marker);
    });

    // Render breadcrumb trajectory with Soul Accent
    if (routePolylineRef.current) {
      mapInstanceRef.current.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }

    if (selectedVehicle && selectedVehicle.routeHistory && selectedVehicle.routeHistory.length > 1) {
      const latlngs = selectedVehicle.routeHistory.map((p) => [p.lat, p.lng] as [number, number]);
      routePolylineRef.current = L.polyline(latlngs, {
        color: 'var(--soul-accent)',
        weight: 3,
        opacity: 0.85,
        dashArray: '3, 6',
      }).addTo(mapInstanceRef.current);
    }
  }, [vehicles, selectedVehicleId, selectedVehicle, onSelectVehicle]);

  // Render Passenger Stops along Route
  useEffect(() => {
    if (!mapInstanceRef.current || !passengerStopsLayerRef.current) return;
    passengerStopsLayerRef.current.clearLayers();

    if (!showPassengerStops || !selectedVehicle || !selectedVehicle.manifest?.isCommunityTransport) return;

    selectedVehicle.manifest.passengers.forEach((p, idx) => {
      const stopIcon = L.divIcon({
        className: 'soul-stop-marker',
        html: `
          <div class="w-5 h-5 rounded-full bg-[var(--soul-action-bg)] border border-white text-white flex items-center justify-center text-[9px] font-mono font-bold shadow-soul-e1">
            ${idx + 1}
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      const latOffset = (idx % 2 === 0 ? 0.003 : -0.003) * (idx + 1);
      const lngOffset = (idx % 2 === 0 ? -0.002 : 0.002) * (idx + 1);

      const stopMarker = L.marker([selectedVehicle.lat + latOffset, selectedVehicle.lng + lngOffset], {
        icon: stopIcon
      });

      stopMarker.bindPopup(
        `<div class="p-1 text-xs">
          <div class="font-bold text-[var(--soul-fg-primary)]">${p.name}</div>
          <div class="soul-micro text-[var(--soul-accent)] mt-0.5">PICKUP: ${p.pickupStop}</div>
          <div class="soul-micro text-[var(--soul-fg-secondary)]">DROPOFF: ${p.dropoffStop}</div>
          <div class="text-[10px] text-[var(--soul-fg-muted)] font-mono mt-1">Scheduled: ${p.scheduledPickup}</div>
        </div>`
      );

      passengerStopsLayerRef.current?.addLayer(stopMarker);
    });
  }, [selectedVehicle, showPassengerStops]);

  // Controls
  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleResetBearing = () => {
    if (selectedVehicle) {
      mapInstanceRef.current?.flyTo([selectedVehicle.lat, selectedVehicle.lng], 14);
    }
  };
  const handleFitAll = () => {
    if (!mapInstanceRef.current || vehicles.length === 0) return;
    const bounds = L.latLngBounds(vehicles.map((v) => [v.lat, v.lng]));
    mapInstanceRef.current.fitBounds(bounds, { padding: [60, 60] });
  };

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* 1. Map Canvas Area */}
      <div className="relative flex-1 w-full h-full">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Floating Layer Controls (Top Right, Soul §11.1 glass panel) */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          {/* Basemap Switcher */}
          <div className="bg-[var(--soul-bg-glass)] backdrop-blur-md border border-[var(--soul-line)] rounded-soul-lg p-1 shadow-soul-e2 flex items-center gap-1 text-[var(--soul-text-xs)]">
            {(['dark', 'light', 'satellite', 'street'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setMapStyle(st)}
                className={`px-2.5 py-1 rounded-soul-sm font-semibold capitalize transition ${
                  mapStyle === st
                    ? 'bg-[var(--soul-action-bg)] text-white shadow-soul-e1'
                    : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Layer Overlays Toggles */}
          <div className="bg-[var(--soul-bg-glass)] backdrop-blur-md border border-[var(--soul-line)] rounded-soul-lg p-2.5 shadow-soul-e2 space-y-1.5 text-[var(--soul-text-xs)]">
            <div className="flex items-center justify-between">
              <span className="soul-micro">MAP LAYERS</span>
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
                <Layers className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
                Geofence Hubs
              </span>
              <input
                type="checkbox"
                checked={showGeofences}
                onChange={(e) => setShowGeofences(e.target.checked)}
                className="accent-[var(--soul-accent)]"
              />
            </label>

            <label className="flex items-center justify-between gap-3 px-1 py-0.5 hover:bg-[var(--soul-bg-hover)] rounded-soul-xs cursor-pointer">
              <span className="text-[var(--soul-fg-secondary)] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[var(--soul-action-bg)]" />
                Passenger Stops
              </span>
              <input
                type="checkbox"
                checked={showPassengerStops}
                onChange={(e) => setShowPassengerStops(e.target.checked)}
                className="accent-[var(--soul-action-bg)]"
              />
            </label>

            <label className="flex items-center justify-between gap-3 px-1 py-0.5 hover:bg-[var(--soul-bg-hover)] rounded-soul-xs cursor-pointer">
              <span className="text-[var(--soul-fg-secondary)] flex items-center gap-1.5">
                <TrafficCone className="w-3.5 h-3.5 text-[var(--soul-status-warn)]" />
                Traffic Congestion
              </span>
              <input
                type="checkbox"
                checked={showTraffic}
                onChange={(e) => setShowTraffic(e.target.checked)}
                className="accent-[var(--soul-status-warn)]"
              />
            </label>
          </div>

          {/* Layer Metadata Popover (Rule R4) */}
          {showLayerMetadata && (
            <div className="bg-[var(--soul-bg-raised)] border border-[var(--soul-line)] rounded-soul-lg p-3 shadow-soul-e3 text-[10px] space-y-1.5 max-w-[220px]">
              <div className="soul-micro text-[var(--soul-accent)]">LAYER ATTRIBUTION (R4)</div>
              <div><strong className="text-[var(--soul-fg-primary)]">Source:</strong> Motive CAN-Bus Gateway</div>
              <div><strong className="text-[var(--soul-fg-primary)]">Vintage:</strong> Real-time (2s interval)</div>
              <div><strong className="text-[var(--soul-fg-primary)]">CRS:</strong> EPSG:4326 (WGS 84)</div>
              <div><strong className="text-[var(--soul-fg-primary)]">Geometry:</strong> Point (Vehicles) / MultiPolygon (Geofences)</div>
            </div>
          )}
        </div>

        {/* Map Control Cluster (Soul §11.4 - 36px square buttons at e2) */}
        <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-1.5">
          <button
            onClick={handleZoomIn}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-primary)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Zoom In (+)"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-primary)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Zoom Out (-)"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetBearing}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-accent)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Focus Selected Asset (F)"
          >
            <Crosshair className="w-4 h-4" />
          </button>
          <button
            onClick={handleFitAll}
            className="w-9 h-9 bg-[var(--soul-bg-raised)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-primary)] rounded-soul-sm shadow-soul-e2 flex items-center justify-center transition"
            title="Fit All Fleet Assets (0)"
          >
            <Navigation className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Map Status Strip (28px) - Soul §11.1 & §11.15 */}
      <div className="h-7 px-4 bg-[var(--soul-bg-base)] border-t border-[var(--soul-line)] flex items-center justify-between text-[10px] font-mono text-[var(--soul-fg-muted)] shrink-0 select-none">
        <div className="flex items-center gap-3">
          <span>CRS: <strong className="text-[var(--soul-fg-secondary)]">EPSG:4326</strong></span>
          <span>·</span>
          <span>
            COORD: <strong className="text-[var(--soul-fg-secondary)] tabular-nums">{cursorCoords.lat.toFixed(4)}°N {Math.abs(cursorCoords.lng).toFixed(4)}°W</strong>
          </span>
          <span>·</span>
          <span>SCALE: 1:25,000 (Z{zoomLevel})</span>
        </div>

        <div className="flex items-center gap-3">
          <span>{vehicles.length} TELEMATICS NODES</span>
          <span>·</span>
          <span className="text-[var(--soul-status-ok)] flex items-center gap-1 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--soul-status-ok)]" />
            SYNCHRONIZED
          </span>
        </div>
      </div>
    </div>
  );
};
