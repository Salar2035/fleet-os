import React, { useState } from 'react';
import { 
  Video, 
  Eye, 
  Camera, 
  ShieldAlert, 
  Radio, 
  Maximize2, 
  Activity, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  Zap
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
    <div className="space-y-4 text-xs">
      {/* Live Dashcam Feed Controls */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping-slow" />
            LIVE 4G HD STREAM
          </div>
          <span className="text-[10px] text-slate-400 font-mono">1080p @ 30 FPS • Dual AI ISP</span>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setCameraMode('split')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
              cameraMode === 'split' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Split View
          </button>
          <button
            onClick={() => setCameraMode('road')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
              cameraMode === 'road' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Road Front
          </button>
          <button
            onClick={() => setCameraMode('cab')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
              cameraMode === 'cab' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Driver Cab
          </button>
        </div>
      </div>

      {/* Video Feeds Container */}
      <div className={`grid gap-3 ${cameraMode === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Road Front Lens Feed */}
        {(cameraMode === 'split' || cameraMode === 'road') && (
          <div className="relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-xl group aspect-video">
            <img
              src="https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=800&auto=format&fit=crop&q=80"
              alt="Road View Live Feed"
              className="w-full h-full object-cover brightness-90 filter"
            />

            {/* AI Computer Vision Overlays */}
            {aiOverlayActive && (
              <div className="absolute inset-0 pointer-events-none p-3 flex flex-col justify-between">
                {/* Top Telematics HUD Watermark */}
                <div className="flex items-center justify-between text-[10px] text-emerald-400 font-mono bg-slate-950/70 backdrop-blur-sm px-2 py-1 rounded border border-emerald-500/30">
                  <span>CAM-01 ROAD • {vehicle.code}</span>
                  <span>{vehicle.speedKmh} KM/H • GPS LOCK</span>
                </div>

                {/* Simulated Bounding Boxes */}
                {isMoving && (
                  <div className="absolute top-1/3 left-1/3 w-32 h-24 border-2 border-emerald-400/80 rounded bg-emerald-500/10 flex flex-col justify-between p-1">
                    <span className="text-[8px] bg-emerald-500 text-slate-950 font-bold px-1 rounded self-start font-mono">
                      LEAD VEHICLE 28m
                    </span>
                    <span className="text-[8px] text-emerald-300 font-mono self-end">TTC: 4.8s OK</span>
                  </div>
                )}

                {/* Bottom HUD */}
                <div className="flex items-center justify-between text-[9px] text-slate-300 font-mono bg-slate-950/70 px-2 py-1 rounded backdrop-blur-sm">
                  <span>LAT {vehicle.lat.toFixed(4)} LON {vehicle.lng.toFixed(4)}</span>
                  <span>LANE CENTERING: ACTIVE</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* In-Cab Driver Lens Feed */}
        {(cameraMode === 'split' || cameraMode === 'cab') && (
          <div className="relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-xl group aspect-video">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&auto=format&fit=crop&q=80"
              alt="Driver Cabin Live Feed"
              className="w-full h-full object-cover brightness-90 filter"
            />

            {/* AI In-Cab Driver Eye-Gaze Overlay */}
            {aiOverlayActive && (
              <div className="absolute inset-0 pointer-events-none p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] text-blue-400 font-mono bg-slate-950/70 backdrop-blur-sm px-2 py-1 rounded border border-blue-500/30">
                  <span>CAM-02 CAB • {vehicle.driver.name}</span>
                  <span className="text-emerald-400">SEATBELT: FASTENED</span>
                </div>

                {/* AI Facial Recognition / Alert Box */}
                {isAlert ? (
                  <div className="absolute top-1/4 left-1/4 w-36 h-28 border-2 border-rose-500 rounded bg-rose-500/15 flex flex-col justify-between p-1 animate-pulse">
                    <span className="text-[8px] bg-rose-600 text-white font-bold px-1 rounded self-start font-mono">
                      WARNING: CELL PHONE DETECTED
                    </span>
                    <span className="text-[8px] text-rose-300 font-mono self-end">CONFIDENCE 97.8%</span>
                  </div>
                ) : (
                  <div className="absolute top-1/4 left-1/4 w-32 h-24 border-2 border-cyan-400/60 rounded bg-cyan-500/10 flex flex-col justify-between p-1">
                    <span className="text-[8px] bg-cyan-600 text-white font-bold px-1 rounded self-start font-mono">
                      GAZE ON ROAD
                    </span>
                    <span className="text-[8px] text-cyan-300 font-mono self-end">ALERTNESS 99%</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[9px] text-slate-300 font-mono bg-slate-950/70 px-2 py-1 rounded backdrop-blur-sm">
                  <span>DRIVER ID: {vehicle.driver.licenseNumber}</span>
                  <span>PASSENGER SEPARATION: OK</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* AI Dashcam Real-Time Event Telemetry */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="font-bold text-[11px] text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Edge AI Computer Vision Status
          </div>
          <button
            onClick={() => setAiOverlayActive(!aiOverlayActive)}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold border transition ${
              aiOverlayActive
                ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            {aiOverlayActive ? 'AI HUD: ON' : 'AI HUD: OFF'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[10px]">
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
            <span className="text-slate-400 block">Forward Radar Distance</span>
            <strong className="text-emerald-400 font-mono text-xs">{isMoving ? '28.4 meters' : 'Stationary'}</strong>
          </div>
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
            <span className="text-slate-400 block">Lateral G-Force</span>
            <strong className="text-white font-mono text-xs">0.04 G (Normal)</strong>
          </div>
          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
            <span className="text-slate-400 block">Cabin Audio Alerts</span>
            <strong className="text-emerald-400 font-mono text-xs">Standby (0 Active)</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
