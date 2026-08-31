import React from 'react';
import { 
  Gauge, 
  MapPin, 
  Compass, 
  Activity, 
  PowerOff, 
  Lock, 
  Unlock, 
  AlertTriangle, 
  Route,
  Flame,
  Weight,
  Layers,
  Zap,
  Wifi,
  Radio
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
  const sensors = vehicle.sensors;
  const payloadPct = Math.round((sensors.payloadTonnes / sensors.maxPayloadTonnes) * 100) || 0;
  const tkphPct = Math.round((sensors.tkphTireRating / sensors.maxTkph) * 100) || 0;

  return (
    <div className="space-y-4 text-[var(--soul-text-xs)]">
      {/* 1. Mining Cycle Phase Ribbon */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 shadow-soul-e1 space-y-2">
        <div className="flex items-center justify-between">
          <span className="soul-micro">ACTIVE HAUL CYCLE PHASE</span>
          <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] font-bold">
            {vehicle.cyclePhase.toUpperCase()}
          </span>
        </div>

        {/* Phase Timeline */}
        <div className="grid grid-cols-4 gap-1 pt-1 font-mono text-[9px]">
          {['Loading', 'Hauling (Loaded)', 'Crusher Dump', 'Return (Empty)'].map((phase, idx) => {
            const isCurrent = vehicle.cyclePhase.includes(phase.split(' ')[0]);
            return (
              <div
                key={idx}
                className={`p-1.5 rounded-soul-xs text-center border transition ${
                  isCurrent
                    ? 'bg-[var(--soul-action-bg)] text-white font-bold border-[var(--soul-action-bg)] shadow-soul-e1'
                    : 'bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] border-[var(--soul-line-subtle)]'
                }`}
              >
                {phase}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Payload & TKPH Tire Rating Gauges (Rule R3: Units & Basis) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Payload Tonnes */}
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex flex-col justify-between shadow-soul-e1">
          <div className="flex items-center justify-between text-[var(--soul-fg-muted)]">
            <span className="soul-micro flex items-center gap-1">
              <Weight className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
              PAYLOAD WEIGHT
            </span>
            <span className="soul-micro">STRUT CAN-BUS</span>
          </div>
          <div className="my-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums tracking-tight">
              {sensors.payloadTonnes}
            </span>
            <span className="text-[var(--soul-fg-muted)] font-mono text-xs">tonnes</span>
            <span className="soul-micro ml-auto tabular-nums">
              / {sensors.maxPayloadTonnes}t MAX
            </span>
          </div>
          <div className="w-full bg-[var(--soul-bg-sunken)] h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${payloadPct > 100 ? 'bg-[var(--soul-status-alert)]' : 'bg-[var(--soul-accent)]'}`}
              style={{ width: `${Math.min(100, payloadPct)}%` }}
            />
          </div>
        </div>

        {/* TKPH Tire Thermal Rating */}
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex flex-col justify-between shadow-soul-e1">
          <div className="flex items-center justify-between text-[var(--soul-fg-muted)]">
            <span className="soul-micro flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[var(--soul-status-warn)]" />
              TKPH TIRE RATING
            </span>
            <span className="soul-modelled-badge">THERMAL</span>
          </div>
          <div className="my-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums tracking-tight">
              {sensors.tkphTireRating}
            </span>
            <span className="text-[var(--soul-fg-muted)] font-mono text-xs">TKPH</span>
            <span className="soul-micro ml-auto tabular-nums">
              / {sensors.maxTkph} LIMIT
            </span>
          </div>
          <div className="w-full bg-[var(--soul-bg-sunken)] h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${tkphPct > 90 ? 'bg-[var(--soul-status-alert)]' : 'bg-[var(--soul-status-warn)]'}`}
              style={{ width: `${Math.min(100, tkphPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Powertrain & Hydraulic Telemetry Matrix */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 space-y-2 shadow-soul-e1">
        <div className="soul-micro">HEAVY RIG POWERTRAIN & HYDRAULICS</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px]">
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">PIT ELEVATION</div>
            <div className="font-bold text-[var(--soul-accent)] tabular-nums">RL +{vehicle.elevationM}m</div>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">ROAD GRADE</div>
            <div className={`font-bold tabular-nums ${vehicle.haulRoadGradePct > 8 ? 'text-[var(--soul-status-warn)]' : 'text-[var(--soul-fg-primary)]'}`}>
              {vehicle.haulRoadGradePct > 0 ? `+${vehicle.haulRoadGradePct}%` : `${vehicle.haulRoadGradePct}%`}
            </div>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">HYD PRESSURE</div>
            <div className="font-bold text-[var(--soul-fg-primary)] tabular-nums">{sensors.hydraulicPressurePsi} PSI</div>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <div className="soul-micro">FUEL BURN RATE</div>
            <div className="font-bold text-[var(--soul-status-warn)] tabular-nums">{sensors.fuelBurnRateLph} L/h</div>
          </div>
        </div>
      </div>

      {/* 4. Remote Encrypted Telematics Commands */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 shadow-soul-e1">
        <div className="flex items-center justify-between mb-2">
          <span className="soul-micro">TELE-REMOTE RIG CONTROL</span>
          <span className="soul-micro text-[var(--soul-status-ok)]">PIT MESH VERIFIED</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => toggleImmobilizer(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2 rounded-soul-sm border text-center transition ${
              vehicle.isImmobilized
                ? 'bg-[var(--soul-status-alert-bg)] border-[var(--soul-status-alert)] text-[var(--soul-status-alert)]'
                : 'bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border-[var(--soul-line)] text-[var(--soul-fg-secondary)]'
            }`}
          >
            <PowerOff className="w-4 h-4 mb-1" />
            <span className="font-semibold text-[11px]">
              {vehicle.isImmobilized ? 'E-STOP Active' : 'Remote E-STOP'}
            </span>
          </button>

          <button
            onClick={() => toggleDoorLock(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2 rounded-soul-sm border text-center transition ${
              vehicle.isDoorsLocked
                ? 'bg-[var(--soul-action-bg)]/20 border-[var(--soul-action-bg)] text-[var(--soul-action-bg)]'
                : 'bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border-[var(--soul-line)] text-[var(--soul-fg-secondary)]'
            }`}
          >
            {vehicle.isDoorsLocked ? <Lock className="w-4 h-4 mb-1" /> : <Unlock className="w-4 h-4 mb-1" />}
            <span className="font-semibold text-[11px]">
              {vehicle.isDoorsLocked ? 'Cab Locked' : 'Cab Unlocked'}
            </span>
          </button>

          <button
            onClick={() => toggleHazardFlashing(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2 rounded-soul-sm border text-center transition ${
              vehicle.isHazardFlashing
                ? 'bg-[var(--soul-status-warn-bg)] border-[var(--soul-status-warn)] text-[var(--soul-status-warn)] animate-pulse'
                : 'bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border-[var(--soul-line)] text-[var(--soul-fg-secondary)]'
            }`}
          >
            <AlertTriangle className="w-4 h-4 mb-1" />
            <span className="font-semibold text-[11px]">
              {vehicle.isHazardFlashing ? 'Beacons ON' : 'Flash Beacons'}
            </span>
          </button>
        </div>
      </div>

      {/* 5. Pit Bench Location & Offline Store-and-Forward Queue */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 space-y-2 shadow-soul-e1">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-[var(--soul-accent)] shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="soul-micro">PIT BENCH & HAUL CORRIDOR</div>
            <div className="font-semibold text-[var(--soul-fg-primary)]">{vehicle.address}</div>
            <div className="soul-micro text-[var(--soul-fg-muted)] mt-0.5 font-mono tabular-nums">
              DESTINATION: {vehicle.destinationZone} · TONNES TODAY: {vehicle.tonnesMovedToday.toLocaleString()}t
            </div>
          </div>
        </div>

        {/* Offline Buffer Status */}
        <div className="mt-2 pt-2 border-t border-[var(--soul-line-subtle)] flex items-center justify-between text-xs font-mono">
          <span className="flex items-center gap-1.5 text-[var(--soul-fg-muted)]">
            <Wifi className="w-3.5 h-3.5 text-[var(--soul-status-ok)]" />
            PWA STORE-AND-FORWARD:
          </span>
          <span className="text-[var(--soul-status-ok)] font-bold">
            {vehicle.offlineBufferPacketCount === 0 ? '0 PACKETS (LIVE SYNC)' : `${vehicle.offlineBufferPacketCount} BUFFERED`}
          </span>
        </div>
      </div>
    </div>
  );
};
