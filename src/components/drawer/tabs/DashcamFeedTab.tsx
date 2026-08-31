import React, { useState } from 'react';
import { 
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { Vehicle } from '../../../types/fleet';

interface DashcamFeedTabProps {
  vehicle: Vehicle;
}

export const DashcamFeedTab: React.FC<DashcamFeedTabProps> = ({ vehicle }) => {
  const [cameraMode, setCameraMode] = useState<'road' | 'cab' | 'split'>('split');
  const [aiOverlayActive, setAiOverlayActive] = useState<boolean>(true);

  const isMoving = vehicle.speedKmh > 0;
  const isAlert = vehicle.status === 'alert';

  return (
    <div className="space-y-4 text-[var(--soul-text-xs)]">
      {/* 1. Live Dashcam Controls Header */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 flex items-center justify-between shadow-soul-e1">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-soul-xs bg-[var(--soul-status-alert-bg)] text-[var(--soul-status-alert)] border border-[var(--soul-status-alert)]/30 font-mono text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--soul-status-alert)] animate-pulse" />
            LIVE 4G HD
          </div>
          <span className="soul-micro">1080P @ 30 FPS · DUAL AI ISP</span>
        </div>

        {/* View Switcher Segmented Control (Soul §10.14) */}
        <div className="flex items-center gap-1 bg-[var(--soul-bg-sunken)] p-0.5 rounded-soul-sm border border-[var(--soul-line)]">
          {(['split', 'road', 'cab'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setCameraMode(m)}
              className={`px-2 py-0.5 rounded-soul-xs text-[10px] font-semibold capitalize transition ${
                cameraMode === m
                  ? 'bg-[var(--soul-action-bg)] text-white shadow-soul-e1'
                  : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Video Feeds (Road & Cab) */}
      <div className={`grid gap-3 ${cameraMode === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Road Front */}
        {(cameraMode === 'split' || cameraMode === 'road') && (
          <div className="relative bg-black rounded-soul-lg overflow-hidden border border-[var(--soul-line)] shadow-soul-e2 aspect-video">
            <img
              src="https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=800&auto=format&fit=crop&q=80"
              alt="Road Front Lens"
              className="w-full h-full object-cover brightness-90 filter"
            />

            {aiOverlayActive && (
              <div className="absolute inset-0 pointer-events-none p-2.5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px] font-mono bg-black/70 backdrop-blur-sm px-2 py-0.5 rounded-soul-xs text-[var(--soul-status-ok)] border border-[var(--soul-status-ok)]/30">
                  <span>CAM-01 ROAD · {vehicle.code}</span>
                  <span className="tabular-nums">{vehicle.speedKmh} KM/H · GPS LOCK</span>
                </div>

                {isMoving && (
                  <div className="absolute top-1/3 left-1/3 w-28 h-20 border border-[var(--soul-status-ok)] rounded-soul-xs bg-[var(--soul-status-ok-bg)] flex flex-col justify-between p-1">
                    <span className="soul-micro text-[8px] bg-[var(--soul-status-ok)] text-slate-950 font-bold px-1 rounded-soul-xs self-start">
                      LEAD 28M
                    </span>
                    <span className="soul-micro text-[8px] text-[var(--soul-status-ok)] self-end">TTC: 4.8S</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[9px] font-mono text-slate-300 bg-black/70 px-2 py-0.5 rounded-soul-xs backdrop-blur-sm">
                  <span>LAT {vehicle.lat.toFixed(4)} LON {vehicle.lng.toFixed(4)}</span>
                  <span>LANE CENTERING: OK</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Cab Gaze */}
        {(cameraMode === 'split' || cameraMode === 'cab') && (
          <div className="relative bg-black rounded-soul-lg overflow-hidden border border-[var(--soul-line)] shadow-soul-e2 aspect-video">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&auto=format&fit=crop&q=80"
              alt="Driver Cab Lens"
              className="w-full h-full object-cover brightness-90 filter"
            />

            {aiOverlayActive && (
              <div className="absolute inset-0 pointer-events-none p-2.5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px] font-mono bg-black/70 backdrop-blur-sm px-2 py-0.5 rounded-soul-xs text-[var(--soul-accent)] border border-[var(--soul-accent)]/30">
                  <span>CAM-02 CAB · {vehicle.driver.name}</span>
                  <span className="text-[var(--soul-status-ok)]">BELT: FASTENED</span>
                </div>

                {isAlert ? (
                  <div className="absolute top-1/4 left-1/4 w-32 h-24 border border-[var(--soul-status-alert)] rounded-soul-xs bg-[var(--soul-status-alert-bg)] flex flex-col justify-between p-1 animate-pulse">
                    <span className="soul-micro text-[8px] bg-[var(--soul-status-alert)] text-white font-bold px-1 rounded-soul-xs self-start">
                      PHONE DETECTED
                    </span>
                    <span className="soul-micro text-[8px] text-[var(--soul-status-alert)] self-end">CONF 97.8%</span>
                  </div>
                ) : (
                  <div className="absolute top-1/4 left-1/4 w-28 h-20 border border-[var(--soul-accent)]/60 rounded-soul-xs bg-[var(--soul-accent-quiet)] flex flex-col justify-between p-1">
                    <span className="soul-micro text-[8px] bg-[var(--soul-accent)] text-slate-950 font-bold px-1 rounded-soul-xs self-start">
                      GAZE ON ROAD
                    </span>
                    <span className="soul-micro text-[8px] text-[var(--soul-accent)] self-end">ALERT 99%</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[9px] font-mono text-slate-300 bg-black/70 px-2 py-0.5 rounded-soul-xs backdrop-blur-sm">
                  <span>DRIVER: {vehicle.driver.licenseNumber}</span>
                  <span>CABIN OK</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. AI Computer Vision Telemetry Status (Rule R5: Modelled output) */}
      <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-3 space-y-2 shadow-soul-e1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="soul-micro flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[var(--soul-status-ai)]" />
              EDGE AI VISION TELEMETRY
            </span>
            <span className="soul-modelled-badge">MODELLED</span>
          </div>
          <button
            onClick={() => setAiOverlayActive(!aiOverlayActive)}
            className={`soul-micro px-2 py-0.5 rounded-soul-xs border font-semibold transition ${
              aiOverlayActive
                ? 'bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] border-[var(--soul-accent)]/40'
                : 'bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] border-[var(--soul-line)]'
            }`}
          >
            {aiOverlayActive ? 'HUD: ACTIVE' : 'HUD: OFF'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <span className="soul-micro block">FORWARD RADAR</span>
            <strong className="text-[var(--soul-status-ok)] tabular-nums">{isMoving ? '28.4 m' : '0.0 m'}</strong>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <span className="soul-micro block">LATERAL G-FORCE</span>
            <strong className="text-[var(--soul-fg-primary)] tabular-nums">0.04 G</strong>
          </div>
          <div className="bg-[var(--soul-bg-sunken)] p-2 rounded-soul-xs border border-[var(--soul-line-subtle)]">
            <span className="soul-micro block">AUDIO ALERTS</span>
            <strong className="text-[var(--soul-status-ok)]">0 ACTIVE</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
