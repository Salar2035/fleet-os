import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { 
  Layers, 
  Navigation, 
  Map as MapIcon, 
  Eye, 
  EyeOff, 
  Crosshair, 
  Zap, 
  Users, 
  ShieldAlert, 
  CloudRain, 
  TrafficCone 
} from 'lucide-react';
import { Vehicle, GeofenceZone } from '../../types/fleet';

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
  showWeather,
  setShowWeather,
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

  // Initialize map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [37.7749, -122.4194],
      zoom: 13,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    geofencesLayerRef.current = L.layerGroup().addTo(map);
    passengerStopsLayerRef.current = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer based on mapStyle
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
      attribution = '&copy; Esri, Maxar, Earthstar Geographics';
    } else if (mapStyle === 'street') {
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }

    const newTileLayer = L.tileLayer(tileUrl, {
      attribution,
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(mapInstanceRef.current);

    tileLayerRef.current = newTileLayer;
  }, [mapStyle]);

  // Render Geofences
  useEffect(() => {
    if (!mapInstanceRef.current || !geofencesLayerRef.current) return;

    geofencesLayerRef.current.clearLayers();
    if (!showGeofences) return;

    geofences.forEach((geo) => {
      const polygon = L.polygon(geo.coordinates, {
        color: geo.color,
        fillColor: geo.color,
        fillOpacity: 0.15,
        weight: 2,
        dashArray: '4, 6'
      });

      polygon.bindTooltip(
        `<div class="text-xs font-bold text-slate-100">${geo.name}</div>
         <div class="text-[10px] text-slate-300">${geo.vehiclesInsideCount} active fleet units inside</div>`,
        { permanent: false, direction: 'center', className: 'bg-slate-900 border border-slate-700' }
      );

      geofencesLayerRef.current?.addLayer(polygon);
    });
  }, [geofences, showGeofences]);

  // Render Vehicle Markers & Selected Route Breadcrumbs
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    vehicles.forEach((vehicle) => {
      const isSelected = vehicle.id === selectedVehicleId;
      const isAlert = vehicle.status === 'alert';
      const isDriving = vehicle.status === 'driving';

      // Status color
      let iconColor = '#10B981'; // Green driving
      if (vehicle.status === 'idling') iconColor = '#F59E0B'; // Amber
      else if (vehicle.status === 'parked') iconColor = '#3B82F6'; // Blue
      else if (vehicle.status === 'alert') iconColor = '#EF4444'; // Red alert

      // Custom SVG Marker with dynamic rotation
      const customIcon = L.divIcon({
        className: 'custom-vehicle-marker',
        html: `
          <div class="relative flex items-center justify-center cursor-pointer transition-transform duration-300 ${
            isSelected ? 'scale-125 z-50' : 'hover:scale-110'
          }">
            ${
              isDriving || isAlert
                ? `<div class="absolute -inset-1.5 rounded-full ${
                    isAlert ? 'bg-rose-500/40 animate-ping' : 'bg-emerald-500/30 animate-pulse'
                  }"></div>`
                : ''
            }
            <div 
              class="w-10 h-10 rounded-full flex items-center justify-center shadow-2xl border-2 transition-all"
              style="
                background-color: #0f172a; 
                border-color: ${isSelected ? '#60A5FA' : iconColor};
                box-shadow: 0 0 16px ${isSelected ? '#3B82F6' : iconColor}88;
                transform: rotate(${vehicle.heading}deg);
              "
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 19 21 12 17 5 21 12 2"></polygon>
              </svg>
            </div>
            <div class="absolute -bottom-5 whitespace-nowrap px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-[10px] font-bold text-white font-mono shadow-md pointer-events-none">
              ${vehicle.code}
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
        `<div class="text-xs font-bold text-white">${vehicle.code} • ${vehicle.name}</div>
         <div class="text-[11px] text-slate-300 mt-0.5">Driver: <strong>${vehicle.driver.name}</strong></div>
         <div class="text-[10px] text-emerald-400 font-mono mt-0.5">${vehicle.speedKmh} km/h • ${vehicle.address}</div>
         ${vehicle.manifest.isCommunityTransport ? `<div class="text-[10px] text-cyan-300 mt-0.5">👥 ${vehicle.manifest.currentCount}/${vehicle.manifest.maxCapacity} passengers onboard</div>` : ''}`,
        { direction: 'top', offset: [0, -20] }
      );

      markersLayerRef.current?.addLayer(marker);
    });

    // Render historical breadcrumb trajectory for the selected vehicle
    if (routePolylineRef.current) {
      mapInstanceRef.current.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }

    if (selectedVehicle && selectedVehicle.routeHistory && selectedVehicle.routeHistory.length > 1) {
      const latlngs = selectedVehicle.routeHistory.map((p) => [p.lat, p.lng] as [number, number]);
      routePolylineRef.current = L.polyline(latlngs, {
        color: '#38BDF8',
        weight: 4,
        opacity: 0.8,
        dashArray: '2, 6',
      }).addTo(mapInstanceRef.current);
    }
  }, [vehicles, selectedVehicleId, selectedVehicle, onSelectVehicle]);

  // Render Passenger Scheduled Stops along route
  useEffect(() => {
    if (!mapInstanceRef.current || !passengerStopsLayerRef.current) return;
    passengerStopsLayerRef.current.clearLayers();

    if (!showPassengerStops || !selectedVehicle || !selectedVehicle.manifest?.isCommunityTransport) return;

    selectedVehicle.manifest.passengers.forEach((p, idx) => {
      // Create scheduled stop marker
      const stopIcon = L.divIcon({
        className: 'passenger-stop-icon',
        html: `
          <div class="w-6 h-6 rounded-full bg-cyan-600 border-2 border-white text-white flex items-center justify-center text-[10px] font-bold shadow-lg">
            ${idx + 1}
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      // Estimated point offset around route for demo visual
      const latOffset = (idx % 2 === 0 ? 0.004 : -0.004) * (idx + 1);
      const lngOffset = (idx % 2 === 0 ? -0.003 : 0.003) * (idx + 1);

      const stopMarker = L.marker([selectedVehicle.lat + latOffset, selectedVehicle.lng + lngOffset], {
        icon: stopIcon
      });

      stopMarker.bindPopup(
        `<div class="text-xs p-1">
          <div class="font-bold text-white">${p.name}</div>
          <div class="text-[10px] text-cyan-300 mt-1">Pickup: ${p.pickupStop}</div>
          <div class="text-[10px] text-blue-300">Dropoff: ${p.dropoffStop}</div>
          <div class="text-[10px] text-slate-400 mt-1">Scheduled: ${p.scheduledPickup}</div>
          ${p.requiresWheelchair ? '<div class="text-[9px] text-amber-400 font-bold mt-1">♿ Requires Wheelchair Assist</div>' : ''}
        </div>`
      );

      passengerStopsLayerRef.current?.addLayer(stopMarker);
    });
  }, [selectedVehicle, showPassengerStops]);

  // Recenter map on selected vehicle
  const handleRecenterSelected = () => {
    if (!mapInstanceRef.current || !selectedVehicle) return;
    mapInstanceRef.current.flyTo([selectedVehicle.lat, selectedVehicle.lng], 15, {
      duration: 1.2
    });
  };

  // Fit all fleet assets
  const handleFitAllFleet = () => {
    if (!mapInstanceRef.current || vehicles.length === 0) return;
    const bounds = L.latLngBounds(vehicles.map((v) => [v.lat, v.lng]));
    mapInstanceRef.current.fitBounds(bounds, { padding: [80, 80] });
  };

  return (
    <div className="relative w-full h-full">
      {/* 2D Basemap Canvas */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Floating Basemap & Tactical Layer Selector (Top Right) */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        {/* Basemap Style Switcher */}
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-1.5 shadow-2xl flex items-center gap-1">
          <button
            onClick={() => setMapStyle('dark')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              mapStyle === 'dark' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Tactical Dark
          </button>
          <button
            onClick={() => setMapStyle('light')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              mapStyle === 'light' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Light
          </button>
          <button
            onClick={() => setMapStyle('satellite')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              mapStyle === 'satellite' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Satellite
          </button>
          <button
            onClick={() => setMapStyle('street')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              mapStyle === 'street' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Street
          </button>
        </div>

        {/* Telemetry Layer Overlays Toggle */}
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-2 shadow-2xl space-y-1.5 text-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-1">
            Map Overlays
          </div>

          <label className="flex items-center justify-between gap-3 px-1 py-1 hover:bg-slate-800/60 rounded cursor-pointer">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              Geofence Hubs
            </span>
            <input
              type="checkbox"
              checked={showGeofences}
              onChange={(e) => setShowGeofences(e.target.checked)}
              className="accent-blue-600 rounded"
            />
          </label>

          <label className="flex items-center justify-between gap-3 px-1 py-1 hover:bg-slate-800/60 rounded cursor-pointer">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              Passenger Stops
            </span>
            <input
              type="checkbox"
              checked={showPassengerStops}
              onChange={(e) => setShowPassengerStops(e.target.checked)}
              className="accent-cyan-500 rounded"
            />
          </label>

          <label className="flex items-center justify-between gap-3 px-1 py-1 hover:bg-slate-800/60 rounded cursor-pointer">
            <span className="flex items-center gap-1.5 text-slate-300">
              <TrafficCone className="w-3.5 h-3.5 text-amber-400" />
              Live Traffic Congestion
            </span>
            <input
              type="checkbox"
              checked={showTraffic}
              onChange={(e) => setShowTraffic(e.target.checked)}
              className="accent-amber-500 rounded"
            />
          </label>
        </div>
      </div>

      {/* Floating Map Navigation Tools (Bottom Right above zoom) */}
      <div className="absolute bottom-24 right-4 z-10 flex flex-col gap-2">
        {selectedVehicle && (
          <button
            onClick={handleRecenterSelected}
            className="p-3 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-blue-400 rounded-xl shadow-xl transition flex items-center justify-center"
            title="Focus on Selected Vehicle"
          >
            <Crosshair className="w-5 h-5" />
          </button>
        )}
        <button
          onClick={handleFitAllFleet}
          className="p-3 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-xl shadow-xl transition flex items-center justify-center"
          title="Fit All Fleet Assets"
        >
          <Navigation className="w-5 h-5" />
        </button>
      </div>

      {/* Simulated Live Weather / Traffic Banner if enabled */}
      {showTraffic && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-slate-950/80 backdrop-blur-md border border-amber-500/30 rounded-full px-4 py-1.5 shadow-2xl flex items-center gap-2 text-xs text-amber-300">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span>Live Corridor Alert: Moderate traffic delay along Market St & I-880 N (+4 mins)</span>
        </div>
      )}
    </div>
  );
};
