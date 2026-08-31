import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Video, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  UserCheck, 
  Play, 
  X, 
  Filter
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
    <div className="w-full h-[calc(100vh-96px)] overflow-y-auto p-6 bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] space-y-6">
      {/* 1. Header Banner & Soul Tab Switching */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--soul-fg-primary)] flex items-center gap-2.5">
              <ShieldAlert className="w-6 h-6 text-[var(--soul-action-bg)]" />
              AI Safety & Smart Dashcam Hub
            </h1>
            <span className="soul-modelled-badge">
              AI VISION MODELLED
            </span>
          </div>
          <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-muted)] mt-1">
            Real-time computer vision detection of distracted driving, phone usage, tailgating, and harsh deceleration events.
          </p>
        </div>

        {/* View Tabs (Soul §10.14) */}
        <div className="flex items-center bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] p-0.5 rounded-soul-sm">
          {(['events', 'scorecards', 'coaching'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-soul-xs text-xs font-semibold capitalize transition ${
                activeTab === tab
                  ? 'bg-[var(--soul-action-bg)] text-white shadow-soul-e1'
                  : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
              }`}
            >
              {tab === 'events' ? `Events (${safetyEvents.length})` : tab}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Stat Tiles (Soul §10.4 KPI Tiles) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">FLEET SAFETY SCORE</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-ok)] font-mono tabular-nums mt-1">94.8 / 100</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">▲ +2.4% VS LAST MONTH</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ok-bg)] flex items-center justify-center text-[var(--soul-status-ok)]">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">FLAGGED INCIDENTS (24H)</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-warn)] font-mono tabular-nums mt-1">{safetyEvents.length} Events</div>
            <div className="soul-micro mt-1">1 CRITICAL · 2 WARNINGS</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-warn-bg)] flex items-center justify-center text-[var(--soul-status-warn)]">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">DISTRACTION RATE</span>
            <div className="text-2xl font-extrabold text-[var(--soul-action-bg)] font-mono tabular-nums mt-1">0.12 / 1000km</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">92% BELOW INDUSTRY BASIS</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-accent-quiet)] flex items-center justify-center text-[var(--soul-accent)]">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">COACHING COMPLETION</span>
            <div className="text-2xl font-extrabold text-[var(--soul-fg-primary)] font-mono tabular-nums mt-1">92.0%</div>
            <div className="soul-micro mt-1">AUTOMATED 1-ON-1 REVIEWS</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ai-bg)] flex items-center justify-center text-[var(--soul-status-ai)]">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 3. Incidents Grid */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-2.5">
            <div className="flex items-center gap-2 text-xs">
              <span className="soul-micro flex items-center gap-1">
                <Filter className="w-3 h-3" />
                SEVERITY:
              </span>
              {(['all', 'critical', 'warning', 'moderate'] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => setFilterSeverity(sev)}
                  className={`px-2.5 py-1 rounded-soul-xs capitalize font-semibold transition text-xs ${
                    filterSeverity === sev
                      ? 'bg-[var(--soul-action-bg)] text-white shadow-soul-e1'
                      : 'bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            <span className="soul-micro">{filteredEvents.length} RECORDS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] hover:border-[var(--soul-accent)] rounded-soul-lg overflow-hidden shadow-soul-e1 cursor-pointer transition"
              >
                <div className="relative aspect-video bg-black">
                  <img
                    src={evt.videoThumbnail}
                    alt={evt.type}
                    className="w-full h-full object-cover brightness-90 filter"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 p-2.5 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span
                        className={`soul-micro px-2 py-0.5 rounded-soul-xs font-bold ${
                          evt.severity === 'critical'
                            ? 'bg-[var(--soul-status-alert-bg)] text-[var(--soul-status-alert)] border border-[var(--soul-status-alert)]/30'
                            : 'bg-[var(--soul-status-warn-bg)] text-[var(--soul-status-warn)] border border-[var(--soul-status-warn)]/30'
                        }`}
                      >
                        {evt.severity}
                      </span>
                      <span className="soul-micro bg-black/70 text-white px-2 py-0.5 rounded-soul-xs font-mono">
                        {evt.videoDurationSec}S CLIP
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[var(--soul-action-bg)] text-white flex items-center justify-center self-center shadow-soul-e2">
                      <Play className="w-4 h-4 ml-0.5" />
                    </div>

                    <div className="flex items-center justify-between soul-micro text-slate-300 font-mono">
                      <span>CONFIDENCE: {evt.aiConfidencePct}%</span>
                      <span>{evt.timestamp}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 space-y-2 text-[var(--soul-text-xs)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-[var(--soul-fg-primary)] capitalize">
                      {evt.type.replace('_', ' ')}
                    </h3>
                    <span className="soul-micro text-[var(--soul-fg-muted)]">{evt.vehicleCode}</span>
                  </div>

                  <p className="text-[var(--soul-fg-secondary)] line-clamp-2">{evt.notes}</p>

                  <div className="pt-2 border-t border-[var(--soul-line-subtle)] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={evt.driverAvatar} alt={evt.driverName} className="w-4 h-4 rounded-full object-cover" />
                      <span className="text-[var(--soul-fg-primary)] font-medium text-xs">{evt.driverName}</span>
                    </div>

                    <span
                      className={`soul-micro px-1.5 py-0.5 rounded-soul-xs font-bold ${
                        evt.status === 'needs_review'
                          ? 'bg-[var(--soul-status-alert-bg)] text-[var(--soul-status-alert)]'
                          : evt.status === 'coached'
                          ? 'bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)]'
                          : 'bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)]'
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

      {/* Video Modal (Soul §10.9 e4 Modal) */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--soul-bg-raised)] border border-[var(--soul-line)] rounded-soul-xl w-full max-w-2xl overflow-hidden shadow-soul-e4 space-y-3">
            <div className="p-3.5 border-b border-[var(--soul-line)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[var(--soul-status-alert)]" />
                <h3 className="font-bold text-sm text-[var(--soul-fg-primary)] capitalize">
                  {selectedEvent.type.replace('_', ' ')} · {selectedEvent.vehicleCode}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1 rounded-soul-xs bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-[var(--soul-text-xs)]">
              <div className="aspect-video bg-black rounded-soul-md overflow-hidden relative border border-[var(--soul-line)]">
                <img
                  src={selectedEvent.videoThumbnail}
                  alt="Incident video preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="p-3 rounded-full bg-[var(--soul-action-bg)] text-white shadow-soul-e3 cursor-pointer">
                    <Play className="w-6 h-6 ml-0.5" />
                  </div>
                </div>
              </div>

              <div className="bg-[var(--soul-bg-surface)] p-3 rounded-soul-md border border-[var(--soul-line)] space-y-1.5">
                <div className="soul-micro">INCIDENT AI ANALYSIS</div>
                <p className="text-[var(--soul-fg-secondary)]">{selectedEvent.notes}</p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--soul-line-subtle)] font-mono text-[10px]">
                  <div>Speed: <strong className="text-[var(--soul-fg-primary)] tabular-nums">{selectedEvent.speedKmh} km/h</strong></div>
                  <div>Location: <strong className="text-[var(--soul-fg-primary)]">{selectedEvent.location}</strong></div>
                  <div>Confidence: <strong className="text-[var(--soul-status-ok)] tabular-nums">{selectedEvent.aiConfidencePct}%</strong></div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => handleUpdateStatus(selectedEvent.id, 'dismissed')}
                  className="px-3.5 py-1.5 rounded-soul-sm bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] text-[var(--soul-fg-secondary)] text-xs font-semibold border border-[var(--soul-line)] transition"
                >
                  Dismiss False Alarm
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedEvent.id, 'coached')}
                  className="px-3.5 py-1.5 rounded-soul-sm bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white text-xs font-bold shadow-soul-e1 transition"
                >
                  Assign Coaching
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
