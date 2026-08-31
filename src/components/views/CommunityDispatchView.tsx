import React, { useState } from 'react';
import { 
  Users, 
  Accessibility, 
  Plus, 
  ArrowRight, 
  Search, 
  Clock, 
  HeartHandshake
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface CommunityDispatchViewProps {
  vehicles: Vehicle[];
  onSelectVehicle: (id: string) => void;
  updatePassengerStatus: (vehicleId: string, passengerId: string, newStatus: 'boarded' | 'scheduled' | 'dropped_off' | 'no_show') => void;
}

export const CommunityDispatchView: React.FC<CommunityDispatchViewProps> = ({
  vehicles,
  onSelectVehicle,
  updatePassengerStatus
}) => {
  const communityVehicles = vehicles.filter((v) => v.manifest?.isCommunityTransport);
  const [searchQuery, setSearchQuery] = useState('');

  const allBookings = communityVehicles.flatMap((v) =>
    v.manifest.passengers.map((p) => ({
      ...p,
      vehicleId: v.id,
      vehicleCode: v.code,
      vehicleName: v.name,
      driverName: v.driver.name
    }))
  );

  const filteredBookings = allBookings.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.pickupStop.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.dropoffStop.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.vehicleCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPassengersOnboard = communityVehicles.reduce(
    (sum, v) => sum + (v.manifest.currentCount || 0),
    0
  );
  const totalWAVSlotsOccupied = communityVehicles.reduce(
    (sum, v) => sum + (v.manifest.wheelchairsOnboard || 0),
    0
  );

  return (
    <div className="w-full h-[calc(100vh-96px)] overflow-y-auto p-6 bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--soul-fg-primary)] flex items-center gap-2.5">
              <Users className="w-6 h-6 text-[var(--soul-accent)]" />
              Community Transport & Passenger Dispatch
            </h1>
            <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] border border-[var(--soul-accent)]/30 font-bold">
              DEMAND-RESPONSIVE TRANSIT (DRT)
            </span>
          </div>
          <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-muted)] mt-1">
            Real-time passenger manifests, wheelchair accessibility routing, senior care shuttles, and scheduled pickups.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-1.5 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-sm text-xs font-bold shadow-soul-e1 transition">
          <Plus className="w-4 h-4" />
          Book Passenger Trip
        </button>
      </div>

      {/* KPI Tiles (Soul §10.4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">PASSENGERS ONBOARD</span>
            <div className="text-2xl font-extrabold text-[var(--soul-accent)] font-mono tabular-nums mt-1">
              {totalPassengersOnboard} Seated
            </div>
            <div className="soul-micro mt-1">ACROSS 3 ROUTES</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-accent-quiet)] flex items-center justify-center text-[var(--soul-accent)]">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">WAV WHEELCHAIR SLOTS</span>
            <div className="text-2xl font-extrabold text-[var(--soul-action-bg)] font-mono tabular-nums mt-1">
              {totalWAVSlotsOccupied} / 5 Active
            </div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">HYDRAULIC LIFTS VERIFIED</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-action-bg)]/15 flex items-center justify-center text-[var(--soul-action-bg)]">
            <Accessibility className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">ON-TIME TRANSIT RATE</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-ok)] font-mono tabular-nums mt-1">98.4%</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">DWELL TIME: 92S BASIS</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ok-bg)] flex items-center justify-center text-[var(--soul-status-ok)]">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">SUBSIDIZED SENIOR RIDES</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-ai)] font-mono tabular-nums mt-1">84.0%</div>
            <div className="soul-micro mt-1">COMMUNITY GRANTS BASIS</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ai-bg)] flex items-center justify-center text-[var(--soul-status-ai)]">
            <HeartHandshake className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Central Booking Table */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1 text-[var(--soul-text-xs)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--soul-line)] pb-2.5">
          <div>
            <span className="font-bold text-sm text-[var(--soul-fg-primary)]">Passenger Manifest & Dispatch Queue</span>
            <p className="soul-micro mt-0.5">BOARDING VERIFICATION AND WAV SPECIAL ASSISTANCE</p>
          </div>

          <div className="relative w-60">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--soul-fg-muted)]" />
            <input
              type="text"
              placeholder="Search passenger, stop or van..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] rounded-soul-sm pl-8 pr-2.5 py-1 text-xs text-[var(--soul-fg-primary)] placeholder-[var(--soul-fg-muted)] focus:outline-none focus:border-[var(--soul-accent)]"
            />
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] soul-micro border-b border-[var(--soul-line)]">
            <tr>
              <th className="p-2.5">PASSENGER</th>
              <th className="p-2.5">VEHICLE</th>
              <th className="p-2.5">PICKUP</th>
              <th className="p-2.5">DROPOFF</th>
              <th className="p-2.5">SCHEDULE</th>
              <th className="p-2.5">WAV / ASSIST</th>
              <th className="p-2.5">FARE</th>
              <th className="p-2.5">BOARDING ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--soul-line-subtle)] text-[var(--soul-fg-secondary)] font-mono">
            {filteredBookings.map((b) => (
              <tr key={b.id} className="hover:bg-[var(--soul-bg-hover)] transition">
                <td className="p-2.5 font-sans font-semibold text-[var(--soul-fg-primary)]">{b.name}</td>
                <td className="p-2.5 font-bold text-[var(--soul-accent)]">{b.vehicleCode}</td>
                <td className="p-2.5 font-sans text-[var(--soul-status-ok)]">{b.pickupStop}</td>
                <td className="p-2.5 font-sans text-[var(--soul-accent)]">{b.dropoffStop}</td>
                <td className="p-2.5 text-[var(--soul-fg-muted)]">{b.scheduledPickup} → {b.scheduledDropoff}</td>
                <td className="p-2.5">
                  {b.requiresWheelchair ? (
                    <span className="soul-micro px-1.5 py-0.5 rounded-soul-xs bg-[var(--soul-action-bg)]/20 text-[var(--soul-action-bg)] font-bold flex items-center gap-1 w-fit">
                      <Accessibility className="w-3 h-3" />
                      WAV ASSIST
                    </span>
                  ) : (
                    <span className="soul-micro">STANDARD</span>
                  )}
                </td>
                <td className="p-2.5">
                  <span className="soul-micro px-1.5 py-0.2 rounded-soul-xs bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)]">
                    {b.fareStatus}
                  </span>
                </td>
                <td className="p-2.5">
                  <div className="flex items-center gap-1">
                    {b.status === 'scheduled' && (
                      <button
                        onClick={() => updatePassengerStatus(b.vehicleId, b.id, 'boarded')}
                        className="px-2 py-0.5 bg-[var(--soul-status-ok)] hover:bg-[var(--soul-jade-600)] text-slate-950 rounded-soul-xs text-[10px] font-bold shadow-soul-e1"
                      >
                        Board
                      </button>
                    )}
                    {b.status === 'boarded' && (
                      <button
                        onClick={() => updatePassengerStatus(b.vehicleId, b.id, 'dropped_off')}
                        className="px-2 py-0.5 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-xs text-[10px] font-bold shadow-soul-e1"
                      >
                        Complete
                      </button>
                    )}
                    {b.status === 'dropped_off' && (
                      <span className="soul-micro text-[var(--soul-fg-muted)]">DROPPED OFF</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
