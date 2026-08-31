import React from 'react';
import { 
  History, 
  Clock, 
  Download 
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';

interface TripHistoryTabProps {
  vehicle: Vehicle;
}

export const TripHistoryTab: React.FC<TripHistoryTabProps> = ({ vehicle }) => {
  const history = vehicle.routeHistory;

  return (
    <div className="space-y-4 text-[var(--soul-text-xs)]">
      {/* 1. Trip Summary Card */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 flex items-center justify-between shadow-soul-e1">
        <div>
          <div className="soul-micro flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
            TELEMETRY LOGBOOK
          </div>
          <div className="text-[var(--soul-fg-primary)] font-bold text-sm mt-1 font-mono tabular-nums">
            {vehicle.driver.tripsTodayCount} Completed Trips · {vehicle.driver.distanceDrivenTodayKm} km
          </div>
        </div>
        <button className="flex items-center gap-1.5 px-2.5 py-1 rounded-soul-xs bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] text-[var(--soul-fg-secondary)] text-[10px] font-semibold border border-[var(--soul-line)] transition font-mono">
          <Download className="w-3 h-3" />
          CSV EXPORT
        </button>
      </div>

      {/* 2. GPS Waypoint Logs (2-sec intervals) */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 space-y-2.5 shadow-soul-e1">
        <div className="soul-micro">
          GPS BREADCRUMBS (2S TELEMETRY STREAM)
        </div>

        <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
          {history.map((wp, idx) => (
            <div
              key={idx}
              className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line-subtle)] rounded-soul-sm p-2 flex items-center justify-between font-mono"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] flex items-center justify-center text-[9px] font-bold">
                  {history.length - idx}
                </div>
                <div>
                  <div className="text-[var(--soul-fg-primary)] font-semibold text-[11px] tabular-nums">
                    LAT {wp.lat.toFixed(5)} · LNG {wp.lng.toFixed(5)}
                  </div>
                  <div className="text-[10px] text-[var(--soul-fg-muted)] flex items-center gap-2 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />
                      {wp.timestamp}
                    </span>
                    <span>·</span>
                    <span className="text-[var(--soul-status-ok)] tabular-nums">{wp.speed} km/h</span>
                  </div>
                </div>
              </div>

              <div className="soul-micro">
                {idx === history.length - 1 ? (
                  <span className="px-1.5 py-0.2 bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] rounded-soul-xs font-bold">
                    LATEST PING
                  </span>
                ) : (
                  'LOGGED'
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
