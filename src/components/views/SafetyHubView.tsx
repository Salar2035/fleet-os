import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Video, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  PhoneOff, 
  Sparkles, 
  UserCheck, 
  Play, 
  X, 
  Filter, 
  Search,
  ExternalLink
} from 'lucide-react';
import { AISafetyEvent, Vehicle } from '../../types/fleet';

interface SafetyHubViewProps {
  safetyEvents: AISafetyEvent[];
  setSafetyEvents: React.Dispatch<React.SetStateAction<AISafetyEvent[]>>;
  vehicles: Vehicle[];
  onSelectVehicle: (id: string) => void;
}

export const SafetyHubView: React.FC<SafetyHubViewProps> = ({
  safetyEvents,
  setSafetyEvents,
  vehicles,
  onSelectVehicle
}) => {
  const [selectedEvent, setSelectedEvent] = useState<AISafetyEvent | null>(null);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'events' | 'scorecards' | 'coaching'>('events');

  const filteredEvents = safetyEvents.filter((evt) => {
    if (filterSeverity === 'all') return true;
    return evt.severity === filterSeverity;
  });

  const handleUpdateStatus = (eventId: string, newStatus: 'needs_review' | 'coached' | 'dismissed') => {
    setSafetyEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, status: newStatus } : e))
    );
    if (selectedEvent && selectedEvent.id === eventId) {
      setSelectedEvent({ ...selectedEvent, status: newStatus });
    }
  };

  return (
    <div className="w-full h-[calc(100vh-64px)] overflow-y-auto p-6 bg-[#0b1320] text-slate-100 space-y-6">
      {/* Top Banner & KPI Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <ShieldAlert className="w-7 h-7 text-blue-500" />
              AI Safety & Smart Dashcam Hub
            </h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
              Motive AI Vision v4.2
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Continuous real-time computer vision detection of distracted driving, phone usage, tailgating, and harsh braking.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('events')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'events' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Safety Incidents ({safetyEvents.length})
          </button>
          <button
            onClick={() => setActiveTab('scorecards')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'scorecards' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Driver Scorecards
          </button>
          <button
            onClick={() => setActiveTab('coaching')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'coaching' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Coaching Queue (1)
          </button>
        </div>
      </div>

      {/* High-Level Safety Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Fleet Safety Score</div>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">94.8 / 100</div>
            <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
              <span>↑ +2.4% vs last week</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">AI Flagged Incidents (24h)</div>
            <div className="text-2xl font-extrabold text-amber-400 font-mono mt-1">{safetyEvents.length} Events</div>
            <div className="text-[10px] text-slate-400 mt-1">1 Critical, 2 Warnings</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Distracted Driving Rate</div>
            <div className="text-2xl font-extrabold text-blue-400 font-mono mt-1">0.12 / 1000km</div>
            <div className="text-[10px] text-emerald-400 mt-1">92% Lower than industry avg</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs font-medium">Coaching Completed</div>
            <div className="text-2xl font-extrabold text-white font-mono mt-1">92.0%</div>
            <div className="text-[10px] text-slate-400 mt-1">Automated 1-on-1 video reviews</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-medium flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-blue-400" />
                Filter Severity:
              </span>
              {['all', 'critical', 'warning', 'moderate'].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setFilterSeverity(sev)}
                  className={`px-3 py-1 rounded-lg capitalize font-semibold transition ${
                    filterSeverity === sev
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-400 font-mono">
              Showing {filteredEvents.length} AI Event Records
            </div>
          </div>

          {/* Incidents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-xl overflow-hidden shadow-xl cursor-pointer group transition-all"
              >
                {/* Video Thumbnail with Play Button */}
                <div className="relative aspect-video bg-slate-950">
                  <img
                    src={evt.videoThumbnail}
                    alt={evt.type}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/60 p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                          evt.severity === 'critical'
                            ? 'bg-rose-500/30 text-rose-300 border-rose-500'
                            : 'bg-amber-500/30 text-amber-300 border-amber-500'
                        }`}
                      >
                        {evt.severity}
                      </span>
                      <span className="text-[10px] bg-slate-950/80 text-white font-mono px-2 py-0.5 rounded backdrop-blur-sm">
                        {evt.videoDurationSec}s Clip
                      </span>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-blue-600/90 group-hover:bg-blue-500 text-white flex items-center justify-center self-center shadow-lg transition transform group-hover:scale-110">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-300 font-mono">
                      <span>AI Conf: {evt.aiConfidencePct}%</span>
                      <span>{evt.timestamp}</span>
                    </div>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-white capitalize">
                      {evt.type.replace('_', ' ')}
                    </h3>
                    <span className="font-mono text-slate-400 text-[11px]">{evt.vehicleCode}</span>
                  </div>

                  <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed">{evt.notes}</p>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2">
                      <img
                        src={evt.driverAvatar}
                        alt={evt.driverName}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span className="text-slate-200 font-medium">{evt.driverName}</span>
                    </div>

                    <span
                      className={`font-semibold uppercase text-[10px] px-2 py-0.5 rounded ${
                        evt.status === 'needs_review'
                          ? 'bg-rose-500/20 text-rose-400'
                          : evt.status === 'coached'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {evt.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Driver Scorecards Tab */}
      {activeTab === 'scorecards' && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden shadow-xl text-xs">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-sm text-white">Driver Performance & Safety Roster</h3>
            <span className="text-slate-400">Ranked by 30-day telematics safety score</span>
          </div>

          <table className="w-full text-left">
            <thead className="bg-slate-950 text-slate-400 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="p-3">Driver</th>
                <th className="p-3">Assigned Asset</th>
                <th className="p-3">Safety Score</th>
                <th className="p-3">Distractions</th>
                <th className="p-3">Harsh Braking</th>
                <th className="p-3">Coaching Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {vehicles.map((v) => (
                <tr key={v.driver.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 flex items-center gap-3">
                    <img src={v.driver.avatar} alt={v.driver.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-white">{v.driver.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{v.driver.licenseNumber}</div>
                    </div>
                  </td>
                  <td className="p-3 font-mono font-bold text-blue-400">{v.code}</td>
                  <td className="p-3">
                    <span className="font-extrabold text-sm font-mono text-emerald-400">
                      {v.driver.safetyScore} / 100
                    </span>
                  </td>
                  <td className="p-3 text-slate-300">0 events</td>
                  <td className="p-3 text-slate-300">0 events</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                      Compliant
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Video Playback & Review Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl space-y-4">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-base text-white capitalize">
                  {selectedEvent.type.replace('_', ' ')} Review • {selectedEvent.vehicleCode}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4 text-xs">
              <div className="aspect-video bg-slate-950 rounded-xl overflow-hidden relative border border-slate-800">
                <img
                  src={selectedEvent.videoThumbnail}
                  alt="Incident video preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="p-4 rounded-full bg-blue-600 text-white shadow-2xl cursor-pointer hover:scale-110 transition">
                    <Play className="w-8 h-8 ml-1" />
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-white text-xs">Incident AI Report & Telemetry</div>
                <p className="text-slate-300 leading-relaxed">{selectedEvent.notes}</p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 font-mono text-[11px]">
                  <div>Speed: <strong className="text-white">{selectedEvent.speedKmh} km/h</strong></div>
                  <div>Location: <strong className="text-white">{selectedEvent.location}</strong></div>
                  <div>AI Confidence: <strong className="text-emerald-400">{selectedEvent.aiConfidencePct}%</strong></div>
                </div>
              </div>

              {/* Coaching Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => handleUpdateStatus(selectedEvent.id, 'dismissed')}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition"
                >
                  Dismiss False Positive
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedEvent.id, 'coached')}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow-lg shadow-emerald-600/30"
                >
                  Send to Driver App Coaching
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
