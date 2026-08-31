import React, { useState } from 'react';
import { 
  X, 
  Users, 
  Navigation, 
  FileCheck, 
  Accessibility
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';
import { formatSecondsToHOS } from '../../utils/formatters';

interface DriverMobileAppSimulatorProps {
  vehicle: Vehicle;
  isOpen: boolean;
  onClose: () => void;
  updatePassengerStatus: (vehicleId: string, passengerId: string, newStatus: 'boarded' | 'scheduled' | 'dropped_off' | 'no_show') => void;
}

export const DriverMobileAppSimulator: React.FC<DriverMobileAppSimulatorProps> = ({
  vehicle,
  isOpen,
  onClose,
  updatePassengerStatus
}) => {
  const [mobileTab, setMobileTab] = useState<'passengers' | 'dvir' | 'route'>('passengers');
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({
    brakes: true,
    tires: true,
    lights: true,
    wheelchair_lift: true,
    emergency_kit: true
  });

  if (!isOpen) return null;

  const driver = vehicle.driver;
  const manifest = vehicle.manifest;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-sm bg-[var(--soul-bg-base)] border-2 border-[var(--soul-line-strong)] rounded-soul-xl shadow-soul-e5 overflow-hidden flex flex-col h-[700px]">
        {/* Mobile Header */}
        <div className="h-6 bg-black flex items-center justify-between px-6 text-[9px] text-[var(--soul-fg-muted)] font-mono">
          <span>9:41 AM</span>
          <div className="w-16 h-3 bg-slate-900 rounded-full mx-auto" />
          <span>100% 5G</span>
        </div>

        <div className="bg-[var(--soul-bg-surface)] border-b border-[var(--soul-line)] p-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={driver.avatar} alt={driver.name} className="w-7 h-7 rounded-full object-cover border border-[var(--soul-accent)]" />
            <div>
              <div className="font-bold text-xs text-[var(--soul-fg-primary)]">{driver.name}</div>
              <div className="soul-micro text-[var(--soul-accent)]">{vehicle.code}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-soul-xs bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Content */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-[var(--soul-text-xs)]">
          {/* Duty Banner */}
          <div className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-lg p-2.5 flex items-center justify-between">
            <div>
              <span className="soul-micro">DRIVE TIME REMAINING</span>
              <div className="text-lg font-extrabold font-mono text-[var(--soul-status-ok)] mt-0.5 tabular-nums">
                {formatSecondsToHOS(driver.hosDriveTimeRemaining)}
              </div>
            </div>
            <span className="soul-micro px-2 py-0.5 rounded-soul-xs bg-[var(--soul-status-ok)] text-slate-950 font-extrabold">
              DRIVING
            </span>
          </div>

          {/* Passenger Roster */}
          {mobileTab === 'passengers' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="soul-micro flex items-center gap-1">
                  <Users className="w-3 h-3 text-[var(--soul-accent)]" />
                  PASSENGER MANIFEST
                </span>
                <span className="soul-micro font-mono text-[var(--soul-accent)]">
                  {manifest.currentCount}/{manifest.maxCapacity} SEATS
                </span>
              </div>

              {manifest.passengers.map((p) => (
                <div key={p.id} className="bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-md p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-[var(--soul-fg-primary)] text-xs flex items-center gap-1">
                        {p.name}
                        {p.requiresWheelchair && <Accessibility className="w-2.5 h-2.5 text-[var(--soul-action-bg)]" />}
                      </div>
                      <span className="soul-micro text-[var(--soul-fg-muted)]">{p.pickupStop} → {p.dropoffStop}</span>
                    </div>

                    <span
                      className={`soul-micro px-1.5 py-0.2 rounded-soul-xs font-bold ${
                        p.status === 'boarded'
                          ? 'bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)]'
                          : p.status === 'scheduled'
                          ? 'bg-[var(--soul-status-warn-bg)] text-[var(--soul-status-warn)]'
                          : 'bg-[var(--soul-bg-sunken)] text-[var(--soul-fg-muted)]'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    {p.status === 'scheduled' && (
                      <button
                        onClick={() => updatePassengerStatus(vehicle.id, p.id, 'boarded')}
                        className="w-full py-1 bg-[var(--soul-status-ok)] hover:bg-[var(--soul-jade-600)] text-slate-950 rounded-soul-xs font-bold text-xs shadow-soul-e1 transition"
                      >
                        Confirm Boarding
                      </button>
                    )}
                    {p.status === 'boarded' && (
                      <button
                        onClick={() => updatePassengerStatus(vehicle.id, p.id, 'dropped_off')}
                        className="w-full py-1 bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white rounded-soul-xs font-bold text-xs shadow-soul-e1 transition"
                      >
                        Complete Drop-Off
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pre-Trip DVIR */}
          {mobileTab === 'dvir' && (
            <div className="space-y-2.5">
              <span className="soul-micro flex items-center gap-1">
                <FileCheck className="w-3 h-3 text-[var(--soul-status-ok)]" />
                PRE-TRIP DVIR CHECKLIST
              </span>

              <div className="space-y-1.5">
                {[
                  { id: 'brakes', label: 'Service Brakes & Lines' },
                  { id: 'tires', label: 'Tires & Wheels (PSI Check)' },
                  { id: 'lights', label: 'Headlights & Turn Signals' },
                  { id: 'wheelchair_lift', label: 'Hydraulic WAV Lift' },
                  { id: 'emergency_kit', label: 'First Aid Kit' }
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center justify-between p-2.5 bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] rounded-soul-sm cursor-pointer"
                  >
                    <span className="text-[var(--soul-fg-primary)] text-xs">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={checkedItems[item.id] || false}
                      onChange={(e) =>
                        setCheckedItems({ ...checkedItems, [item.id]: e.target.checked })
                      }
                      className="accent-[var(--soul-status-ok)]"
                    />
                  </label>
                ))}
              </div>

              <button className="w-full py-2 bg-[var(--soul-status-ok)] text-slate-950 rounded-soul-sm font-bold text-xs shadow-soul-e1 transition">
                Sign & Submit DVIR
              </button>
            </div>
          )}

          {/* Turn-by-Turn Route Navigation */}
          {mobileTab === 'route' && (
            <div className="space-y-2.5">
              <div className="bg-[var(--soul-action-bg)] text-white p-3 rounded-soul-md shadow-soul-e1">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Navigation className="w-3.5 h-3.5" />
                  In 200m Turn Right onto 4th St
                </div>
                <div className="soul-micro opacity-90 mt-0.5 text-white">NEXT: ST. MARY'S SENIOR CENTER</div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Bottom Tabs */}
        <div className="bg-[var(--soul-bg-surface)] border-t border-[var(--soul-line)] p-1.5 flex items-center justify-around text-[10px] font-mono">
          <button
            onClick={() => setMobileTab('passengers')}
            className={`flex flex-col items-center gap-0.5 ${
              mobileTab === 'passengers' ? 'text-[var(--soul-accent)] font-bold' : 'text-[var(--soul-fg-muted)]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            PASSENGERS
          </button>
          <button
            onClick={() => setMobileTab('dvir')}
            className={`flex flex-col items-center gap-0.5 ${
              mobileTab === 'dvir' ? 'text-[var(--soul-status-ok)] font-bold' : 'text-[var(--soul-fg-muted)]'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            DVIR
          </button>
          <button
            onClick={() => setMobileTab('route')}
            className={`flex flex-col items-center gap-0.5 ${
              mobileTab === 'route' ? 'text-[var(--soul-action-bg)] font-bold' : 'text-[var(--soul-fg-muted)]'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            ROUTE
          </button>
        </div>
      </div>
    </div>
  );
};
