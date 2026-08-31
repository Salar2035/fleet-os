import React, { useState } from 'react';
import { 
  Truck, 
  ChevronRight, 
  ChevronLeft, 
  Weight,
  Flame,
  Filter,
  Mountain,
  AlertTriangle
} from 'lucide-react';
import { Vehicle, GeofenceZone, CADAnnotation } from '../../types/fleet';
import { getSoulStatus } from '../../utils/formatters';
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
  cadAnnotations?: CADAnnotation[];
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
  updatePassengerStatus: (vehicleId: string, passengerId: string, newStatus: any) => void;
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
  cadAnnotations,
  showGeofences,
  setShowGeofences,
  showTraffic,
  setShowTraffic,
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
    <div className="relative w-full h-[calc(100vh-96px)] flex overflow-hidden bg-[var(--soul-bg-base)]">
      {/* Soul Sidebar / Heavy Mining Rig Queue */}
      <aside
        className={`relative z-10 bg-[var(--soul-bg-surface)] border-r border-[var(--soul-line)] transition-all duration-200 flex flex-col ${
          isSidebarCollapsed ? 'w-14' : 'w-72 lg:w-80'
        }`}
      >
        {/* Header */}
        <div className="p-3 border-b border-[var(--soul-line)] flex items-center justify-between">
          {!isSidebarCollapsed && (
            <div>
              <div className="soul-micro">PIT HEAVY MACHINERY</div>
              <h2 className="font-bold text-[var(--soul-text-base)] text-[var(--soul-fg-primary)] flex items-center gap-2">
                <span>Rigs & Haulers</span>
                <span className="soul-micro px-1.5 py-0.2 rounded-full bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] text-[var(--soul-fg-muted)] font-mono">
                  {filteredVehicles.length}
                </span>
              </h2>
            </div>
          )}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 rounded-soul-xs bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)] transition mx-auto"
            title={isSidebarCollapsed ? "Expand List" : "Collapse List"}
          >
            {isSidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Filter Quick Chips */}
        {!isSidebarCollapsed && (
          <div className="p-2.5 border-b border-[var(--soul-line-subtle)] space-y-2 bg-[var(--soul-bg-canvas)] text-[var(--soul-text-xs)]">
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {[
                { id: 'all', label: 'All' },
                { id: 'driving', label: 'Hauling' },
                { id: 'idling', label: 'Loading' },
                { id: 'alert', label: 'Advisory' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-soul-sm text-[11px] font-semibold transition ${
                    statusFilter === tab.id
                      ? 'bg-[var(--soul-action-bg)] text-white shadow-soul-e1'
                      : 'bg-[var(--soul-bg-surface)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)] border border-[var(--soul-line)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 text-[10px]">
              {[
                { id: 'all', label: 'All Equipment' },
                { id: 'hauler', label: '🚚 Haulers' },
                { id: 'excavator', label: '🚜 Shovels' },
                { id: 'drill', label: '⚡ Drills' },
              ].map((tf) => (
                <button
                  key={tf.id}
                  onClick={() => setTypeFilter(tf.id)}
                  className={`px-2 py-0.5 rounded-soul-xs transition ${
                    typeFilter === tf.id
                      ? 'bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] font-bold border border-[var(--soul-accent)]/30'
                      : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-secondary)]'
                  }`}
                >
                  {tf.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mining Rig Scrollable List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {filteredVehicles.map((vehicle) => {
            const isSelected = vehicle.id === selectedVehicleId;
            const statusInfo = getSoulStatus(vehicle.status);

            if (isSidebarCollapsed) {
              return (
                <button
                  key={vehicle.id}
                  onClick={() => handleSelectVehicle(vehicle.id)}
                  className={`w-full p-2 rounded-soul-sm flex flex-col items-center justify-center transition ${
                    isSelected
                      ? 'bg-[var(--soul-accent-quiet)] border border-[var(--soul-accent)] text-[var(--soul-accent)]'
                      : 'bg-[var(--soul-bg-canvas)] hover:bg-[var(--soul-bg-hover)] text-[var(--soul-fg-muted)]'
                  }`}
                  title={`${vehicle.code} - ${vehicle.name}`}
                >
                  <span className={`soul-status-dot ${statusInfo.dotClass} mb-1`} />
                  <span className="text-[9px] font-mono font-bold">{vehicle.code}</span>
                </button>
              );
            }

            return (
              <div
                key={vehicle.id}
                onClick={() => handleSelectVehicle(vehicle.id)}
                className={`p-2.5 rounded-soul-lg border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[var(--soul-bg-raised)] border-[var(--soul-accent)] shadow-soul-e2'
                    : 'bg-[var(--soul-bg-surface)] hover:bg-[var(--soul-bg-canvas)] border-[var(--soul-line)]'
                }`}
              >
                {/* Top Row */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-[var(--soul-fg-primary)] text-xs">{vehicle.code}</span>
                      <span
                        className="soul-micro px-1.5 py-0.2 rounded-soul-xs flex items-center gap-1 font-bold"
                        style={{ backgroundColor: statusInfo.bgVar, color: statusInfo.colorVar }}
                      >
                        <span className={`soul-status-dot ${statusInfo.dotClass}`} />
                        {statusInfo.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--soul-fg-secondary)] font-medium truncate max-w-[170px] mt-0.5">
                      {vehicle.name}
                    </p>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-xs font-bold text-[var(--soul-accent)] tabular-nums block">
                      RL +{vehicle.elevationM}m
                    </span>
                    <span className="text-[10px] text-[var(--soul-fg-muted)] tabular-nums">
                      {vehicle.speedKmh} km/h
                    </span>
                  </div>
                </div>

                {/* Sub Row: Payload & TKPH or Shovel/Drill Info */}
                <div className="mt-2 pt-1.5 border-t border-[var(--soul-line-subtle)] flex items-center justify-between text-[10px] text-[var(--soul-fg-muted)] font-mono">
                  <div className="flex items-center gap-1.5 truncate">
                    <img
                      src={vehicle.driver.avatar}
                      alt={vehicle.driver.name}
                      className="w-3.5 h-3.5 rounded-full object-cover"
                    />
                    <span className="text-[var(--soul-fg-secondary)] truncate font-sans">{vehicle.driver.name}</span>
                  </div>

                  {vehicle.sensors.payloadTonnes > 0 && (
                    <div className="flex items-center gap-1 text-[var(--soul-fg-primary)] font-bold">
                      <Weight className="w-2.5 h-2.5 text-[var(--soul-accent)]" />
                      <span className="tabular-nums">{vehicle.sensors.payloadTonnes}t</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main 2D/3D Geospatial Map Canvas */}
      <main className="flex-1 h-full relative">
        <FleetMap
          vehicles={filteredVehicles}
          selectedVehicle={selectedVehicle}
          selectedVehicleId={selectedVehicleId}
          onSelectVehicle={handleSelectVehicle}
          geofences={geofences}
          cadAnnotations={cadAnnotations}
          showGeofences={showGeofences}
          setShowGeofences={setShowGeofences}
          showTraffic={showTraffic}
          setShowTraffic={setShowTraffic}
          mapStyle={mapStyle}
          setMapStyle={setMapStyle}
          isDrawerOpen={isDrawerOpen}
        />

        {/* Detailed Left Drawer */}
        <VehicleDetailDrawer
          vehicle={selectedVehicle}
          isOpen={isDrawerOpen && selectedVehicle !== null}
          onClose={() => setIsDrawerOpen(false)}
          toggleImmobilizer={toggleImmobilizer}
          toggleDoorLock={toggleDoorLock}
          toggleHazardFlashing={toggleHazardFlashing}
          updatePassengerStatus={updatePassengerStatus}
        />
      </main>
    </div>
  );
};
