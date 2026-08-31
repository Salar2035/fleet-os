import React, { useState } from 'react';
import { 
  Users, 
  Accessibility, 
  MapPin, 
  Phone, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Search, 
  UserCheck, 
  ArrowRight, 
  Plus, 
  HeartHandshake,
  Tag
} from 'lucide-react';
import { Vehicle, Passenger } from '../../../types/fleet';

interface PassengerManifestTabProps {
  vehicle: Vehicle;
  updatePassengerStatus: (vehicleId: string, passengerId: string, newStatus: 'boarded' | 'scheduled' | 'dropped_off' | 'no_show') => void;
}

export const PassengerManifestTab: React.FC<PassengerManifestTabProps> = ({
  vehicle,
  updatePassengerStatus
}) => {
  const manifest = vehicle.manifest;
  const [filterQuery, setFilterQuery] = useState('');

  if (!manifest || !manifest.isCommunityTransport) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 text-center text-xs">
        <Users className="w-10 h-10 text-slate-500 mx-auto mb-3" />
        <h4 className="font-bold text-slate-200 text-sm">Commercial Freight / Cargo Asset</h4>
        <p className="text-slate-400 mt-1 max-w-sm mx-auto">
          This vehicle is registered under Commercial Hauling and does not carry passenger manifests.
        </p>
      </div>
    );
  }

  const occupancyPct = Math.round((manifest.currentCount / manifest.maxCapacity) * 100);
  const filteredPassengers = manifest.passengers.filter(
    (p) =>
      p.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.pickupStop.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.dropoffStop.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="space-y-4 text-xs">
      {/* Community Transport Occupancy & Wheelchair Capacity Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-[11px] text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-4 h-4 text-cyan-400" />
            Live Passenger Capacity & Boarding
          </div>
          <span className="text-[10px] bg-cyan-500/10 text-cyan-400 font-semibold px-2 py-0.5 rounded border border-cyan-500/30">
            Community Transit Enabled
          </span>
        </div>

        {/* Capacity Gauges */}
        <div className="grid grid-cols-2 gap-3">
          {/* Passenger Occupancy */}
          <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span>Seated Passengers</span>
              <span className="font-mono text-cyan-300 font-bold">{occupancyPct}% Full</span>
            </div>
            <div className="text-xl font-extrabold text-white font-mono">
              {manifest.currentCount} <span className="text-xs text-slate-400 font-normal">/ {manifest.maxCapacity} Max</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
              <div
                className={`h-full ${occupancyPct > 90 ? 'bg-amber-500' : 'bg-cyan-500'}`}
                style={{ width: `${occupancyPct}%` }}
              />
            </div>
          </div>

          {/* Wheelchair Accessible Slots */}
          <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="flex items-center gap-1">
                <Accessibility className="w-3.5 h-3.5 text-blue-400" />
                Wheelchair Slots
              </span>
              <span className="font-mono text-blue-300 font-bold">
                {manifest.wheelchairsOnboard} / {manifest.maxWheelchairSlots}
              </span>
            </div>
            <div className="text-xl font-extrabold text-white font-mono">
              {manifest.wheelchairsOnboard} <span className="text-xs text-slate-400 font-normal">Active WAV</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-blue-500"
                style={{ width: `${(manifest.wheelchairsOnboard / manifest.maxWheelchairSlots) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Approaching Stop Card */}
      {manifest.nextStop && (
        <div className="bg-gradient-to-r from-blue-950/50 via-slate-900 to-slate-900 border border-blue-500/30 rounded-xl p-3.5">
          <div className="flex items-center justify-between text-[11px] text-blue-300 font-semibold mb-1">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
              Approaching Scheduled Stop
            </span>
            <span className="text-white font-mono bg-blue-600/30 px-2 py-0.5 rounded">
              ETA: {manifest.nextStop.etaMinutes} min ({manifest.nextStop.distanceKm} km)
            </span>
          </div>
          <div className="text-sm font-bold text-white mt-1">{manifest.nextStop.name}</div>
          <div className="text-[11px] text-slate-300 mt-1 flex items-center gap-2">
            <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-300 rounded font-medium text-[10px]">
              {manifest.nextStop.action}
            </span>
            <span>{manifest.nextStop.passengerChanges}</span>
          </div>
        </div>
      )}

      {/* Passenger Manifest Roster & Actions */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-[11px] text-slate-300 uppercase tracking-wider">
            Passenger Manifest ({manifest.passengers.length} Booked)
          </div>
          <input
            type="text"
            placeholder="Filter passenger or stop..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[11px] text-slate-200 placeholder-slate-500 w-44 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Passenger Cards */}
        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
          {filteredPassengers.map((p) => {
            const isBoarded = p.status === 'boarded';
            const isScheduled = p.status === 'scheduled';
            const isDroppedOff = p.status === 'dropped_off';

            return (
              <div
                key={p.id}
                className={`p-3 rounded-lg border transition-all ${
                  isBoarded
                    ? 'bg-slate-950/80 border-cyan-500/40'
                    : isDroppedOff
                    ? 'bg-slate-950/40 border-slate-800 opacity-60'
                    : 'bg-slate-950/60 border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-xs">{p.name}</span>
                      {p.requiresWheelchair && (
                        <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 rounded text-[9px] font-bold flex items-center gap-0.5">
                          <Accessibility className="w-2.5 h-2.5" />
                          WAV Required
                        </span>
                      )}
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                        {p.fareStatus}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-300">
                      <span className="text-emerald-400 font-medium">Pickup: {p.pickupStop}</span>
                      <ArrowRight className="w-3 h-3 text-slate-500" />
                      <span className="text-blue-400 font-medium">Drop: {p.dropoffStop}</span>
                    </div>

                    {p.specialAssistance && (
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-300/90 font-medium">
                        <HeartHandshake className="w-3 h-3 text-amber-400" />
                        Assist: {p.specialAssistance}
                      </div>
                    )}
                  </div>

                  {/* Status Badges & Quick Action */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        isBoarded
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : isScheduled
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {p.status.replace('_', ' ')}
                    </span>

                    {/* Interactive Boarding Toggles */}
                    <div className="flex items-center gap-1">
                      {isScheduled && (
                        <button
                          onClick={() => updatePassengerStatus(vehicle.id, p.id, 'boarded')}
                          className="px-2 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-bold transition shadow"
                        >
                          Board
                        </button>
                      )}
                      {isBoarded && (
                        <button
                          onClick={() => updatePassengerStatus(vehicle.id, p.id, 'dropped_off')}
                          className="px-2 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[10px] font-bold transition shadow"
                        >
                          Drop Off
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
