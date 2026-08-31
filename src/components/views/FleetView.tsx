import React, { useState } from 'react';
import { 
  Truck, 
  Users, 
  Activity, 
  ChevronRight, 
  SlidersHorizontal, 
  Accessibility, 
  AlertTriangle, 
  BatteryCharging, 
  Fuel, 
  Radio, 
  ChevronLeft, 
  Layers,
  Sparkles
} from 'lucide-react';
import { Vehicle, GeofenceZone } from '../../types/fleet';
import { getStatusBadge } from '../../utils/formatters';
import { FleetMap } from '../map/FleetMap';
import { VehicleDetailDrawer } from '../drawer/VehicleDetailDrawer';

interface FleetViewProps {
  vehicles: Vehicle[];
  filteredVehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  selectedVehicleId: string | null;
  setSelectedVehicleId: (id: string | null) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  typeFilter: string;
  setTypeFilter: (val: string) => void;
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
  toggleImmobilizer: (id: string) => void;
  toggleDoorLock: (id: string) => void;
  toggleHazardFlashing: (id: string) => void;
  updatePassengerStatus: (vehicleId: string, passengerId: string, newStatus: 'boarded' | 'scheduled' | 'dropped_off' | 'no_show') => void;
}

export const FleetView: React.FC<FleetViewProps> = ({
  vehicles,
  filteredVehicles,
  selectedVehicle,
  selectedVehicleId,
  setSelectedVehicleId,
  statusFilter,
  setStatusFilter,
  typeFilter,
  setTypeFilter,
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
  toggleImmobilizer,
  toggleDoorLock,
  toggleHazardFlashing,
  updatePassengerStatus
}) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(true);

  const handleSelectVehicle = (id: string) => {
    setSelectedVehicleId(id);
    setIsDrawerOpen(true);
  };

  return (
    <div className="relative w-full h-[calc(100vh-64px)] flex overflow-hidden">
      {/* Motive Left Collapsible Fleet Asset Tray */}
      <div
        className={`relative z-10 bg-[#0d1624]/95 backdrop-blur-md border-r border-slate-800 transition-all duration-300 flex flex-col ${
          isSidebarCollapsed ? 'w-14' : 'w-80 lg:w-96'
        }`}
      >
        {/* Sidebar Header & Collapse Toggle */}
        <div className="p-3 border-b border-slate-800 flex items-center justify-between">
          {!isSidebarCollapsed && (
            <div>
              <h2 className="font-bold text-sm text-white flex items-center gap-2">
                <span>Fleet Operational Units</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-mono font-bold">
                  {filteredVehicles.length}
                </span>
              </h2>
              <p className="text-[10px] text-slate-400">Real-time telematics dispatch queue</p>
            </div>
          )}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition mx-auto"
            title={isSidebarCollapsed ? "Expand Fleet List" : "Collapse Fleet List"}
          >
            {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Filter Quick Chips (When Expanded) */}
        {!isSidebarCollapsed && (
          <div className="p-3 border-b border-slate-800/80 space-y-2 bg-slate-900/60 text-xs">
            {/* Status Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px]">
              {[
                { id: 'all', label: 'All' },
                { id: 'driving', label: 'Driving' },
                { id: 'idling', label: 'Idle' },
                { id: 'parked', label: 'Parked' },
                { id: 'alert', label: 'Alert' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                    statusFilter === tab.id
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Type Filter Chips */}
            <div className="flex items-center gap-1.5 text-[10px]">
              {[
                { id: 'all', label: 'All Fleets' },
                { id: 'community', label: '👥 Community Shuttles' },
                { id: 'commercial', label: '🚚 Freight/Haul' },
                { id: 'medic', label: '🚑 Medic Rapid' },
              ].map((tf) => (
                <button
                  key={tf.id}
                  onClick={() => setTypeFilter(tf.id)}
                  className={`px-2 py-0.5 rounded transition ${
                    typeFilter === tf.id
                      ? 'bg-slate-700 text-cyan-300 font-bold border border-cyan-500/40'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  {tf.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Fleet Asset Scrollable List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {filteredVehicles.map((vehicle) => {
            const isSelected = vehicle.id === selectedVehicleId;
            const statusBadge = getStatusBadge(vehicle.status);
            const isCommunity = vehicle.manifest?.isCommunityTransport;
            const passCount = vehicle.manifest?.currentCount || 0;
            const maxCap = vehicle.manifest?.maxCapacity || 0;

            if (isSidebarCollapsed) {
              return (
                <button
                  key={vehicle.id}
                  onClick={() => handleSelectVehicle(vehicle.id)}
                  className={`w-full p-2.5 rounded-xl flex flex-col items-center justify-center transition ${
                    isSelected ? 'bg-blue-600/30 border border-blue-500 text-blue-400' : 'bg-slate-900/60 hover:bg-slate-800/80 text-slate-400'
                  }`}
                  title={`${vehicle.code} - ${vehicle.name}`}
                >
                  <div className={`w-2.5 h-2.5 rounded-full ${statusBadge.dot} mb-1`} />
                  <span className="text-[9px] font-mono font-bold">{vehicle.code.split('-')[1]}</span>
                </button>
              );
            }

            return (
              <div
                key={vehicle.id}
                onClick={() => handleSelectVehicle(vehicle.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-950/80 to-slate-900 border-blue-500/80 shadow-lg shadow-blue-500/10'
                    : 'bg-slate-900/70 hover:bg-slate-900 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Top Row: Code, Name, Status Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-xs font-mono">{vehicle.code}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${statusBadge.bg} ${statusBadge.text} ${statusBadge.border}`}>
                        {statusBadge.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 font-medium truncate max-w-[190px] mt-0.5">
                      {vehicle.name}
                    </p>
                  </div>

                  {/* Speed / Fuel */}
                  <div className="text-right">
                    <span className="font-mono text-xs font-bold text-white block">
                      {vehicle.speedKmh} <span className="text-[9px] text-slate-400 font-normal">km/h</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {vehicle.isElectric ? `🔋 ${vehicle.batterySocPct}%` : `⛽ ${vehicle.fuelLevelPct}%`}
                    </span>
                  </div>
                </div>

                {/* Driver and Location Sub-Row */}
                <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                  <div className="flex items-center gap-1.5 truncate">
                    <img
                      src={vehicle.driver.avatar}
                      alt={vehicle.driver.name}
                      className="w-4 h-4 rounded-full object-cover"
                    />
                    <span className="text-slate-300 font-medium truncate">{vehicle.driver.name}</span>
                  </div>

                  {/* Community Passenger Count Tag */}
                  {isCommunity && (
                    <div className="flex items-center gap-1 text-cyan-400 font-semibold bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">
                      <Users className="w-3 h-3" />
                      <span>{passCount}/{maxCap}</span>
                      {vehicle.manifest.wheelchairsOnboard > 0 && <span>♿</span>}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main 2D Leaflet Basemap Canvas */}
      <div className="flex-1 h-full relative">
        <FleetMap
          vehicles={filteredVehicles}
          selectedVehicle={selectedVehicle}
          selectedVehicleId={selectedVehicleId}
          onSelectVehicle={handleSelectVehicle}
          geofences={geofences}
          showGeofences={showGeofences}
          setShowGeofences={setShowGeofences}
          showTraffic={showTraffic}
          setShowTraffic={setShowTraffic}
          showWeather={showWeather}
          setShowWeather={setShowWeather}
          showPassengerStops={showPassengerStops}
          setShowPassengerStops={setShowPassengerStops}
          mapStyle={mapStyle}
          setMapStyle={setMapStyle}
          isDrawerOpen={isDrawerOpen}
        />

        {/* Detailed Left Slide Drawer */}
        <VehicleDetailDrawer
          vehicle={selectedVehicle}
          isOpen={isDrawerOpen && selectedVehicle !== null}
          onClose={() => setIsDrawerOpen(false)}
          toggleImmobilizer={toggleImmobilizer}
          toggleDoorLock={toggleDoorLock}
          toggleHazardFlashing={toggleHazardFlashing}
          updatePassengerStatus={updatePassengerStatus}
        />
      </div>
    </div>
  );
};
