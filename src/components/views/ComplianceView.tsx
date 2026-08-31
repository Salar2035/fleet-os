import React, { useState } from 'react';
import { 
  Clock, 
  ShieldCheck, 
  FileCheck, 
  AlertCircle, 
  Calendar, 
  Download, 
  CheckCircle2, 
  Users, 
  FileText,
  TrendingUp
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';
import { formatSecondsToHOS, formatHOSShort, getDutyStatusBadge } from '../../utils/formatters';

interface ComplianceViewProps {
  vehicles: Vehicle[];
}

export const ComplianceView: React.FC<ComplianceViewProps> = ({ vehicles }) => {
  const [selectedDriverIdx, setSelectedDriverIdx] = useState<number>(0);
  const activeVehicle = vehicles[selectedDriverIdx] || vehicles[0];
  const driver = activeVehicle?.driver;

  const dutyBadge = getDutyStatusBadge(driver.dutyStatus);

  return (
    <div className="w-full h-[calc(100vh-64px)] overflow-y-auto p-6 bg-[#0b1320] text-slate-100 space-y-6">
      {/* View Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <Clock className="w-7 h-7 text-blue-500" />
              FMCSA ELD & Hours of Service (HOS) Hub
            </h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              DOT Rule 395.20 Certified
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated electronic logging, 24-hour duty status grid, violation countdowns, and certified DVIR inspection records.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold border border-slate-700 transition">
            <Download className="w-4 h-4" />
            Export FMCSA Audit Bundle
          </button>
        </div>
      </div>

      {/* Driver Selector Strip */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {vehicles.map((v, idx) => (
          <button
            key={v.id}
            onClick={() => setSelectedDriverIdx(idx)}
            className={`flex items-center gap-3 p-3 rounded-xl border text-left min-w-[240px] transition-all ${
              selectedDriverIdx === idx
                ? 'bg-blue-950/60 border-blue-500/80 shadow-lg shadow-blue-500/10'
                : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800'
            }`}
          >
            <img src={v.driver.avatar} alt={v.driver.name} className="w-10 h-10 rounded-full object-cover" />
            <div>
              <div className="font-bold text-white text-xs">{v.driver.name}</div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">{v.code} • {v.driver.licenseNumber}</div>
              <div className="text-[10px] text-emerald-400 font-mono font-bold mt-1">
                Drive: {formatHOSShort(v.driver.hosDriveTimeRemaining)}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* 24-Hour FMCSA Electronic Log Grid (Motive Benchmark) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="font-bold text-base text-white">{driver.name} — Today's Certified Log Grid</div>
            <span className={`text-[10px] px-2 py-0.5 rounded ${dutyBadge.bg}`}>
              CURRENT: {dutyBadge.label}
            </span>
          </div>
          <div className="text-xs text-slate-400 font-mono">
            Log Date: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>

        {/* 24h Grid Graphic Simulation */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
          {/* Header Hours 0 to 24 */}
          <div className="grid grid-cols-12 text-[10px] text-slate-400 text-center border-b border-slate-800 pb-1 font-semibold">
            <span>00:00</span>
            <span>02:00</span>
            <span>04:00</span>
            <span>06:00</span>
            <span>08:00</span>
            <span>10:00</span>
            <span>12:00</span>
            <span>14:00</span>
            <span>16:00</span>
            <span>18:00</span>
            <span>20:00</span>
            <span>22:00</span>
          </div>

          {/* Row 1: OFF DUTY */}
          <div className="flex items-center gap-3">
            <span className="w-24 text-[10px] text-slate-400 font-sans font-semibold">1. Off Duty</span>
            <div className="flex-1 h-6 bg-slate-900 rounded relative overflow-hidden flex">
              <div className="w-1/4 h-full bg-slate-700/80 border-r border-slate-500" title="Off Duty 00:00 - 06:00" />
            </div>
            <span className="text-[10px] text-slate-300 w-12 text-right">6.0 hrs</span>
          </div>

          {/* Row 2: SLEEPER BERTH */}
          <div className="flex items-center gap-3">
            <span className="w-24 text-[10px] text-slate-400 font-sans font-semibold">2. Sleeper</span>
            <div className="flex-1 h-6 bg-slate-900 rounded relative overflow-hidden flex">
              {/* empty */}
            </div>
            <span className="text-[10px] text-slate-300 w-12 text-right">0.0 hrs</span>
          </div>

          {/* Row 3: DRIVING */}
          <div className="flex items-center gap-3">
            <span className="w-24 text-[10px] text-emerald-400 font-sans font-semibold">3. Driving</span>
            <div className="flex-1 h-6 bg-slate-900 rounded relative overflow-hidden flex">
              <div className="w-1/4" />
              <div className="w-1/3 h-full bg-emerald-600/90 border border-emerald-400 shadow-md flex items-center justify-center text-[10px] font-bold text-slate-950">
                ACTIVE
              </div>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold w-12 text-right">4.2 hrs</span>
          </div>

          {/* Row 4: ON DUTY (NOT DRIVING) */}
          <div className="flex items-center gap-3">
            <span className="w-24 text-[10px] text-amber-400 font-sans font-semibold">4. On Duty</span>
            <div className="flex-1 h-6 bg-slate-900 rounded relative overflow-hidden flex">
              <div className="w-1/4" />
              <div className="w-1/12 h-full bg-amber-600 border-r border-amber-400" title="Pre-trip DVIR inspection 06:00 - 07:00" />
            </div>
            <span className="text-[10px] text-amber-400 font-bold w-12 text-right">1.0 hrs</span>
          </div>
        </div>

        {/* 4 Motive Clocks Breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] font-semibold uppercase">Drive Time Remaining</div>
            <div className="text-xl font-bold font-mono text-emerald-400 my-1">
              {formatSecondsToHOS(driver.hosDriveTimeRemaining)}
            </div>
            <span className="text-[10px] text-slate-400">11h max allowed</span>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] font-semibold uppercase">Shift Window Left</div>
            <div className="text-xl font-bold font-mono text-blue-400 my-1">
              {formatSecondsToHOS(driver.hosDutyTimeRemaining)}
            </div>
            <span className="text-[10px] text-slate-400">14h shift window</span>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] font-semibold uppercase">Cycle Time (70h/8d)</div>
            <div className="text-xl font-bold font-mono text-purple-400 my-1">
              {formatHOSShort(driver.hosCycleTimeRemaining)}
            </div>
            <span className="text-[10px] text-slate-400">52.0 hrs available</span>
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] font-semibold uppercase">30-min Break Countdown</div>
            <div className="text-xl font-bold font-mono text-cyan-400 my-1">
              {formatSecondsToHOS(driver.hosBreakTimeRemaining)}
            </div>
            <span className="text-[10px] text-slate-400">Mandatory rest pause</span>
          </div>
        </div>
      </div>

      {/* DVIR Reports & Certification Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-sm text-white flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            Digital DVIR Inspection Archive
          </div>
          <span className="text-xs text-slate-400">All submissions digitally signed and timestamped</span>
        </div>

        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950 text-slate-400 text-[10px] uppercase tracking-wider">
            <tr>
              <th className="p-3">Vehicle</th>
              <th className="p-3">Driver</th>
              <th className="p-3">Type</th>
              <th className="p-3">Timestamp</th>
              <th className="p-3">Defects Logged</th>
              <th className="p-3">Sign-off Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {vehicles.map((v) => (
              <tr key={v.id} className="hover:bg-slate-800/40 transition">
                <td className="p-3 font-mono font-bold text-blue-400">{v.code}</td>
                <td className="p-3 font-medium">{v.driver.name}</td>
                <td className="p-3">Pre-Trip Inspection</td>
                <td className="p-3 font-mono text-slate-400">{v.diagnostics.lastDvirDate}</td>
                <td className="p-3">
                  {v.diagnostics.dtcCodes.length > 0 ? (
                    <span className="text-rose-400 font-bold">{v.diagnostics.dtcCodes.length} DTC Faults Flagged</span>
                  ) : (
                    <span className="text-emerald-400">No Defects</span>
                  )}
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${
                      v.diagnostics.lastDvirStatus === 'passed'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-amber-500/20 text-amber-400'
                    }`}
                  >
                    {v.diagnostics.lastDvirStatus.replace('_', ' ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
