import React from 'react';
import { 
  Phone, 
  Mail, 
  Award, 
  Clock, 
  ShieldCheck, 
  Navigation,
  CheckCircle2
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';
import { formatSecondsToHOS, formatHOSShort } from '../../../utils/formatters';

interface DriverHostTabProps {
  vehicle: Vehicle;
}

export const DriverHostTab: React.FC<DriverHostTabProps> = ({ vehicle }) => {
  const driver = vehicle.driver;

  const drivePct = (driver.hosDriveTimeRemaining / (11 * 3600)) * 100;
  const shiftPct = (driver.hosDutyTimeRemaining / (14 * 3600)) * 100;
  const cyclePct = (driver.hosCycleTimeRemaining / (70 * 3600)) * 100;
  const breakPct = (driver.hosBreakTimeRemaining / (8 * 3600)) * 100;

  return (
    <div className="space-y-4 text-[var(--soul-text-xs)]">
      {/* 1. Driver Identity Card (Soul §10.3 Card) */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 flex items-center justify-between shadow-soul-e1">
        <div className="flex items-center gap-3">
          <img
            src={driver.avatar}
            alt={driver.name}
            className="w-11 h-11 rounded-full object-cover border-2 border-[var(--soul-action-bg)] shadow-soul-e1"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[var(--soul-text-base)] text-[var(--soul-fg-primary)]">{driver.name}</span>
              <span className="soul-micro px-1.5 py-0.5 rounded-soul-xs bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] font-bold border border-[var(--soul-status-ok)]/30">
                DRIVING
              </span>
            </div>
            <p className="text-[11px] text-[var(--soul-fg-muted)] font-mono mt-0.5">
              CDL: {driver.licenseNumber} (Exp {driver.licenseExp})
            </p>
            <div className="flex items-center gap-3 text-[10px] text-[var(--soul-fg-muted)] mt-1 font-mono">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Active since {driver.dutyStatusSince}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1 text-[var(--soul-fg-secondary)]">
                <Navigation className="w-3 h-3 text-[var(--soul-accent)]" />
                {driver.distanceDrivenTodayKm} km today
              </span>
            </div>
          </div>
        </div>

        {/* Contact Actions */}
        <div className="flex items-center gap-1.5">
          <a
            href={`tel:${driver.phone}`}
            className="p-2 rounded-soul-sm bg-[var(--soul-action-bg)]/15 text-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg)]/25 border border-[var(--soul-action-bg)]/30 transition"
            title="Call Driver"
          >
            <Phone className="w-3.5 h-3.5" />
          </a>
          <a
            href={`mailto:${driver.email}`}
            className="p-2 rounded-soul-sm bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-secondary)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] transition"
            title="Email Dispatch Instructions"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* 2. Hours of Service (HOS) Clocks (Soul §10.4 Stat Tile Grid) */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 space-y-3 shadow-soul-e1">
        <div className="flex items-center justify-between">
          <span className="soul-micro flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
            HOURS OF SERVICE (HOS) CLOCKS
          </span>
          <span className="soul-micro text-[var(--soul-status-ok)] font-mono flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3 h-3" />
            DOT / FMCSA VERIFIED
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {/* Drive Time Remaining */}
          <div className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line-subtle)] rounded-soul-md p-2.5 flex flex-col items-center text-center">
            <span className="soul-micro">DRIVE LEFT</span>
            <span className={`text-base font-extrabold font-mono tabular-nums my-1 ${drivePct < 20 ? 'text-[var(--soul-status-alert)]' : 'text-[var(--soul-status-ok)]'}`}>
              {formatSecondsToHOS(driver.hosDriveTimeRemaining)}
            </span>
            <div className="w-full bg-[var(--soul-bg-surface)] h-1 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full ${drivePct < 20 ? 'bg-[var(--soul-status-alert)]' : 'bg-[var(--soul-status-ok)]'}`}
                style={{ width: `${Math.min(100, drivePct)}%` }}
              />
            </div>
            <span className="soul-micro mt-1">11:00 MAX</span>
          </div>

          {/* Shift Duty Time Remaining */}
          <div className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line-subtle)] rounded-soul-md p-2.5 flex flex-col items-center text-center">
            <span className="soul-micro">SHIFT LEFT</span>
            <span className={`text-base font-extrabold font-mono tabular-nums my-1 ${shiftPct < 20 ? 'text-[var(--soul-status-alert)]' : 'text-[var(--soul-action-bg)]'}`}>
              {formatSecondsToHOS(driver.hosDutyTimeRemaining)}
            </span>
            <div className="w-full bg-[var(--soul-bg-surface)] h-1 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full ${shiftPct < 20 ? 'bg-[var(--soul-status-alert)]' : 'bg-[var(--soul-action-bg)]'}`}
                style={{ width: `${Math.min(100, shiftPct)}%` }}
              />
            </div>
            <span className="soul-micro mt-1">14:00 MAX</span>
          </div>

          {/* Cycle Time (70h/8d) */}
          <div className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line-subtle)] rounded-soul-md p-2.5 flex flex-col items-center text-center">
            <span className="soul-micro">CYCLE (70H)</span>
            <span className="text-base font-extrabold font-mono tabular-nums text-[var(--soul-status-ai)] my-1">
              {formatHOSShort(driver.hosCycleTimeRemaining)}
            </span>
            <div className="w-full bg-[var(--soul-bg-surface)] h-1 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-[var(--soul-status-ai)]" style={{ width: `${Math.min(100, cyclePct)}%` }} />
            </div>
            <span className="soul-micro mt-1">8-DAY BASIS</span>
          </div>

          {/* 30m Rest Break Countdown */}
          <div className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line-subtle)] rounded-soul-md p-2.5 flex flex-col items-center text-center">
            <span className="soul-micro">BREAK IN</span>
            <span className={`text-base font-extrabold font-mono tabular-nums my-1 ${breakPct < 20 ? 'text-[var(--soul-status-warn)]' : 'text-[var(--soul-accent)]'}`}>
              {formatSecondsToHOS(driver.hosBreakTimeRemaining)}
            </span>
            <div className="w-full bg-[var(--soul-bg-surface)] h-1 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full ${breakPct < 20 ? 'bg-[var(--soul-status-warn)]' : 'bg-[var(--soul-accent)]'}`}
                style={{ width: `${Math.min(100, breakPct)}%` }}
              />
            </div>
            <span className="soul-micro mt-1">30M REQUIRED</span>
          </div>
        </div>
      </div>

      {/* 3. Safety Score & AI Fatigue Risk Card (Rule R5: Modelled label) */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex items-center gap-3 shadow-soul-e1">
          <div className="w-11 h-11 rounded-full border-2 border-[var(--soul-status-ok)] flex items-center justify-center font-extrabold text-[var(--soul-fg-primary)] font-mono text-sm shadow-soul-e1">
            {driver.safetyScore}
          </div>
          <div>
            <div className="soul-micro flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-[var(--soul-status-warn)]" />
              SAFETY SCORE
            </div>
            <p className="text-[11px] text-[var(--soul-status-ok)] font-semibold mt-0.5">Top 5% Network</p>
            <span className="soul-micro">0 EVENTS TODAY</span>
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex items-center gap-3 shadow-soul-e1">
          <div className="w-11 h-11 rounded-full bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] border border-[var(--soul-status-ok)]/40 flex items-center justify-center font-bold text-xs uppercase font-mono">
            {driver.fatigueRiskScore}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="soul-micro flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
                FATIGUE
              </span>
              <span className="soul-modelled-badge">AI</span>
            </div>
            <p className="text-[11px] text-[var(--soul-fg-secondary)] mt-0.5">Eye-Gaze Normal</p>
            <span className="soul-micro">99% ALERTNESS</span>
          </div>
        </div>
      </div>
    </div>
  );
};
