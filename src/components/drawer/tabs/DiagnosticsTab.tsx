import React from 'react';
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle2, 
  Gauge, 
  Disc, 
  Thermometer, 
  FileCheck, 
  PlusCircle,
  Activity,
  Layers
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';

interface DiagnosticsTabProps {
  vehicle: Vehicle;
}

export const DiagnosticsTab: React.FC<DiagnosticsTabProps> = ({ vehicle }) => {
  const diag = vehicle.diagnostics;
  const tpms = diag.tirePressurePsi;
  const hasDtc = diag.dtcCodes.length > 0;

  return (
    <div className="space-y-4 text-xs">
      {/* Active DTC Trouble Codes */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-[11px] text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-blue-400" />
            OBD-II Diagnostic Trouble Codes (DTC)
          </div>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              hasDtc
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
            }`}
          >
            {hasDtc ? `${diag.dtcCodes.length} Active DTCs` : '0 Fault Codes'}
          </span>
        </div>

        {hasDtc ? (
          <div className="space-y-2">
            {diag.dtcCodes.map((dtc, idx) => (
              <div
                key={idx}
                className="bg-rose-950/30 border border-rose-500/40 rounded-lg p-3 flex items-start justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-rose-400 text-sm bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
                      {dtc.code}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-slate-400">{dtc.subsystem}</span>
                  </div>
                  <p className="text-slate-200 font-medium text-xs">{dtc.description}</p>
                  <span className="text-[10px] text-slate-400 font-mono">Detected: {dtc.detectedAt}</span>
                </div>
                <button className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[10px] font-bold transition">
                  Create Work Order
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-lg p-3 flex items-center gap-2.5 text-emerald-400">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>All powertrain, chassis, and emission subsystems operating within normal parameters.</span>
          </div>
        )}
      </div>

      {/* 4-Wheel TPMS Tire Pressure Monitoring Graphic */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-[11px] text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-amber-400" />
            TPMS Tire Pressure Heatmap
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Recommended: 42-45 PSI</span>
        </div>

        {/* Visual Vehicle Chassis Chassis & Tire Nodes */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 flex items-center justify-center">
          <div className="relative w-64 h-36 bg-slate-900/90 rounded-2xl border border-slate-700/60 flex items-center justify-center">
            {/* Chassis outline representation */}
            <div className="text-slate-600 font-mono text-[10px] uppercase tracking-widest font-bold">
              {vehicle.make} {vehicle.model}
            </div>

            {/* Front Left Tire */}
            <div className="absolute -top-3 left-6 flex flex-col items-center">
              <div
                className={`w-12 h-6 rounded border font-mono font-bold text-[10px] flex items-center justify-center shadow ${
                  tpms.frontLeft < 32
                    ? 'bg-rose-500/30 border-rose-500 text-rose-300 animate-pulse'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                }`}
              >
                {tpms.frontLeft} PSI
              </div>
              <span className="text-[8px] text-slate-400 mt-0.5">FL</span>
            </div>

            {/* Front Right Tire */}
            <div className="absolute -top-3 right-6 flex flex-col items-center">
              <div
                className={`w-12 h-6 rounded border font-mono font-bold text-[10px] flex items-center justify-center shadow ${
                  tpms.frontRight < 32
                    ? 'bg-rose-500/30 border-rose-500 text-rose-300'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                }`}
              >
                {tpms.frontRight} PSI
              </div>
              <span className="text-[8px] text-slate-400 mt-0.5">FR</span>
            </div>

            {/* Rear Left Tire */}
            <div className="absolute -bottom-3 left-6 flex flex-col items-center">
              <span className="text-[8px] text-slate-400 mb-0.5">RL</span>
              <div
                className={`w-12 h-6 rounded border font-mono font-bold text-[10px] flex items-center justify-center shadow ${
                  tpms.rearLeft < 32
                    ? 'bg-rose-500/30 border-rose-500 text-rose-300'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                }`}
              >
                {tpms.rearLeft} PSI
              </div>
            </div>

            {/* Rear Right Tire */}
            <div className="absolute -bottom-3 right-6 flex flex-col items-center">
              <span className="text-[8px] text-slate-400 mb-0.5">RR</span>
              <div
                className={`w-12 h-6 rounded border font-mono font-bold text-[10px] flex items-center justify-center shadow ${
                  tpms.rearRight < 32
                    ? 'bg-rose-500/30 border-rose-500 text-rose-300'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                }`}
              >
                {tpms.rearRight} PSI
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Component Wear & Preventative Health Matrix */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-blue-400" />
              Engine Health
            </span>
            <span className="font-bold text-white font-mono">{diag.engineHealthPct}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500" style={{ width: `${diag.engineHealthPct}%` }} />
          </div>
          <span className="text-[9px] text-slate-400 block">Oil Life Remaining: {diag.oilLifePct}%</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5">
              <Disc className="w-3.5 h-3.5 text-amber-400" />
              Brake Pad Wear
            </span>
            <span className="font-bold text-white font-mono">{diag.brakePadWearPct}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full ${diag.brakePadWearPct > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${diag.brakePadWearPct}%` }}
            />
          </div>
          <span className="text-[9px] text-slate-400 block">Good for ~18,500 km</span>
        </div>
      </div>

      {/* DVIR Inspection Status */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <FileCheck className="w-4 h-4 text-emerald-400" />
          <div>
            <div className="font-bold text-white text-xs">Pre-Trip DVIR Inspection</div>
            <div className="text-[10px] text-slate-400">Completed {diag.lastDvirDate} by {vehicle.driver.name}</div>
          </div>
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded capitalize ${
            diag.lastDvirStatus === 'passed'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          }`}
        >
          {diag.lastDvirStatus.replace('_', ' ')}
        </span>
      </div>
    </div>
  );
};
