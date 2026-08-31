import React from 'react';
import { 
  Wrench, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  Plus
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface MaintenanceViewProps {
  vehicles: Vehicle[];
  onSelectVehicle: (id: string) => void;
}

export const MaintenanceView: React.FC<MaintenanceViewProps> = ({ vehicles, onSelectVehicle }) => {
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
    <div className="w-full h-[calc(100vh-96px)] overflow-y-auto p-6 bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--soul-fg-primary)] flex items-center gap-2.5">
              <Wrench className="w-6 h-6 text-[var(--soul-action-bg)]" />
              Preventative Maintenance & Diagnostics
            </h1>
            <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] border border-[var(--soul-accent)]/30 font-bold">
              CAN-BUS PROACTIVE ENGINE
            </span>
          </div>
          <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-muted)] mt-1">
            Detect fault codes before breakdowns occur, automate work order routing, and track fleet asset spend.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-1.5 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-sm text-xs font-bold shadow-soul-e1 transition">
          <Plus className="w-4 h-4" />
          Create Service Order
        </button>
      </div>

      {/* Diagnostics KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">ACTIVE FAULT CODES (DTC)</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-alert)] font-mono tabular-nums mt-1">
              {allDtcItems.length} Faults Active
            </div>
            <div className="soul-micro mt-1">1 CRITICAL · 1 THERMOSTAT</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-alert-bg)] flex items-center justify-center text-[var(--soul-status-alert)]">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">ENGINE HEALTH AVG</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-ok)] font-mono tabular-nums mt-1">93.8%</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">5 OF 6 UNITS OPTIMAL</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ok-bg)] flex items-center justify-center text-[var(--soul-status-ok)]">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">UPCOMING SERVICES</span>
            <div className="text-2xl font-extrabold text-[var(--soul-action-bg)] font-mono tabular-nums mt-1">2 Vehicles</div>
            <div className="soul-micro mt-1">OIL & 50K INSPECTION</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-action-bg)]/15 flex items-center justify-center text-[var(--soul-action-bg)]">
            <Calendar className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Fault Codes Queue */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1 text-[var(--soul-text-xs)]">
        <div className="flex items-center justify-between border-b border-[var(--soul-line)] pb-2.5">
          <span className="font-bold text-sm text-[var(--soul-fg-primary)] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[var(--soul-status-alert)]" />
            Active OBD-II Fault Codes Queue
          </span>
          <span className="soul-micro">REAL-TIME CAN-BUS TELEMETRY</span>
        </div>

        {allDtcItems.length > 0 ? (
          <div className="space-y-2">
            {allDtcItems.map((dtc, idx) => (
              <div
                key={idx}
                className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-status-alert)]/40 rounded-soul-md p-3 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-[var(--soul-status-alert)] text-xs bg-[var(--soul-bg-surface)] px-1.5 py-0.5 rounded-soul-xs border border-[var(--soul-status-alert)]/30">
                      {dtc.code}
                    </span>
                    <span className="font-bold text-[var(--soul-fg-primary)] text-xs">{dtc.vehicleCode} — {dtc.vehicleName}</span>
                    <span className="soul-micro px-1.5 py-0.2 rounded-soul-xs bg-[var(--soul-bg-surface)] text-[var(--soul-fg-muted)] font-mono">
                      {dtc.subsystem}
                    </span>
                  </div>
                  <p className="text-[var(--soul-fg-secondary)] font-medium">{dtc.description}</p>
                  <div className="soul-micro text-[var(--soul-fg-muted)] flex items-center gap-2 font-mono">
                    <span>Driver: {dtc.driverName}</span>
                    <span>·</span>
                    <span>Detected: {dtc.detectedAt}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectVehicle(dtc.vehicleId)}
                    className="px-3 py-1.5 rounded-soul-sm bg-[var(--soul-bg-surface)] hover:bg-[var(--soul-bg-hover)] text-[var(--soul-fg-primary)] border border-[var(--soul-line)] font-semibold transition"
                  >
                    View Asset
                  </button>
                  <button className="px-3 py-1.5 rounded-soul-sm bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white font-bold transition shadow-soul-e1">
                    Work Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center soul-micro">No active fault codes across entire fleet.</div>
        )}
      </div>

      {/* Fleet Health & Wear Grid */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1">
        <div className="soul-micro">FLEET TELEMETRY HEALTH MATRIX</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {vehicles.map((v) => (
            <div
              key={v.id}
              onClick={() => onSelectVehicle(v.id)}
              className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] hover:border-[var(--soul-accent)] rounded-soul-md p-3 space-y-2.5 cursor-pointer transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono font-bold text-[var(--soul-fg-primary)] text-xs">{v.code}</span>
                  <p className="text-[11px] text-[var(--soul-fg-muted)] truncate max-w-[170px]">{v.name}</p>
                </div>
                <span className="font-mono text-xs font-bold text-[var(--soul-status-ok)] tabular-nums">
                  {v.diagnostics.engineHealthPct}% Health
                </span>
              </div>

              <div className="space-y-1.5 text-[10px] font-mono">
                <div>
                  <div className="flex justify-between text-[var(--soul-fg-muted)] mb-0.5">
                    <span>OIL LIFE</span>
                    <span className="tabular-nums">{v.diagnostics.oilLifePct}%</span>
                  </div>
                  <div className="w-full bg-[var(--soul-bg-surface)] h-1 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--soul-action-bg)]" style={{ width: `${v.diagnostics.oilLifePct}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[var(--soul-fg-muted)] mb-0.5">
                    <span>BRAKE WEAR</span>
                    <span className="tabular-nums">{v.diagnostics.brakePadWearPct}%</span>
                  </div>
                  <div className="w-full bg-[var(--soul-bg-surface)] h-1 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${v.diagnostics.brakePadWearPct > 50 ? 'bg-[var(--soul-status-warn)]' : 'bg-[var(--soul-status-ok)]'}`}
                      style={{ width: `${v.diagnostics.brakePadWearPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
