import React, { useState } from 'react';
import { 
  Users, 
  Accessibility, 
  MapPin, 
  ArrowRight, 
  HeartHandshake
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';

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
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-6 text-center text-[var(--soul-text-xs)]">
        <Users className="w-8 h-8 text-[var(--soul-fg-muted)] mx-auto mb-2" />
        <h4 className="font-bold text-[var(--soul-fg-primary)] text-sm">Commercial Freight / Haul Asset</h4>
        <p className="text-[var(--soul-fg-muted)] mt-1 max-w-xs mx-auto">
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
    <div className="space-y-4 text-[var(--soul-text-xs)]">
      {/* 1. Live Capacity & WAV Status Header */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 space-y-3 shadow-soul-e1">
        <div className="flex items-center justify-between">
          <span className="soul-micro flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
            TRANSIT PASSENGER CAPACITY
          </span>
          <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] border border-[var(--soul-accent)]/30 font-bold">
            COMMUNITY TRANSIT
          </span>
        </div>

        {/* Capacity Gauges */}
        <div className="grid grid-cols-2 gap-3">
          {/* Seated */}
          <div className="bg-[var(--soul-bg-sunken)] p-2.5 rounded-soul-md border border-[var(--soul-line-subtle)]">
            <div className="flex items-center justify-between text-[var(--soul-fg-muted)] mb-1">
              <span className="soul-micro">SEATED</span>
              <span className="font-mono text-[var(--soul-accent)] font-bold tabular-nums">{occupancyPct}%</span>
            </div>
            <div className="text-xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums">
              {manifest.currentCount} <span className="text-xs text-[var(--soul-fg-muted)] font-normal">/ {manifest.maxCapacity} Max</span>
            </div>
            <div className="w-full bg-[var(--soul-bg-surface)] h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className={`h-full ${occupancyPct > 90 ? 'bg-[var(--soul-status-warn)]' : 'bg-[var(--soul-accent)]'}`}
                style={{ width: `${occupancyPct}%` }}
              />
            </div>
          </div>

          {/* Wheelchair Accessible Slots */}
          <div className="bg-[var(--soul-bg-sunken)] p-2.5 rounded-soul-md border border-[var(--soul-line-subtle)]">
            <div className="flex items-center justify-between text-[var(--soul-fg-muted)] mb-1">
              <span className="soul-micro flex items-center gap-1">
                <Accessibility className="w-3 h-3 text-[var(--soul-action-bg)]" />
                WAV SLOTS
              </span>
              <span className="font-mono text-[var(--soul-action-bg)] font-bold tabular-nums">
                {manifest.wheelchairsOnboard} / {manifest.maxWheelchairSlots}
              </span>
            </div>
            <div className="text-xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums">
              {manifest.wheelchairsOnboard} <span className="text-xs text-[var(--soul-fg-muted)] font-normal">Active WAV</span>
            </div>
            <div className="w-full bg-[var(--soul-bg-surface)] h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-[var(--soul-action-bg)]"
                style={{ width: `${(manifest.wheelchairsOnboard / manifest.maxWheelchairSlots) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Approaching Scheduled Stop Card */}
      {manifest.nextStop && (
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-accent)]/40 rounded-soul-lg p-3 shadow-soul-e1">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="soul-micro text-[var(--soul-accent)] flex items-center gap-1.5 font-bold">
              <MapPin className="w-3.5 h-3.5 text-[var(--soul-accent)]" />
              APPROACHING SCHEDULED STOP
            </span>
            <span className="soul-micro font-mono bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] px-2 py-0.5 rounded-soul-xs font-bold tabular-nums">
              ETA: {manifest.nextStop.etaMinutes} MIN ({manifest.nextStop.distanceKm} KM)
            </span>
          </div>
          <div className="text-[var(--soul-text-sm)] font-bold text-[var(--soul-fg-primary)] mt-1">{manifest.nextStop.name}</div>
          <div className="text-[11px] text-[var(--soul-fg-secondary)] mt-1 flex items-center gap-2">
            <span className="soul-micro px-1.5 py-0.5 bg-[var(--soul-action-bg)]/15 text-[var(--soul-action-bg)] rounded-soul-xs font-semibold">
              {manifest.nextStop.action}
            </span>
            <span>{manifest.nextStop.passengerChanges}</span>
          </div>
        </div>
      )}

      {/* 3. Passenger Manifest Roster */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3.5 space-y-2.5 shadow-soul-e1">
        <div className="flex items-center justify-between">
          <span className="soul-micro">
            PASSENGER ROSTER ({manifest.passengers.length} BOOKED)
          </span>
          <input
            type="text"
            placeholder="Search passenger..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] rounded-soul-sm px-2 py-1 text-[11px] text-[var(--soul-fg-primary)] placeholder-[var(--soul-fg-muted)] w-36 focus:outline-none focus:border-[var(--soul-accent)]"
          />
        </div>

        <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
          {filteredPassengers.map((p) => {
            const isBoarded = p.status === 'boarded';
            const isScheduled = p.status === 'scheduled';
            const isDroppedOff = p.status === 'dropped_off';

            return (
              <div
                key={p.id}
                className={`p-2.5 rounded-soul-md border transition ${
                  isBoarded
                    ? 'bg-[var(--soul-bg-sunken)] border-[var(--soul-accent)]/40'
                    : isDroppedOff
                    ? 'bg-[var(--soul-bg-sunken)] border-[var(--soul-line-subtle)] opacity-50'
                    : 'bg-[var(--soul-bg-sunken)] border-[var(--soul-line)]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[var(--soul-fg-primary)] text-xs">{p.name}</span>
                      {p.requiresWheelchair && (
                        <span className="soul-micro px-1 py-0.2 bg-[var(--soul-action-bg)]/20 text-[var(--soul-action-bg)] rounded-soul-xs font-bold flex items-center gap-0.5">
                          <Accessibility className="w-2.5 h-2.5" />
                          WAV
                        </span>
                      )}
                      <span className="soul-micro px-1 py-0.2 rounded-soul-xs bg-[var(--soul-bg-surface)] text-[var(--soul-fg-muted)] font-mono">
                        {p.fareStatus}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-[10px] text-[var(--soul-fg-secondary)]">
                      <span className="text-[var(--soul-status-ok)]">Pickup: {p.pickupStop}</span>
                      <ArrowRight className="w-2.5 h-2.5 text-[var(--soul-fg-muted)]" />
                      <span className="text-[var(--soul-accent)]">Drop: {p.dropoffStop}</span>
                    </div>

                    {p.specialAssistance && (
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-[var(--soul-status-warn)] font-medium">
                        <HeartHandshake className="w-3 h-3 text-[var(--soul-status-warn)]" />
                        Assist: {p.specialAssistance}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={`soul-micro px-1.5 py-0.5 rounded-soul-xs font-bold ${
                        isBoarded
                          ? 'bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)]'
                          : isScheduled
                          ? 'bg-[var(--soul-status-warn-bg)] text-[var(--soul-status-warn)]'
                          : 'bg-[var(--soul-bg-surface)] text-[var(--soul-fg-muted)]'
                      }`}
                    >
                      {p.status.replace('_', ' ')}
                    </span>

                    <div className="flex items-center gap-1">
                      {isScheduled && (
                        <button
                          onClick={() => updatePassengerStatus(vehicle.id, p.id, 'boarded')}
                          className="px-2 py-0.5 bg-[var(--soul-status-ok)] hover:bg-[var(--soul-jade-600)] text-slate-950 font-bold rounded-soul-xs text-[10px] transition shadow-soul-e1"
                        >
                          Board
                        </button>
                      )}
                      {isBoarded && (
                        <button
                          onClick={() => updatePassengerStatus(vehicle.id, p.id, 'dropped_off')}
                          className="px-2 py-0.5 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white font-bold rounded-soul-xs text-[10px] transition shadow-soul-e1"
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
