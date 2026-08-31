import React from 'react';
import { 
  AlertOctagon, 
  Activity, 
  Layers, 
  Compass, 
  CheckCircle2, 
  AlertTriangle,
  Flame,
  Radio,
  Clock,
  Download
} from 'lucide-react';
import { Vehicle, GeofenceZone } from '../../types/fleet';

interface BlastDrillViewProps {
  vehicles: Vehicle[];
  onSelectVehicle: (id: string) => void;
}

export const BlastDrillView: React.FC<BlastDrillViewProps> = ({ vehicles, onSelectVehicle }) => {
  const drillRigs = vehicles.filter((v) => v.type === 'Autonomous Drill');

  return (
    <div className="w-full h-[calc(100vh-96px)] overflow-y-auto p-6 bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--soul-fg-primary)] flex items-center gap-2.5">
              <AlertOctagon className="w-6 h-6 text-[var(--soul-status-alert)]" />
              Drill & Blast Operations and Geotechnical Hub
            </h1>
            <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-status-alert-bg)] text-[var(--soul-status-alert)] border border-[var(--soul-status-alert)]/30 font-bold">
              BLAST SECTOR B-12 SCHEDULED (14:00 AWST)
            </span>
          </div>
          <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-muted)] mt-1">
            Real-time autonomous blast drill telemetry, borehole penetration logging, seismic slope radar monitoring, and exclusion perimeters.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-1.5 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-sm text-xs font-bold shadow-soul-e1 transition font-mono">
          <Download className="w-4 h-4" />
          EXPORT BLAST TIE-IN PLAN
        </button>
      </div>

      {/* Geotechnical & Blast Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">BOREHOLES DRILLED TODAY</span>
            <div className="text-2xl font-extrabold text-[var(--soul-accent)] font-mono tabular-nums mt-1">38 / 48 Holes</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">79.1% OF BLAST PATTERN COMPLETE</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-accent-quiet)] flex items-center justify-center text-[var(--soul-accent)]">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">SLOPE STABILITY RADAR</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-alert)] font-mono tabular-nums mt-1">1.8 mm/day</div>
            <div className="soul-micro text-[var(--soul-status-alert)] mt-1">BENCH 320 CREST DISPLACEMENT</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-alert-bg)] flex items-center justify-center text-[var(--soul-status-alert)]">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">EST. BROKEN ORE MASS</span>
            <div className="text-2xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums mt-1">182,400 tonnes</div>
            <div className="soul-micro mt-1">HIGH-GRADE HEMATITE (62.4% FE)</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-bg-sunken)] flex items-center justify-center text-[var(--soul-fg-primary)]">
            <Flame className="w-5 h-5 text-[var(--soul-status-warn)]" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">EXCLUSION CLEARANCE</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-warn)] font-mono tabular-nums mt-1">1 Rig Inside</div>
            <div className="soul-micro text-[var(--soul-status-warn)] mt-1">DRL-102 COMPLETING PATTERN</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-warn-bg)] flex items-center justify-center text-[var(--soul-status-warn)]">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Active Autonomous Drill Rigs Queue */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1 text-[var(--soul-text-xs)]">
        <div className="flex items-center justify-between border-b border-[var(--soul-line)] pb-2.5">
          <span className="font-bold text-sm text-[var(--soul-fg-primary)]">Autonomous Blast Drill Rigs Roster</span>
          <span className="soul-micro">TELE-REMOTE MESH TELEMETRY</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {drillRigs.map((rig) => (
            <div
              key={rig.id}
              onClick={() => onSelectVehicle(rig.id)}
              className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] hover:border-[var(--soul-accent)] rounded-soul-md p-3.5 space-y-3 cursor-pointer transition shadow-soul-e1"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[var(--soul-fg-primary)] text-sm">{rig.code}</span>
                    <span className="soul-micro px-1.5 py-0.2 bg-[var(--soul-status-alert-bg)] text-[var(--soul-status-alert)] rounded-soul-xs font-bold">
                      SLOPE WARNING
                    </span>
                  </div>
                  <p className="text-xs text-[var(--soul-fg-secondary)] mt-0.5">{rig.name}</p>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs font-bold text-[var(--soul-accent)]">Hole #B12-48</div>
                  <span className="soul-micro">16.4m / 18.0m</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-[var(--soul-bg-surface)] h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-[var(--soul-accent)]" style={{ width: '91%' }} />
              </div>

              <div className="pt-2 border-t border-[var(--soul-line-subtle)] flex items-center justify-between font-mono text-[10px] text-[var(--soul-fg-muted)]">
                <span>Penetration: <strong>1.2 m/min</strong></span>
                <span>Hyd Temp: <strong className="text-[var(--soul-status-warn)]">{rig.sensors.hydraulicTempC}°C</strong></span>
                <span>Buffer: <strong className="text-[var(--soul-status-ok)]">{rig.offlineBufferPacketCount} pkts</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
