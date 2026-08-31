import React from 'react';
import { 
  Wifi, 
  WifiOff, 
  Database, 
  HardDrive, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  ArrowDownCircle,
  FileCheck
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface OfflineSyncViewProps {
  vehicles: Vehicle[];
}

export const OfflineSyncView: React.FC<OfflineSyncViewProps> = ({ vehicles }) => {
  const bufferedVehicles = vehicles.filter((v) => v.offlineBufferPacketCount > 0);
  const totalBufferedPackets = vehicles.reduce((sum, v) => sum + v.offlineBufferPacketCount, 0);

  return (
    <div className="w-full h-[calc(100vh-96px)] overflow-y-auto p-6 bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--soul-fg-primary)] flex items-center gap-2.5">
              <Database className="w-6 h-6 text-[var(--soul-action-bg)]" />
              PWA Store-and-Forward & Offline Telemetry Sync
            </h1>
            <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] border border-[var(--soul-status-ok)]/30 font-bold">
              CRDT SYNC ENGINE ACTIVE
            </span>
          </div>
          <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-muted)] mt-1">
            Zero data loss architecture for deep open-cut pits and underground blind spots with IndexedDB local storage and auto-mesh reconnection.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-1.5 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-sm text-xs font-bold shadow-soul-e1 transition font-mono">
          <RefreshCw className="w-4 h-4" />
          FORCE SYNC FLUSH
        </button>
      </div>

      {/* Offline Storage Status KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">INDEXEDDB LOCAL CACHE</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-ok)] font-mono tabular-nums mt-1">42.8 MB</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">OPFS VECTOR & TILE CACHE</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ok-bg)] flex items-center justify-center text-[var(--soul-status-ok)]">
            <HardDrive className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">STORE-AND-FORWARD QUEUE</span>
            <div className="text-2xl font-extrabold text-[var(--soul-accent)] font-mono tabular-nums mt-1">{totalBufferedPackets} Packets</div>
            <div className="soul-micro mt-1">{bufferedVehicles.length} RIGS IN LOW-SIGNAL BENCHES</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-accent-quiet)] flex items-center justify-center text-[var(--soul-accent)]">
            <WifiOff className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">OFFLINE MAP TILES</span>
            <div className="text-2xl font-extrabold text-[var(--soul-action-bg)] font-mono tabular-nums mt-1">100% Cached</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">ZOOMS Z10 TO Z18 OFFLINE</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-action-bg)]/15 flex items-center justify-center text-[var(--soul-action-bg)]">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 flex items-center justify-between shadow-soul-e1">
          <div>
            <span className="soul-micro">SYNC CONFLICT RATE</span>
            <div className="text-2xl font-extrabold text-[var(--soul-status-ok)] font-mono tabular-nums mt-1">0.00%</div>
            <div className="soul-micro text-[var(--soul-status-ok)] mt-1">LWW CRDT DETERMINISTIC RESOLUTION</div>
          </div>
          <div className="w-10 h-10 rounded-soul-sm bg-[var(--soul-status-ok-bg)] flex items-center justify-center text-[var(--soul-status-ok)]">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Buffered Machinery Queue */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3 shadow-soul-e1 text-[var(--soul-text-xs)]">
        <div className="flex items-center justify-between border-b border-[var(--soul-line)] pb-2.5">
          <span className="font-bold text-sm text-[var(--soul-fg-primary)] flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-[var(--soul-status-warn)]" />
            Active Store-and-Forward Telemetry Outbox
          </span>
          <span className="soul-micro">BUFFER PACKET COUNTER</span>
        </div>

        <table className="w-full text-left">
          <thead className="bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] soul-micro border-b border-[var(--soul-line)]">
            <tr>
              <th className="p-2.5">RIG CODE</th>
              <th className="p-2.5">TYPE</th>
              <th className="p-2.5">LOCATION</th>
              <th className="p-2.5">BUFFERED PACKETS</th>
              <th className="p-2.5">OLDEST PACKET</th>
              <th className="p-2.5">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--soul-line-subtle)] text-[var(--soul-fg-secondary)] font-mono">
            {vehicles.map((v) => (
              <tr key={v.id} className="hover:bg-[var(--soul-bg-hover)] transition">
                <td className="p-2.5 font-bold text-[var(--soul-accent)]">{v.code}</td>
                <td className="p-2.5 font-sans">{v.type}</td>
                <td className="p-2.5 font-sans">{v.address}</td>
                <td className="p-2.5">
                  {v.offlineBufferPacketCount > 0 ? (
                    <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-status-warn-bg)] text-[var(--soul-status-warn)] font-bold">
                      {v.offlineBufferPacketCount} Packets Buffered
                    </span>
                  ) : (
                    <span className="soul-micro text-[var(--soul-status-ok)]">LIVE STREAMING</span>
                  )}
                </td>
                <td className="p-2.5 text-[var(--soul-fg-muted)]">{v.offlineBufferPacketCount > 0 ? '08:14:22 AWST' : 'Current'}</td>
                <td className="p-2.5">
                  <button className="px-2 py-0.5 bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] text-[var(--soul-fg-secondary)] border border-[var(--soul-line)] rounded-soul-xs text-[10px] font-bold transition">
                    Inspect Buffer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
