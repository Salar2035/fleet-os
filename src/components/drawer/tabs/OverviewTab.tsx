import React from 'react';
import { 
  Gauge, 
  BatteryCharging, 
  Fuel, 
  MapPin, 
  Compass, 
  Activity, 
  PowerOff, 
  Lock, 
  Unlock, 
  AlertTriangle, 
  Route 
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';

interface OverviewTabProps {
  vehicle: Vehicle;
  toggleImmobilizer: (id: string) => void;
  toggleDoorLock: (id: string) => void;
  toggleHazardFlashing: (id: string) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  vehicle,
  toggleImmobilizer,
  toggleDoorLock,
  toggleHazardFlashing
}) => {
  return (
    <div className="space-y-4 text-[var(--soul-text-xs)]">
      {/* 1. Remote Encrypted Telematics Commands */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 shadow-soul-e1">
        <div className="flex items-center justify-between mb-2">
          <span className="soul-micro">REMOTE CAN-BUS GATEWAY</span>
          <span className="soul-micro text-[var(--soul-status-ok)]">ENCRYPTED 256-BIT</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {/* Immobilizer */}
          <button
            onClick={() => toggleImmobilizer(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2.5 rounded-soul-sm border text-center transition ${
              vehicle.isImmobilized
                ? 'bg-[var(--soul-status-alert-bg)] border-[var(--soul-status-alert)] text-[var(--soul-status-alert)]'
                : 'bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border-[var(--soul-line)] text-[var(--soul-fg-secondary)]'
            }`}
          >
            <PowerOff className="w-4 h-4 mb-1" />
            <span className="font-semibold text-[11px]">
              {vehicle.isImmobilized ? 'Disabled' : 'Immobilize'}
            </span>
            <span className="soul-micro text-[9px] mt-0.5">Anti-Theft</span>
          </button>

          {/* Door Lock */}
          <button
            onClick={() => toggleDoorLock(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2.5 rounded-soul-sm border text-center transition ${
              vehicle.isDoorsLocked
                ? 'bg-[var(--soul-action-bg)]/20 border-[var(--soul-action-bg)] text-[var(--soul-action-bg)]'
                : 'bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border-[var(--soul-line)] text-[var(--soul-fg-secondary)]'
            }`}
          >
            {vehicle.isDoorsLocked ? <Lock className="w-4 h-4 mb-1" /> : <Unlock className="w-4 h-4 mb-1" />}
            <span className="font-semibold text-[11px]">
              {vehicle.isDoorsLocked ? 'Locked' : 'Unlocked'}
            </span>
            <span className="soul-micro text-[9px] mt-0.5">Cabin Sec</span>
          </button>

          {/* Hazard Flash */}
          <button
            onClick={() => toggleHazardFlashing(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2.5 rounded-soul-sm border text-center transition ${
              vehicle.isHazardFlashing
                ? 'bg-[var(--soul-status-warn-bg)] border-[var(--soul-status-warn)] text-[var(--soul-status-warn)] animate-pulse'
                : 'bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border-[var(--soul-line)] text-[var(--soul-fg-secondary)]'
            }`}
          >
            <AlertTriangle className="w-4 h-4 mb-1" />
            <span className="font-semibold text-[11px]">
              {vehicle.isHazardFlashing ? 'Hazards ON' : 'Flash'}
            </span>
            <span className="soul-micro text-[9px] mt-0.5">Alert</span>
          </button>
        </div>
      </div>

      {/* 2. Speed & Energy Gauges (R3: Unit & Basis) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Speed */}
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex flex-col justify-between shadow-soul-e1">
          <div className="flex items-center justify-between text-[var(--soul-fg-muted)]">
            <span className="soul-micro flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
              LIVE SPEED
            </span>
            <span className="soul-micro">CAN-BUS</span>
          </div>
          <div className="my-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums tracking-tight">
              {vehicle.speedKmh}
            </span>
            <span className="text-[var(--soul-fg-muted)] font-mono text-xs">km/h</span>
            <span className="soul-micro ml-auto">
              ({Math.round(vehicle.speedKmh * 0.621371)} MPH)
            </span>
          </div>
          <div className="w-full bg-[var(--soul-bg-sunken)] h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--soul-action-bg)] transition-all duration-300"
              style={{ width: `${Math.min(100, (vehicle.speedKmh / 120) * 100)}%` }}
            />
          </div>
        </div>

        {/* Fuel / Battery */}
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex flex-col justify-between shadow-soul-e1">
          <div className="flex items-center justify-between text-[var(--soul-fg-muted)]">
            <span className="soul-micro flex items-center gap-1">
              {vehicle.isElectric ? <BatteryCharging className="w-3.5 h-3.5 text-[var(--soul-status-ok)]" /> : <Fuel className="w-3.5 h-3.5 text-[var(--soul-status-warn)]" />}
              {vehicle.isElectric ? 'BATTERY SOC' : 'FUEL TANK'}
            </span>
            <span className="soul-modelled-badge">MODELLED</span>
          </div>
          <div className="my-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums tracking-tight">
              {vehicle.isElectric ? vehicle.batterySocPct : vehicle.fuelLevelPct}%
            </span>
            <span className="text-[var(--soul-fg-muted)] font-mono text-[10px] ml-auto">
              Est. {vehicle.isElectric ? Math.round(vehicle.batterySocPct * 3.2) : Math.round(vehicle.fuelLevelPct * 5.4)} km
            </span>
          </div>
          <div className="w-full bg-[var(--soul-bg-sunken)] h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                (vehicle.isElectric ? vehicle.batterySocPct : vehicle.fuelLevelPct) < 20
                  ? 'bg-[var(--soul-status-alert)]'
                  : 'bg-[var(--soul-status-ok)]'
              }`}
              style={{ width: `${vehicle.isElectric ? vehicle.batterySocPct : vehicle.fuelLevelPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Telemetry Metrics Matrix (Soul §10.4 Stat Tiles) */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 space-y-2">
        <div className="soul-micro">POWERTRAIN TELEMETRY</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">ODOMETER</div>
            <div className="font-bold text-[var(--soul-fg-primary)] font-mono tabular-nums">{vehicle.odometerKm.toLocaleString()} km</div>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">ENGINE RPM</div>
            <div className="font-bold text-[var(--soul-fg-primary)] font-mono tabular-nums">{vehicle.engineRpm} RPM</div>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">COOLANT TEMP</div>
            <div className={`font-bold font-mono tabular-nums ${vehicle.diagnostics.coolantTempC > 100 ? 'text-[var(--soul-status-alert)]' : 'text-[var(--soul-fg-primary)]'}`}>
              {vehicle.diagnostics.coolantTempC} °C
            </div>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">BEARING</div>
            <div className="font-bold text-[var(--soul-fg-primary)] font-mono tabular-nums flex items-center gap-1">
              <Compass className="w-3 h-3 text-[var(--soul-accent)]" />
              {Math.round(vehicle.heading)}°
            </div>
          </div>
        </div>
      </div>

      {/* 4. Street Address & Geofence Status */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 space-y-2">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-[var(--soul-accent)] shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="soul-micro">STREET LOCATION</div>
            <div className="font-semibold text-[var(--soul-fg-primary)]">{vehicle.address}</div>
            <div className="soul-micro text-[var(--soul-fg-muted)] mt-0.5 font-mono tabular-nums">
              LAT {vehicle.lat.toFixed(5)} · LNG {vehicle.lng.toFixed(5)} · SLA: {vehicle.lastPingTime}
            </div>
          </div>
        </div>

        {vehicle.geofenceZoneName && (
          <div className="mt-2 bg-[var(--soul-accent-quiet)] border border-[var(--soul-accent)]/30 rounded-soul-sm p-2 flex items-center justify-between text-xs">
            <span className="text-[var(--soul-accent)] font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--soul-accent)]" />
              Inside Geofence: <strong>{vehicle.geofenceZoneName}</strong>
            </span>
            <span className="soul-micro text-[var(--soul-accent)]">BOUNDARY OK</span>
          </div>
        )}
      </div>

      {/* 5. Assigned Route Assignment */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="soul-micro flex items-center gap-1">
            <Route className="w-3.5 h-3.5 text-[var(--soul-status-ok)]" />
            ACTIVE ROUTE
          </span>
          <span className="soul-micro text-[var(--soul-status-ok)] bg-[var(--soul-status-ok-bg)] px-1.5 py-0.5 rounded-soul-xs border border-[var(--soul-status-ok)]/30 font-bold">
            ON SCHEDULE
          </span>
        </div>
        <div className="text-[var(--soul-fg-primary)] font-medium text-xs">{vehicle.assignedRouteName}</div>
        <div className="mt-2 pt-2 border-t border-[var(--soul-line-subtle)] flex items-center justify-between text-[11px]">
          <span className="text-[var(--soul-fg-secondary)]">Next Stop: <strong className="text-[var(--soul-fg-primary)]">{vehicle.manifest.nextStop.name}</strong></span>
          <span className="text-[var(--soul-accent)] font-mono font-bold tabular-nums">ETA {vehicle.manifest.nextStop.etaMinutes} min</span>
        </div>
      </div>
    </div>
  );
};
