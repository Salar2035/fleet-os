import React from 'react';
import { 
  Weight, 
  Flame, 
  TrendingUp, 
  Activity, 
  Clock, 
  Truck,
  Download
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface HaulageEfficiencyViewProps {
  vehicles: Vehicle[];
  onSelectVehicle: (id: string) => void;
}

export const HaulageEfficiencyView: React.FC<HaulageEfficiencyViewProps> = ({
  vehicles,
  onSelectVehicle
}) => {
  const haulers = vehicles.filter((v) => v.type === 'Ultra Haul Truck');
  const totalTonnesMoved = haulers.reduce((sum, v) => sum + v.tonnesMovedToday, 0);
  const avgTkph = Math.round(
    haulers.reduce((sum, v) => sum + v.sensors.tkphTireRating, 0) / (haulers.length || 1)
  );

  return (
    <div className="w-full h-[calc(100vh-96px)] overflow-y-auto p-6 bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--soul-fg-primary)] flex items-center gap-2.5">
              <Weight className="w-6 h-6 text-[var(--soul-accent)]" />
              Mine Haulage Productivity & TKPH Analytics
            </h1>
            <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] border border-[var(--soul-accent)]/30 font-bold">
              CYCLE TIME & PAYLOAD OPTIMIZER
            </span>
          </div>
          <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-muted)] mt-1">
            Real-time payload compliance, TKPH tire thermal ratings, haul ramp grade resistance, and shift cycle telemetry.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-1.5 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-sm text-xs font-bold shadow-soul-e1 transition font-mono">
          <Download className="w-4 h-4" />
          HAULAGE REPORT EXPORT
        </button>
      </div>

      {/* Production KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">TONNES MOVED TODAY</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-ok)] font-mono tabular-nums mt-1">
              {totalTonnesMoved.toLocaleString()} t
            </div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">TARGET: 12,000 T / SHIFT</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ok-bg)] flex items-center justify-center text-[var(--soul-status-ok)]">
            <Weight className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">FLEET AVERAGE TKPH</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-warn)] font-mono tabular-nums mt-1">
              {avgTkph} TKPH
            </div>
            <div className="soul-micro mt-1">SAFE THRESHOLD: &lt; 480 TKPH</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-warn-bg)] flex items-center justify-center text-[var(--soul-status-warn)]">
            <Flame className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">AVG HAUL CYCLE TIME</span>
            <div className="text-2xl font-extrabold text-[var(--soul-accent)] font-mono tabular-nums mt-1">21.4 mins</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">LOAD: 3.2M · HAUL: 12.8M · DUMP: 1.4M</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-accent-quiet)] flex items-center justify-center text-[var(--soul-accent)]">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">PAYLOAD COMPLIANCE (10/10/20)</span>
            <div className="text-2xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums mt-1">98.8%</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">0 OVERLOADS &gt; 120%</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-bg-sunken)] flex items-center justify-center text-[var(--soul-fg-primary)]">
            <Activity className="w-5 h-5 text-[var(--soul-accent)]" />
          </div>
        </div>
      </div>

      {/* Ultra Haul Trucks Real-time Roster Table */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1 text-[var(--soul-text-xs)]">
        <div className="flex items-center justify-between border-b border-[var(--soul-line)] pb-2.5">
          <div>
            <span className="font-bold text-sm text-[var(--soul-fg-primary)]">Ultra-Class Haul Fleet Telemetry</span>
            <p className="soul-micro mt-0.5">STRUT PAYLOAD · TIRE TKPH · GRADE % · CYCLE PHASE</p>
          </div>
          <span className="soul-micro">REAL-TIME CAN-BUS TELEMETRY</span>
        </div>

        <table className="w-full text-left">
          <thead className="bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] soul-micro border-b border-[var(--soul-line)]">
            <tr>
              <th className="p-2.5">HAUL TRUCK</th>
              <th className="p-2.5">OPERATOR</th>
              <th className="p-2.5">CYCLE PHASE</th>
              <th className="p-2.5">PAYLOAD WEIGHT</th>
              <th className="p-2.5">TKPH TIRE RATING</th>
              <th className="p-2.5">HAUL RAMP GRADE</th>
              <th className="p-2.5">FUEL BURN RATE</th>
              <th className="p-2.5">TONNES TODAY</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--soul-line-subtle)] text-[var(--soul-fg-secondary)] font-mono">
            {haulers.map((truck) => (
              <tr 
                key={truck.id} 
                onClick={() => onSelectVehicle(truck.id)}
                className="hover:bg-[var(--soul-bg-hover)] cursor-pointer transition"
              >
                <td className="p-2.5 font-bold text-[var(--soul-accent)]">{truck.code}</td>
                <td className="p-2.5 font-sans font-medium text-[var(--soul-fg-primary)]">{truck.driver.name}</td>
                <td className="p-2.5 font-sans">
                  <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-secondary)] border border-[var(--soul-line-subtle)] font-bold">
                    {truck.cyclePhase}
                  </span>
                </td>
                <td className="p-2.5 text-[var(--soul-fg-primary)] font-bold tabular-nums">
                  {truck.sensors.payloadTonnes} t <span className="text-[10px] text-[var(--soul-fg-muted)] font-normal">/ {truck.sensors.maxPayloadTonnes}t</span>
                </td>
                <td className="p-2.5 text-[var(--soul-status-warn)] font-bold tabular-nums">
                  {truck.sensors.tkphTireRating} TKPH
                </td>
                <td className="p-2.5">
                  <span className={truck.haulRoadGradePct > 8 ? 'text-[var(--soul-status-warn)] font-bold' : 'text-[var(--soul-fg-secondary)]'}>
                    {truck.haulRoadGradePct > 0 ? `+${truck.haulRoadGradePct}%` : `${truck.haulRoadGradePct}%`}
                  </span>
                </td>
                <td className="p-2.5 text-[var(--soul-fg-muted)] tabular-nums">{truck.sensors.fuelBurnRateLph} L/h</td>
                <td className="p-2.5 text-[var(--soul-status-ok)] font-bold tabular-nums">{truck.tonnesMovedToday.toLocaleString()} t</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
