import React from 'react';
import { 
  History, 
  MapPin, 
  Clock, 
  Gauge, 
  TrendingUp, 
  Calendar, 
  Download 
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';

interface TripHistoryTabProps {
  vehicle: Vehicle;
}

export const TripHistoryTab: React.FC<TripHistoryTabProps> = ({ vehicle }) => {
  const history = vehicle.routeHistory;

  return (
    <div className="space-y-4 text-xs">
      {/* Trip Summary Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-blue-400" />
            Today's Telemetry Log
          </div>
          <div className="text-white font-bold text-sm mt-1">
            {vehicle.driver.tripsTodayCount} Completed Trips • {vehicle.driver.distanceDrivenTodayKm} km
          </div>
        </div>
        <button className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-semibold border border-slate-700 transition">
          <Download className="w-3 h-3" />
          Export CSV
        </button>
      </div>

      {/* GPS Waypoint Breadcrumb Trail List */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Recent GPS Breadcrumbs (2-Sec Interval)
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {history.map((wp, idx) => (
            <div
              key={idx}
              className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-2.5 flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center font-mono text-[10px] font-bold">
                  {history.length - idx}
                </div>
                <div>
                  <div className="font-mono text-slate-200 font-semibold text-[11px]">
                    Lat: {wp.lat.toFixed(5)}, Lng: {wp.lng.toFixed(5)}
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />
                      {wp.timestamp}
                    </span>
                    <span>•</span>
                    <span className="text-emerald-400 font-mono font-medium">{wp.speed} km/h</span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-mono">
                {idx === history.length - 1 ? (
                  <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded font-bold">
                    Latest Ping
                  </span>
                ) : (
                  'Logged'
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
