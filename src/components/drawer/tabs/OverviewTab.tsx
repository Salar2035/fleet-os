import React from 'react';
import { 
  Gauge, 
  BatteryCharging, 
  Fuel, 
  MapPin, 
  Compass, 
  Activity, 
  Thermometer, 
  Cpu, 
  Route, 
  Clock, 
  Lock, 
  Unlock, 
  PowerOff, 
  Volume2, 
  AlertTriangle 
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
    <div className="space-y-4 text-xs">
      {/* Remote Action Quick Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 shadow-inner">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
          <span>Remote Telematics Commands</span>
          <span className="text-[10px] text-emerald-400 font-mono">Encrypted Gateway Active</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {/* Remote Immobilizer / Disable Engine */}
          <button
            onClick={() => toggleImmobilizer(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2.5 rounded-lg border text-center transition-all ${
              vehicle.isImmobilized
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 shadow-lg shadow-rose-500/10'
                : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/60 text-slate-300'
            }`}
          >
            <PowerOff className="w-4 h-4 mb-1" />
            <span className="font-semibold text-[11px]">
              {vehicle.isImmobilized ? 'Engine Disabled' : 'Immobilize'}
            </span>
            <span className="text-[9px] text-slate-400">Anti-theft</span>
          </button>

          {/* Door Lock / Unlock */}
          <button
            onClick={() => toggleDoorLock(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2.5 rounded-lg border text-center transition-all ${
              vehicle.isDoorsLocked
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-400 shadow-lg shadow-blue-500/10'
                : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/60 text-slate-300'
            }`}
          >
            {vehicle.isDoorsLocked ? <Lock className="w-4 h-4 mb-1" /> : <Unlock className="w-4 h-4 mb-1" />}
            <span className="font-semibold text-[11px]">
              {vehicle.isDoorsLocked ? 'Doors Locked' : 'Doors Unlocked'}
            </span>
            <span className="text-[9px] text-slate-400">Cabin Security</span>
          </button>

          {/* Hazard Flashers */}
          <button
            onClick={() => toggleHazardFlashing(vehicle.id)}
            className={`flex flex-col items-center justify-center p-2.5 rounded-lg border text-center transition-all ${
              vehicle.isHazardFlashing
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-400 shadow-lg shadow-amber-500/10 animate-pulse'
                : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/60 text-slate-300'
            }`}
          >
            <AlertTriangle className="w-4 h-4 mb-1" />
            <span className="font-semibold text-[11px]">
              {vehicle.isHazardFlashing ? 'Hazards ON' : 'Flash Hazards'}
            </span>
            <span className="text-[9px] text-slate-400">Location Alert</span>
          </button>
        </div>
      </div>

      {/* Speed & Telemetry Gauges Card */}
      <div className="grid grid-cols-2 gap-3">
        {/* Speed Dial Card */}
        <div className="bg-slate-900/80 border border-slate-800/90 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5 font-medium">
              <Gauge className="w-3.5 h-3.5 text-blue-400" />
              Live Speed
            </span>
            <span className="text-[10px] uppercase font-bold text-slate-400">OBD-II CAN</span>
          </div>
          <div className="my-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight">
              {vehicle.speedKmh}
            </span>
            <span className="text-slate-400 font-semibold">km/h</span>
            <span className="text-[10px] text-slate-400 ml-auto font-mono">
              ({Math.round(vehicle.speedKmh * 0.621371)} mph)
            </span>
          </div>
          {/* Progress bar indication */}
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                vehicle.speedKmh > 80 ? 'bg-amber-500' : vehicle.speedKmh > 0 ? 'bg-emerald-500' : 'bg-slate-600'
              }`}
              style={{ width: `${Math.min(100, (vehicle.speedKmh / 120) * 100)}%` }}
            />
          </div>
        </div>

        {/* Fuel or EV Battery Card */}
        <div className="bg-slate-900/80 border border-slate-800/90 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5 font-medium">
              {vehicle.isElectric ? (
                <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Fuel className="w-3.5 h-3.5 text-amber-400" />
              )}
              {vehicle.isElectric ? 'Battery SOC' : 'Fuel Level'}
            </span>
            <span className="text-[10px] font-mono text-emerald-400">
              {vehicle.isElectric ? 'Lithium-Ion' : 'Diesel/Gas'}
            </span>
          </div>
          <div className="my-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight">
              {vehicle.isElectric ? vehicle.batterySocPct : vehicle.fuelLevelPct}%
            </span>
            <span className="text-slate-400 text-[10px] ml-auto">
              Est. range {vehicle.isElectric ? Math.round(vehicle.batterySocPct * 3.2) : Math.round(vehicle.fuelLevelPct * 5.4)} km
            </span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                (vehicle.isElectric ? vehicle.batterySocPct : vehicle.fuelLevelPct) < 20
                  ? 'bg-rose-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${vehicle.isElectric ? vehicle.batterySocPct : vehicle.fuelLevelPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Real-Time Telematics Metrics Grid */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 space-y-2.5">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Telemetry & Powertrain Status
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
            <div className="text-[10px] text-slate-400">Odometer</div>
            <div className="font-bold text-white font-mono">{vehicle.odometerKm.toLocaleString()} km</div>
          </div>
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
            <div className="text-[10px] text-slate-400">Engine RPM</div>
            <div className="font-bold text-white font-mono">{vehicle.engineRpm} RPM</div>
          </div>
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
            <div className="text-[10px] text-slate-400">Coolant Temp</div>
            <div className={`font-bold font-mono ${vehicle.diagnostics.coolantTempC > 100 ? 'text-rose-400' : 'text-slate-200'}`}>
              {vehicle.diagnostics.coolantTempC} °C
            </div>
          </div>
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
            <div className="text-[10px] text-slate-400">Heading</div>
            <div className="font-bold text-white font-mono flex items-center gap-1">
              <Compass className="w-3 h-3 text-blue-400" />
              {Math.round(vehicle.heading)}°
            </div>
          </div>
        </div>
      </div>

      {/* Geospatial Address & Geofence Status */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 space-y-2">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="text-[11px] font-medium text-slate-400">Current Street Location</div>
            <div className="font-semibold text-slate-100">{vehicle.address}</div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              Lat: {vehicle.lat.toFixed(5)}, Lng: {vehicle.lng.toFixed(5)} • Ping: {vehicle.lastPingTime}
            </div>
          </div>
        </div>

        {vehicle.geofenceZoneName && (
          <div className="mt-2 bg-blue-500/10 border border-blue-500/20 rounded-lg p-2 flex items-center justify-between text-[11px]">
            <span className="text-blue-300 font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Inside Geofence: <strong className="text-white">{vehicle.geofenceZoneName}</strong>
            </span>
            <span className="text-[10px] text-blue-400 font-mono">Boundary OK</span>
          </div>
        )}
      </div>

      {/* Assigned Route & Schedule */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Route className="w-3.5 h-3.5 text-emerald-400" />
            Active Route Assignment
          </span>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
            On Schedule
          </span>
        </div>
        <div className="text-slate-200 font-medium text-[13px]">{vehicle.assignedRouteName}</div>
        <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-slate-400 text-[11px]">
          <span>Next Stop: <strong>{vehicle.manifest.nextStop.name}</strong></span>
          <span className="text-cyan-400 font-bold font-mono">ETA {vehicle.manifest.nextStop.etaMinutes} mins</span>
        </div>
      </div>
    </div>
  );
};
