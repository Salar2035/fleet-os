import React from 'react';
import { 
  Wrench, 
  CheckCircle2, 
  Gauge, 
  Disc, 
  FileCheck, 
  Activity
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
    <div className="space-y-4 text-[var(--soul-text-xs)]">
      {/* 1. Active DTC Fault Codes Queue */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 space-y-3 shadow-soul-e1">
        <div className="flex items-center justify-between">
          <span className="soul-micro flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
            OBD-II CAN-BUS DIAGNOSTICS (DTC)
          </span>
          <span
            className={`soul-micro px-2 py-0.5 rounded-soul-xs font-bold ${
              hasDtc
                ? 'bg-[var(--soul-status-alert-bg)] text-[var(--soul-status-alert)] border border-[var(--soul-status-alert)]/30'
                : 'bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] border border-[var(--soul-status-ok)]/30'
            }`}
          >
            {hasDtc ? `${diag.dtcCodes.length} DTC ACTIVE` : '0 FAULT CODES'}
          </span>
        </div>

        {hasDtc ? (
          <div className="space-y-2">
            {diag.dtcCodes.map((dtc, idx) => (
              <div
                key={idx}
                className="bg-[var(--soul-status-alert-bg)] border border-[var(--soul-status-alert)]/40 rounded-soul-md p-3 flex items-start justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-[var(--soul-status-alert)] text-xs bg-[var(--soul-bg-surface)] px-1.5 py-0.5 rounded-soul-xs border border-[var(--soul-status-alert)]/20">
                      {dtc.code}
                    </span>
                    <span className="soul-micro text-[var(--soul-fg-muted)]">{dtc.subsystem}</span>
                  </div>
                  <p className="text-[var(--soul-fg-primary)] font-medium text-xs">{dtc.description}</p>
                  <span className="soul-micro text-[var(--soul-fg-muted)]">DETECTED: {dtc.detectedAt}</span>
                </div>
                <button className="px-2.5 py-1 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-xs text-[10px] font-bold shadow-soul-e1 transition">
                  Work Order
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[var(--soul-status-ok-bg)] border border-[var(--soul-status-ok)]/30 rounded-soul-md p-3 flex items-center gap-2 text-[var(--soul-status-ok)]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="text-xs">All powertrain, emissions, and chassis subsystems OK.</span>
          </div>
        )}
      </div>

      {/* 2. 4-Wheel TPMS Heatmap Graphic */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 space-y-2.5 shadow-soul-e1">
        <div className="flex items-center justify-between">
          <span className="soul-micro flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-[var(--soul-status-warn)]" />
            TPMS TIRE PRESSURE HEATMAP
          </span>
          <span className="soul-micro">SLA: 42–45 PSI</span>
        </div>

        <div className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line-subtle)] rounded-soul-md p-3 flex items-center justify-center">
          <div className="relative w-56 h-32 bg-[var(--soul-bg-surface)] rounded-soul-lg border border-[var(--soul-line)] flex items-center justify-center">
            <div className="soul-micro text-[var(--soul-fg-muted)] font-bold">
              {vehicle.make} {vehicle.model}
            </div>

            {/* FL */}
            <div className="absolute -top-3 left-4 flex flex-col items-center">
              <div
                className={`px-2 py-0.5 rounded-soul-xs border font-mono font-bold text-[10px] tabular-nums ${
                  tpms.frontLeft < 32
                    ? 'bg-[var(--soul-status-alert-bg)] border-[var(--soul-status-alert)] text-[var(--soul-status-alert)] animate-pulse'
                    : 'bg-[var(--soul-bg-sunken)] border-[var(--soul-line)] text-[var(--soul-fg-primary)]'
                }`}
              >
                {tpms.frontLeft} PSI
              </div>
              <span className="soul-micro text-[8px] mt-0.5">FL</span>
            </div>

            {/* FR */}
            <div className="absolute -top-3 right-4 flex flex-col items-center">
              <div
                className={`px-2 py-0.5 rounded-soul-xs border font-mono font-bold text-[10px] tabular-nums ${
                  tpms.frontRight < 32
                    ? 'bg-[var(--soul-status-alert-bg)] border-[var(--soul-status-alert)] text-[var(--soul-status-alert)]'
                    : 'bg-[var(--soul-bg-sunken)] border-[var(--soul-line)] text-[var(--soul-fg-primary)]'
                }`}
              >
                {tpms.frontRight} PSI
              </div>
              <span className="soul-micro text-[8px] mt-0.5">FR</span>
            </div>

            {/* RL */}
            <div className="absolute -bottom-3 left-4 flex flex-col items-center">
              <span className="soul-micro text-[8px] mb-0.5">RL</span>
              <div
                className={`px-2 py-0.5 rounded-soul-xs border font-mono font-bold text-[10px] tabular-nums ${
                  tpms.rearLeft < 32
                    ? 'bg-[var(--soul-status-alert-bg)] border-[var(--soul-status-alert)] text-[var(--soul-status-alert)]'
                    : 'bg-[var(--soul-bg-sunken)] border-[var(--soul-line)] text-[var(--soul-fg-primary)]'
                }`}
              >
                {tpms.rearLeft} PSI
              </div>
            </div>

            {/* RR */}
            <div className="absolute -bottom-3 right-4 flex flex-col items-center">
              <span className="soul-micro text-[8px] mb-0.5">RR</span>
              <div
                className={`px-2 py-0.5 rounded-soul-xs border font-mono font-bold text-[10px] tabular-nums ${
                  tpms.rearRight < 32
                    ? 'bg-[var(--soul-status-alert-bg)] border-[var(--soul-status-alert)] text-[var(--soul-status-alert)]'
                    : 'bg-[var(--soul-bg-sunken)] border-[var(--soul-line)] text-[var(--soul-fg-primary)]'
                }`}
              >
                {tpms.rearRight} PSI
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Component Wear Matrix */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 space-y-1.5 shadow-soul-e1">
          <div className="flex items-center justify-between text-[var(--soul-fg-muted)]">
            <span className="soul-micro flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
              ENGINE HEALTH
            </span>
            <span className="font-mono font-bold text-[var(--soul-fg-primary)] tabular-nums">{diag.engineHealthPct}%</span>
          </div>
          <div className="w-full bg-[var(--soul-bg-sunken)] h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-[var(--soul-accent)]" style={{ width: `${diag.engineHealthPct}%` }} />
          </div>
          <span className="soul-micro block">OIL LIFE: {diag.oilLifePct}%</span>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 space-y-1.5 shadow-soul-e1">
          <div className="flex items-center justify-between text-[var(--soul-fg-muted)]">
            <span className="soul-micro flex items-center gap-1">
              <Disc className="w-3.5 h-3.5 text-[var(--soul-status-warn)]" />
              BRAKE WEAR
            </span>
            <span className="font-mono font-bold text-[var(--soul-fg-primary)] tabular-nums">{diag.brakePadWearPct}%</span>
          </div>
          <div className="w-full bg-[var(--soul-bg-sunken)] h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full ${diag.brakePadWearPct > 50 ? 'bg-[var(--soul-status-warn)]' : 'bg-[var(--soul-status-ok)]'}`}
              style={{ width: `${diag.brakePadWearPct}%` }}
            />
          </div>
          <span className="soul-micro block">EST. ~18,500 KM BASIS</span>
        </div>
      </div>

      {/* 4. Pre-Trip DVIR Sign-off Status */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex items-center justify-between shadow-soul-e1">
        <div className="flex items-center gap-2">
          <FileCheck className="w-4 h-4 text-[var(--soul-status-ok)]" />
          <div>
            <div className="font-bold text-[var(--soul-fg-primary)] text-xs">Pre-Trip DVIR Inspection</div>
            <div className="soul-micro text-[var(--soul-fg-muted)]">COMPLETED {diag.lastDvirDate} · BY {vehicle.driver.name}</div>
          </div>
        </div>
        <span
          className={`soul-micro px-2 py-0.5 rounded-soul-xs font-bold ${
            diag.lastDvirStatus === 'passed'
              ? 'bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)]'
              : 'bg-[var(--soul-status-warn-bg)] text-[var(--soul-status-warn)]'
          }`}
        >
          {diag.lastDvirStatus.replace('_', ' ')}
        </span>
      </div>
    </div>
  );
};
