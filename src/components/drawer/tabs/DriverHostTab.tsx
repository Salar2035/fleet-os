import React from 'react';
import { 
  Phone, 
  Mail, 
  Award, 
  AlertOctagon, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Calendar, 
  Navigation 
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';
import { formatSecondsToHOS, formatHOSShort, getDutyStatusBadge } from '../../../utils/formatters';

interface DriverHostTabProps {
  vehicle: Vehicle;
}

export const DriverHostTab: React.FC<DriverHostTabProps> = ({ vehicle }) => {
  const driver = vehicle.driver;
  const dutyBadge = getDutyStatusBadge(driver.dutyStatus);

  // Compute percentages for ring meters
  const drivePct = (driver.hosDriveTimeRemaining / (11 * 3600)) * 100;
  const shiftPct = (driver.hosDutyTimeRemaining / (14 * 3600)) * 100;
  const cyclePct = (driver.hosCycleTimeRemaining / (70 * 3600)) * 100;
  const breakPct = (driver.hosBreakTimeRemaining / (8 * 3600)) * 100;

  return (
    <div className="space-y-4 text-xs">
      {/* Driver Identity Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={driver.avatar}
            alt={driver.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/50 shadow-md shadow-blue-500/20"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white">{driver.name}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded ${dutyBadge.bg}`}>
                {dutyBadge.label}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">License: {driver.licenseNumber} (Exp {driver.licenseExp})</p>
            <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                Active since {driver.dutyStatusSince}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Navigation className="w-3 h-3 text-emerald-400" />
                {driver.distanceDrivenTodayKm} km driven today
              </span>
            </div>
          </div>
        </div>

        {/* Contact Actions */}
        <div className="flex items-center gap-1.5">
          <a
            href={`tel:${driver.phone}`}
            className="p-2 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-500/30 transition"
            title="Call Driver"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${driver.email}`}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition"
            title="Email Dispatch Instructions"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Motive Industry-Standard HOS Clocks (4 Clocks) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold uppercase tracking-wider text-[11px] text-slate-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            Hours of Service (HOS) Clocks
          </div>
          <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            DOT / FMCSA Valid
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {/* Drive Time Remaining */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 flex flex-col items-center text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Drive Left</span>
            <span className={`text-base font-extrabold font-mono my-1 ${drivePct < 20 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {formatSecondsToHOS(driver.hosDriveTimeRemaining)}
            </span>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full ${drivePct < 20 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                style={{ width: `${Math.min(100, drivePct)}%` }}
              />
            </div>
            <span className="text-[9px] text-slate-400 mt-1">11:00 Max</span>
          </div>

          {/* Shift / Duty Time Remaining */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 flex flex-col items-center text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Shift Left</span>
            <span className={`text-base font-extrabold font-mono my-1 ${shiftPct < 20 ? 'text-rose-400' : 'text-blue-400'}`}>
              {formatSecondsToHOS(driver.hosDutyTimeRemaining)}
            </span>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full ${shiftPct < 20 ? 'bg-rose-500' : 'bg-blue-500'}`}
                style={{ width: `${Math.min(100, shiftPct)}%` }}
              />
            </div>
            <span className="text-[9px] text-slate-400 mt-1">14:00 Max</span>
          </div>

          {/* Cycle Time Remaining (70h/8d) */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 flex flex-col items-center text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Cycle (70h)</span>
            <span className="text-base font-extrabold font-mono text-purple-400 my-1">
              {formatHOSShort(driver.hosCycleTimeRemaining)}
            </span>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-purple-500" style={{ width: `${Math.min(100, cyclePct)}%` }} />
            </div>
            <span className="text-[9px] text-slate-400 mt-1">70h / 8-Day Rule</span>
          </div>

          {/* Mandatory 30m Rest Break Countdown */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 flex flex-col items-center text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Break In</span>
            <span className={`text-base font-extrabold font-mono my-1 ${breakPct < 20 ? 'text-amber-400' : 'text-cyan-400'}`}>
              {formatSecondsToHOS(driver.hosBreakTimeRemaining)}
            </span>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full ${breakPct < 20 ? 'bg-amber-500' : 'bg-cyan-500'}`}
                style={{ width: `${Math.min(100, breakPct)}%` }}
              />
            </div>
            <span className="text-[9px] text-slate-400 mt-1">30m Break Required</span>
          </div>
        </div>
      </div>

      {/* Driver Safety Score & AI Fatigue Risk Card */}
      <div className="grid grid-cols-2 gap-3">
        {/* Safety Score Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center font-extrabold text-white font-mono text-sm shadow-md shadow-emerald-500/20">
            {driver.safetyScore}
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Safety Score
            </div>
            <p className="text-[10px] text-emerald-400 mt-0.5">Top 5% in Fleet Network</p>
            <span className="text-[9px] text-slate-400">0 harsh events today</span>
          </div>
        </div>

        {/* Fatigue Index */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs uppercase ${
            driver.fatigueRiskScore === 'low'
              ? 'bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/40'
              : 'bg-amber-500/20 text-amber-400 border-2 border-amber-500/40'
          }`}>
            {driver.fatigueRiskScore}
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              Fatigue Risk
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">Continuous AI Eye-Gaze OK</p>
            <span className="text-[9px] text-slate-400">Normal alertness level</span>
          </div>
        </div>
      </div>
    </div>
  );
};
