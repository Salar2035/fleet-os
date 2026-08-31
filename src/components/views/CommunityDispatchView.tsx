import React, { useState } from 'react';
import { 
  Users, 
  Accessibility, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Plus, 
  ArrowRight, 
  Search, 
  Phone, 
  Clock, 
  HeartHandshake,
  Tag,
  Route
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

  // Collect all passengers across all community vehicles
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
    <div className="w-full h-[calc(100vh-64px)] overflow-y-auto p-6 bg-[#0b1320] text-slate-100 space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <Users className="w-7 h-7 text-cyan-400" />
              Community Transport & Passenger Dispatch Hub
            </h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Demand-Responsive Transit
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time passenger manifests, wheelchair accessibility routing, senior care shuttles, and scheduled pickups.
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-cyan-600/30 transition">
          <Plus className="w-4 h-4" />
          Book New Passenger Trip
        </button>
      </div>

      {/* High-Level Transit Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Passengers Onboard Now</div>
            <div className="text-2xl font-extrabold text-cyan-400 font-mono mt-1">
              {totalPassengersOnboard} Seated
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Across 3 active routes</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Wheelchair Transit (WAV)</div>
            <div className="text-2xl font-extrabold text-blue-400 font-mono mt-1">
              {totalWAVSlotsOccupied} / 5 Slots
            </div>
            <div className="text-[10px] text-emerald-400 mt-1">All hydraulic lifts verified</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Accessibility className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">On-Time Transit Rate</div>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">98.4%</div>
            <div className="text-[10px] text-emerald-400 mt-1">Avg stop dwell time: 92s</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Subsidized & Senior Rides</div>
            <div className="text-2xl font-extrabold text-purple-400 font-mono mt-1">84.0%</div>
            <div className="text-[10px] text-slate-400 mt-1">Community transit grants active</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <HeartHandshake className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Active Transit Shuttles Roster */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {communityVehicles.map((v) => {
          const capPct = Math.round((v.manifest.currentCount / v.manifest.maxCapacity) * 100);
          return (
            <div
              key={v.id}
              onClick={() => onSelectVehicle(v.id)}
              className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-5 space-y-3 cursor-pointer shadow-xl transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-white text-sm">{v.code}</span>
                    <span className="text-[10px] bg-cyan-500/20 text-cyan-300 font-bold px-1.5 py-0.5 rounded">
                      {v.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium mt-0.5">{v.name}</p>
                </div>
                <div className="text-right font-mono">
                  <div className="text-sm font-bold text-white">{v.manifest.currentCount}/{v.manifest.maxCapacity}</div>
                  <span className="text-[10px] text-slate-400">Occupancy</span>
                </div>
              </div>

              {/* Occupancy bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full ${capPct > 80 ? 'bg-amber-500' : 'bg-cyan-500'}`}
                  style={{ width: `${capPct}%` }}
                />
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                <span>Driver: <strong>{v.driver.name}</strong></span>
                <span className="text-[10px] text-blue-400 font-bold flex items-center gap-1">
                  <Accessibility className="w-3 h-3" />
                  {v.manifest.wheelchairsOnboard} WAV Onboard
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Booked Passenger Manifest Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-sm text-white">Central Passenger Manifest & Booking Schedule</h3>
            <p className="text-slate-400 text-[11px]">Real-time boarding status and assistance requirements</p>
          </div>

          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search passenger, stop or van..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-950 text-slate-400 text-[10px] uppercase tracking-wider">
            <tr>
              <th className="p-3">Passenger</th>
              <th className="p-3">Vehicle Assigned</th>
              <th className="p-3">Pickup Location</th>
              <th className="p-3">Dropoff Destination</th>
              <th className="p-3">Schedule</th>
              <th className="p-3">WAV / Special Needs</th>
              <th className="p-3">Fare Status</th>
              <th className="p-3">Boarding Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {filteredBookings.map((b) => (
              <tr key={b.id} className="hover:bg-slate-800/40 transition">
                <td className="p-3 font-semibold text-white">{b.name}</td>
                <td className="p-3 font-mono font-bold text-cyan-400">{b.vehicleCode}</td>
                <td className="p-3 text-emerald-400 font-medium">{b.pickupStop}</td>
                <td className="p-3 text-blue-400 font-medium">{b.dropoffStop}</td>
                <td className="p-3 font-mono text-slate-400">{b.scheduledPickup} → {b.scheduledDropoff}</td>
                <td className="p-3">
                  {b.requiresWheelchair ? (
                    <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold text-[10px] flex items-center gap-1 w-fit">
                      <Accessibility className="w-3 h-3" />
                      WAV Assist
                    </span>
                  ) : (
                    <span className="text-slate-400">Standard</span>
                  )}
                </td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                    {b.fareStatus}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1.5">
                    {b.status === 'scheduled' && (
                      <button
                        onClick={() => updatePassengerStatus(b.vehicleId, b.id, 'boarded')}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-bold shadow"
                      >
                        Board
                      </button>
                    )}
                    {b.status === 'boarded' && (
                      <button
                        onClick={() => updatePassengerStatus(b.vehicleId, b.id, 'dropped_off')}
                        className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[10px] font-bold shadow"
                      >
                        Complete
                      </button>
                    )}
                    {b.status === 'dropped_off' && (
                      <span className="text-slate-500 font-medium text-[10px]">Dropped Off</span>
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
