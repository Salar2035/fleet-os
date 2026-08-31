import React, { useState } from 'react';
import { 
  X, 
  Weight, 
  Flame, 
  FileCheck, 
  AlertTriangle,
  Radio,
  Wifi,
  Navigation,
  HardDrive
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface RuggedTabletSimulatorProps {
  vehicle: Vehicle;
  isOpen: boolean;
  onClose: () => void;
}

export const RuggedTabletSimulator: React.FC<RuggedTabletSimulatorProps> = ({
  vehicle,
  isOpen,
  onClose
}) => {
  const [tabletTab, setTabletTab] = useState<'cockpit' | 'dvir' | 'radio'>('cockpit');
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({
    struts: true,
    retarder: true,
    fire_suppression: true,
    tires_tkph: true,
    radio_check: true
  });

  if (!isOpen) return null;

  const driver = vehicle.driver;
  const sensors = vehicle.sensors;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Industrial Ruggedized Heavy Tablet Shell (IP67 Rubberized Bumper) */}
      <div className="relative w-full max-w-2xl bg-[var(--soul-bg-base)] border-4 border-amber-500/80 rounded-soul-xl shadow-soul-e5 overflow-hidden flex flex-col h-[640px]">
        {/* Rugged Bumper Top Bar */}
        <div className="h-10 bg-amber-500 text-slate-950 px-4 flex items-center justify-between font-mono font-extrabold text-xs select-none">
          <div className="flex items-center gap-2">
            <span>PANASONIC TOUGHBOOK · IP67 MINE TERMINAL</span>
            <span className="bg-black text-amber-400 px-2 py-0.5 rounded-soul-xs text-[10px]">
              RIG: {vehicle.code}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5" /> 99.4% MESH</span>
            <span>BAT: 94%</span>
            <button
              onClick={onClose}
              className="p-1 rounded-soul-xs bg-black/20 hover:bg-black/40 text-black transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation (Large Touch Target for Mining Gloves) */}
        <div className="bg-[var(--soul-bg-surface)] border-b border-[var(--soul-line)] p-2 grid grid-cols-3 gap-2">
          {[
            { id: 'cockpit', label: 'HAUL COCKPIT' },
            { id: 'dvir', label: 'PRE-START DVIR' },
            { id: 'radio', label: 'PIT RADIO & LOG' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTabletTab(tab.id as any)}
              className={`py-3 rounded-soul-md font-mono font-extrabold text-xs transition ${
                tabletTab === tab.id
                  ? 'bg-amber-500 text-slate-950 shadow-soul-e2'
                  : 'bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)] border border-[var(--soul-line)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-[var(--soul-text-xs)] font-mono">
          {tabletTab === 'cockpit' && (
            <div className="space-y-4">
              {/* Massive Payload Strut Meter */}
              <div className="bg-[var(--soul-bg-surface)] border-2 border-[var(--soul-line-strong)] rounded-soul-lg p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-extrabold text-[var(--soul-fg-primary)]">LIVE SUSPENSION PAYLOAD</span>
                  <span className="text-amber-500 font-bold">{vehicle.cyclePhase.toUpperCase()}</span>
                </div>

                <div className="text-4xl font-extrabold text-[var(--soul-fg-primary)] tabular-nums">
                  {sensors.payloadTonnes} <span className="text-sm font-normal text-[var(--soul-fg-muted)]">/ {sensors.maxPayloadTonnes}t Max</span>
                </div>

                <div className="w-full bg-[var(--soul-bg-sunken)] h-4 rounded-soul-xs overflow-hidden border border-[var(--soul-line)]">
                  <div
                    className="h-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${Math.min(100, (sensors.payloadTonnes / sensors.maxPayloadTonnes) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Big Telemetry Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] p-3 rounded-soul-md text-center">
                  <span className="soul-micro">HAUL SPEED</span>
                  <div className="text-2xl font-extrabold text-[var(--soul-fg-primary)] tabular-nums mt-1">{vehicle.speedKmh} km/h</div>
                </div>
                <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] p-3 rounded-soul-md text-center">
                  <span className="soul-micro">ROAD GRADE</span>
                  <div className="text-2xl font-extrabold text-amber-500 tabular-nums mt-1">
                    {vehicle.haulRoadGradePct > 0 ? `+${vehicle.haulRoadGradePct}%` : `${vehicle.haulRoadGradePct}%`}
                  </div>
                </div>
                <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] p-3 rounded-soul-md text-center">
                  <span className="soul-micro">TIRE TKPH</span>
                  <div className="text-2xl font-extrabold text-[var(--soul-status-warn)] tabular-nums mt-1">{sensors.tkphTireRating}</div>
                </div>
              </div>

              {/* Glove-friendly Cycle Confirmation Button */}
              <button className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm rounded-soul-md shadow-soul-e2 transition">
                CONFIRM SPOT & DISCHARGE AT CRUSHER #1
              </button>
            </div>
          )}

          {tabletTab === 'dvir' && (
            <div className="space-y-3">
              <span className="soul-micro font-bold text-[var(--soul-fg-primary)]">MANDATORY PRE-START SAFETY CHECK</span>
              <div className="space-y-2">
                {[
                  { id: 'struts', label: 'Suspension Struts & Pressure Seal' },
                  { id: 'retarder', label: 'Hydraulic Retarder Dynamic Braking' },
                  { id: 'fire_suppression', label: 'Ansul Fire Suppression System (Green Zone)' },
                  { id: 'tires_tkph', label: 'Tire Pressure & Tread Cut Inspection' },
                  { id: 'radio_check', label: 'Pit Control VHF Radio Check' },
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center justify-between p-3.5 bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-md cursor-pointer"
                  >
                    <span className="font-bold text-xs text-[var(--soul-fg-primary)]">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={checkedItems[item.id] || false}
                      onChange={(e) =>
                        setCheckedItems({ ...checkedItems, [item.id]: e.target.checked })
                      }
                      className="w-5 h-5 accent-amber-500"
                    />
                  </label>
                ))}
              </div>

              <button className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-soul-md transition shadow-soul-e1">
                DIGITALLY SIGN PRE-START DVIR
              </button>
            </div>
          )}

          {tabletTab === 'radio' && (
            <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-[var(--soul-fg-primary)] flex items-center gap-2">
                  <Radio className="w-4 h-4 text-amber-500" />
                  PIT DISPATCH CH 14
                </span>
                <span className="soul-micro text-[var(--soul-status-ok)]">CONNECTED</span>
              </div>
              <div className="bg-[var(--soul-bg-sunken)] p-3 rounded-soul-md text-xs space-y-1.5 text-[var(--soul-fg-muted)]">
                <div>[08:24] <strong>Pit Control:</strong> HT-401 route via East Ramp, water cart active on Section B.</div>
                <div>[08:26] <strong>HT-401 (Darren):</strong> Roger Pit Control, hauling high-grade hematite to Crusher 01.</div>
                <div>[08:28] <strong>Shovel 201:</strong> Spotting HT-402 under bucket next.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
