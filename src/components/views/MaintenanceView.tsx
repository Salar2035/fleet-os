import React, { useState } from 'react';
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle2, 
  Disc, 
  Gauge, 
  Calendar, 
  Plus, 
  Search, 
  Truck, 
  Filter, 
  BatteryCharging, 
  Cpu,
  Layers
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface MaintenanceViewProps {
  vehicles: Vehicle[];
  onSelectVehicle: (id: string) => void;
}

export const MaintenanceView: React.FC<MaintenanceViewProps> = ({ vehicles, onSelectVehicle }) => {
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  // Aggregate DTCs
  const allDtcItems = vehicles.flatMap((v) =>
    v.diagnostics.dtcCodes.map((dtc) => ({
      ...dtc,
      vehicleId: v.id,
      vehicleCode: v.code,
      vehicleName: v.name,
      driverName: v.driver.name
    }))
  );

  return (
    <div className="w-full h-[calc(100vh-64px)] overflow-y-auto p-6 bg-[#0b1320] text-slate-100 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <Wrench className="w-7 h-7 text-blue-500" />
              Preventative Maintenance & OBD-II Telematics
            </h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
              Proactive CAN-Bus Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Detect fault codes before breakdowns occur, automate work orders, and control maintenance lifecycle spend.
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/30 transition">
          <Plus className="w-4 h-4" />
          Create Service Work Order
        </button>
      </div>

      {/* Diagnostics KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Active Fault Codes (DTC)</div>
            <div className="text-2xl font-extrabold text-rose-400 font-mono mt-1">
              {allDtcItems.length} Faults Active
            </div>
            <div className="text-[10px] text-rose-400 mt-1">1 Critical Wheel Speed, 1 Thermostat</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Fleet Engine Health Avg</div>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">93.8%</div>
            <div className="text-[10px] text-emerald-400 mt-1">5 of 6 vehicles optimal</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Upcoming Scheduled Services</div>
            <div className="text-2xl font-extrabold text-blue-400 font-mono mt-1">2 Vehicles</div>
            <div className="text-[10px] text-slate-400 mt-1">Oil change & 50k inspection</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Active Fault Codes Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="font-bold text-sm text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            Active OBD-II Fault Codes Queue
          </div>
          <span className="text-slate-400">Real-time CAN-Bus Telemetry</span>
        </div>

        {allDtcItems.length > 0 ? (
          <div className="space-y-3">
            {allDtcItems.map((dtc, idx) => (
              <div
                key={idx}
                className="bg-slate-950/80 border border-rose-500/40 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-rose-400 text-sm bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
                      {dtc.code}
                    </span>
                    <span className="font-bold text-white text-xs">{dtc.vehicleCode} — {dtc.vehicleName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono uppercase">
                      {dtc.subsystem}
                    </span>
                  </div>
                  <p className="text-slate-300 font-medium">{dtc.description}</p>
                  <div className="text-[10px] text-slate-400 font-mono flex items-center gap-3">
                    <span>Driver: {dtc.driverName}</span>
                    <span>•</span>
                    <span>Detected: {dtc.detectedAt}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectVehicle(dtc.vehicleId)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition"
                  >
                    View Asset
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition shadow">
                    Dispatch Repair Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400">No active fault codes across entire fleet.</div>
        )}
      </div>

      {/* Fleet Health & Wear Grid */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="font-bold text-sm text-white">All Fleet Telemetry Health Matrix</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map((v) => (
            <div
              key={v.id}
              onClick={() => onSelectVehicle(v.id)}
              className="bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-xl p-4 space-y-3 cursor-pointer transition hover:bg-slate-900/80"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono font-bold text-white text-xs">{v.code}</span>
                  <p className="text-[11px] text-slate-400 truncate max-w-[180px]">{v.name}</p>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-400">
                  {v.diagnostics.engineHealthPct}% Health
                </span>
              </div>

              {/* Progress Gauges */}
              <div className="space-y-2 text-[11px]">
                <div>
                  <div className="flex justify-between text-slate-400 mb-0.5 text-[10px]">
                    <span>Oil Life</span>
                    <span>{v.diagnostics.oilLifePct}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${v.diagnostics.oilLifePct}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-0.5 text-[10px]">
                    <span>Brake Pad Wear</span>
                    <span>{v.diagnostics.brakePadWearPct}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: `${v.diagnostics.brakePadWearPct}%` }} />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>FL: {v.diagnostics.tirePressurePsi.frontLeft} PSI</span>
                  <span>FR: {v.diagnostics.tirePressurePsi.frontRight} PSI</span>
                  <span>RL: {v.diagnostics.tirePressurePsi.rearLeft} PSI</span>
                  <span>RR: {v.diagnostics.tirePressurePsi.rearRight} PSI</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
