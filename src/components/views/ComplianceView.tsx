import React, { useState } from 'react';
import { 
  Clock, 
  FileCheck, 
  Download, 
  CheckCircle2
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';
import { formatSecondsToHOS, formatHOSShort } from '../../utils/formatters';

interface ComplianceViewProps {
  vehicles: Vehicle[];
}

export const ComplianceView: React.FC<ComplianceViewProps> = ({ vehicles }) => {
  const [selectedDriverIdx, setSelectedDriverIdx] = useState<number>(0);
  const activeVehicle = vehicles[selectedDriverIdx] || vehicles[0];
  const driver = activeVehicle?.driver;

  return (
    <div className="w-full h-[calc(100vh-96px)] overflow-y-auto p-6 bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--soul-fg-primary)] flex items-center gap-2.5">
              <Clock className="w-6 h-6 text-[var(--soul-action-bg)]" />
              FMCSA ELD & Hours of Service (HOS)
            </h1>
            <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] border border-[var(--soul-status-ok)]/30 font-bold">
              DOT 395.20 CERTIFIED
            </span>
          </div>
          <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-muted)] mt-1">
            24-hour certified duty status grid, driver violation countdowns, and digital pre-trip DVIR records.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-1.5 bg-[var(--soul-bg-surface)] hover:bg-[var(--soul-bg-canvas)] text-[var(--soul-fg-primary)] rounded-soul-sm text-xs font-bold border border-[var(--soul-line)] shadow-soul-e1 transition font-mono">
          <Download className="w-4 h-4" />
          AUDIT BUNDLE EXPORT
        </button>
      </div>

      {/* Driver Horizontal Rail (Soul §10.7) */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
        {vehicles.map((v, idx) => (
          <button
            key={v.id}
            onClick={() => setSelectedDriverIdx(idx)}
            className={`flex items-center gap-3 p-3 rounded-soul-lg border text-left min-w-[230px] transition ${
              selectedDriverIdx === idx
                ? 'bg-[var(--soul-bg-surface)] border-[var(--soul-accent)] shadow-soul-e2'
                : 'bg-[var(--soul-bg-surface)] hover:bg-[var(--soul-bg-canvas)] border-[var(--soul-line)]'
            }`}
          >
            <img src={v.driver.avatar} alt={v.driver.name} className="w-9 h-9 rounded-full object-cover" />
            <div>
              <div className="font-bold text-[var(--soul-fg-primary)] text-xs">{v.driver.name}</div>
              <div className="soul-micro text-[var(--soul-fg-muted)] mt-0.5">{v.code} · {v.driver.licenseNumber}</div>
              <div className="text-[10px] text-[var(--soul-status-ok)] font-mono font-bold mt-1 tabular-nums">
                Drive: {formatHOSShort(v.driver.hosDriveTimeRemaining)}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* 24-Hour Duty Status Log Grid (Soul §10.3) */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1">
        <div className="flex items-center justify-between border-b border-[var(--soul-line)] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-[var(--soul-fg-primary)]">{driver.name} — Certified Daily Log</span>
            <span className="soul-micro px-1.5 py-0.5 rounded-soul-xs bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] font-bold">
              STATUS: DRIVING
            </span>
          </div>
          <span className="soul-micro text-[var(--soul-fg-muted)]">
            DATE: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}
          </span>
        </div>

        {/* 24h Grid Graphic */}
        <div className="bg-[var(--soul-bg-sunken)] p-3 rounded-soul-md border border-[var(--soul-line-subtle)] space-y-2.5 font-mono text-[var(--soul-text-xs)]">
          <div className="grid grid-cols-12 text-[10px] text-[var(--soul-fg-muted)] text-center border-b border-[var(--soul-line-subtle)] pb-1 font-semibold">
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

          <div className="flex items-center gap-2">
            <span className="w-24 soul-micro">1. OFF DUTY</span>
            <div className="flex-1 h-5 bg-[var(--soul-bg-surface)] rounded-soul-xs relative overflow-hidden flex">
              <div className="w-1/4 h-full bg-[var(--soul-bg-raised)] border-r border-[var(--soul-line)]" />
            </div>
            <span className="text-[10px] text-[var(--soul-fg-muted)] w-12 text-right tabular-nums">6.0 h</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-24 soul-micro">2. SLEEPER</span>
            <div className="flex-1 h-5 bg-[var(--soul-bg-surface)] rounded-soul-xs relative overflow-hidden flex" />
            <span className="text-[10px] text-[var(--soul-fg-muted)] w-12 text-right tabular-nums">0.0 h</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-24 soul-micro text-[var(--soul-status-ok)]">3. DRIVING</span>
            <div className="flex-1 h-5 bg-[var(--soul-bg-surface)] rounded-soul-xs relative overflow-hidden flex">
              <div className="w-1/4" />
              <div className="w-1/3 h-full bg-[var(--soul-status-ok)] flex items-center justify-center text-[9px] font-bold text-slate-950">
                ACTIVE
              </div>
            </div>
            <span className="text-[10px] text-[var(--soul-status-ok)] font-bold w-12 text-right tabular-nums">4.2 h</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-24 soul-micro text-[var(--soul-status-warn)]">4. ON DUTY</span>
            <div className="flex-1 h-5 bg-[var(--soul-bg-surface)] rounded-soul-xs relative overflow-hidden flex">
              <div className="w-1/4" />
              <div className="w-1/12 h-full bg-[var(--soul-status-warn)] border-r border-[var(--soul-status-warn)]" />
            </div>
            <span className="text-[10px] text-[var(--soul-status-warn)] font-bold w-12 text-right tabular-nums">1.0 h</span>
          </div>
        </div>

        {/* 4 Motive Clocks Breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1">
          <div className="bg-[var(--soul-bg-sunken)] p-3 rounded-soul-md border border-[var(--soul-line-subtle)]">
            <span className="soul-micro">DRIVE TIME REMAINING</span>
            <div className="text-xl font-bold font-mono text-[var(--soul-status-ok)] my-1 tabular-nums">
              {formatSecondsToHOS(driver.hosDriveTimeRemaining)}
            </div>
            <span className="soul-micro">11H MAX RULE</span>
          </div>

          <div className="bg-[var(--soul-bg-sunken)] p-3 rounded-soul-md border border-[var(--soul-line-subtle)]">
            <span className="soul-micro">SHIFT WINDOW LEFT</span>
            <div className="text-xl font-bold font-mono text-[var(--soul-action-bg)] my-1 tabular-nums">
              {formatSecondsToHOS(driver.hosDutyTimeRemaining)}
            </div>
            <span className="soul-micro">14H SHIFT BASIS</span>
          </div>

          <div className="bg-[var(--soul-bg-sunken)] p-3 rounded-soul-md border border-[var(--soul-line-subtle)]">
            <span className="soul-micro">CYCLE TIME (70H/8D)</span>
            <div className="text-xl font-bold font-mono text-[var(--soul-status-ai)] my-1 tabular-nums">
              {formatHOSShort(driver.hosCycleTimeRemaining)}
            </div>
            <span className="soul-micro">52.0H REMAINING</span>
          </div>

          <div className="bg-[var(--soul-bg-sunken)] p-3 rounded-soul-md border border-[var(--soul-line-subtle)]">
            <span className="soul-micro">30-MIN REST BREAK</span>
            <div className="text-xl font-bold font-mono text-[var(--soul-accent)] my-1 tabular-nums">
              {formatSecondsToHOS(driver.hosBreakTimeRemaining)}
            </div>
            <span className="soul-micro">MANDATORY PAUSE</span>
          </div>
        </div>
      </div>

      {/* DVIR Table (Soul §10.5 Data Grid) */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1 text-[var(--soul-text-xs)]">
        <div className="flex items-center justify-between border-b border-[var(--soul-line)] pb-2.5">
          <span className="font-bold text-sm text-[var(--soul-fg-primary)] flex items-center gap-1.5">
            <FileCheck className="w-4 h-4 text-[var(--soul-status-ok)]" />
            Digital DVIR Inspection Archive
          </span>
          <span className="soul-micro">DIGITALLY TIMESTAMPED</span>
        </div>

        <table className="w-full text-left">
          <thead className="bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] soul-micro border-b border-[var(--soul-line)]">
            <tr>
              <th className="p-2.5">VEHICLE</th>
              <th className="p-2.5">DRIVER</th>
              <th className="p-2.5">INSPECTION TYPE</th>
              <th className="p-2.5">TIMESTAMP</th>
              <th className="p-2.5">DEFECTS</th>
              <th className="p-2.5">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--soul-line-subtle)] text-[var(--soul-fg-secondary)] font-mono">
            {vehicles.map((v) => (
              <tr key={v.id} className="hover:bg-[var(--soul-bg-hover)] transition">
                <td className="p-2.5 font-bold text-[var(--soul-accent)]">{v.code}</td>
                <td className="p-2.5 font-sans font-medium text-[var(--soul-fg-primary)]">{v.driver.name}</td>
                <td className="p-2.5 font-sans">Pre-Trip Inspection</td>
                <td className="p-2.5 text-[var(--soul-fg-muted)]">{v.diagnostics.lastDvirDate}</td>
                <td className="p-2.5 font-sans">
                  {v.diagnostics.dtcCodes.length > 0 ? (
                    <span className="text-[var(--soul-status-alert)] font-bold">{v.diagnostics.dtcCodes.length} DTC Flagged</span>
                  ) : (
                    <span className="text-[var(--soul-status-ok)]">No Defects</span>
                  )}
                </td>
                <td className="p-2.5">
                  <span
                    className={`soul-micro px-1.5 py-0.5 rounded-soul-xs font-bold ${
                      v.diagnostics.lastDvirStatus === 'passed'
                        ? 'bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)]'
                        : 'bg-[var(--soul-status-warn-bg)] text-[var(--soul-status-warn)]'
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
