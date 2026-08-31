import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  QrCode, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Users, 
  Navigation, 
  Camera, 
  FileCheck, 
  AlertTriangle,
  ChevronRight,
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
  const [mobileTab, setMobileTab] = useState<'duty' | 'dvir' | 'passengers' | 'route'>('passengers');
  const [dvirStep, setDvirStep] = useState<number>(0);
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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-sm bg-[#060c16] border-4 border-slate-700 rounded-[40px] shadow-2xl overflow-hidden flex flex-col h-[740px]">
        {/* Phone Notch & Top Status Bar */}
        <div className="h-6 bg-black flex items-center justify-between px-6 text-[10px] text-slate-400 font-mono">
          <span>9:41 AM</span>
          <div className="w-20 h-4 bg-slate-900 rounded-full mx-auto" />
          <div className="flex items-center gap-1.5">
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="bg-slate-900 border-b border-slate-800 p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={driver.avatar} alt={driver.name} className="w-8 h-8 rounded-full object-cover border border-blue-400" />
            <div>
              <div className="font-bold text-xs text-white">{driver.name}</div>
              <div className="text-[10px] text-cyan-400 font-mono">{vehicle.code}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Body Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
          {/* Top Duty Status Banner */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 flex items-center justify-between">
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400">Current HOS Drive Time</span>
              <div className="text-xl font-extrabold font-mono text-emerald-400 mt-0.5">
                {formatSecondsToHOS(driver.hosDriveTimeRemaining)}
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-[10px]">
              DRIVING
            </span>
          </div>

          {/* Tab 1: Passenger Manifest (Driver Persona View) */}
          {mobileTab === 'passengers' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-cyan-400" />
                  Live Passenger Boarding List
                </span>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  {manifest.currentCount} / {manifest.maxCapacity} Seats
                </span>
              </div>

              {manifest.passengers.map((p) => (
                <div key={p.id} className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white text-xs flex items-center gap-1.5">
                        {p.name}
                        {p.requiresWheelchair && <Accessibility className="w-3 h-3 text-blue-400" />}
                      </div>
                      <span className="text-[10px] text-slate-400">{p.pickupStop} → {p.dropoffStop}</span>
                    </div>

                    <span
                      className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                        p.status === 'boarded'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : p.status === 'scheduled'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>

                  {p.specialAssistance && (
                    <div className="text-[10px] text-amber-300 bg-amber-500/10 p-1.5 rounded">
                      ⚠️ {p.specialAssistance}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    {p.status === 'scheduled' && (
                      <button
                        onClick={() => updatePassengerStatus(vehicle.id, p.id, 'boarded')}
                        className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs transition"
                      >
                        Confirm Boarding
                      </button>
                    )}
                    {p.status === 'boarded' && (
                      <button
                        onClick={() => updatePassengerStatus(vehicle.id, p.id, 'dropped_off')}
                        className="w-full py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold text-xs transition"
                      >
                        Complete Drop-Off
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Pre-Trip DVIR Inspection */}
          {mobileTab === 'dvir' && (
            <div className="space-y-3">
              <span className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                Pre-Trip Safety Inspection (DVIR)
              </span>

              <div className="space-y-2">
                {[
                  { id: 'brakes', label: 'Service Brakes & Air Lines' },
                  { id: 'tires', label: 'Tires, Wheels & Rims (PSI Check)' },
                  { id: 'lights', label: 'Headlights, Turn Signals & Hazards' },
                  { id: 'wheelchair_lift', label: 'Hydraulic Wheelchair Lift & Straps' },
                  { id: 'emergency_kit', label: 'First Aid Kit & Fire Extinguisher' }
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-xl cursor-pointer hover:bg-slate-800"
                  >
                    <span className="text-slate-200 font-medium text-xs">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={checkedItems[item.id] || false}
                      onChange={(e) =>
                        setCheckedItems({ ...checkedItems, [item.id]: e.target.checked })
                      }
                      className="w-4 h-4 accent-emerald-500 rounded"
                    />
                  </label>
                ))}
              </div>

              <button className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-lg shadow-emerald-600/30 transition">
                Sign & Submit Pre-Trip DVIR
              </button>
            </div>
          )}

          {/* Tab 3: Turn-by-Turn Route Navigation */}
          {mobileTab === 'route' && (
            <div className="space-y-3">
              <div className="bg-blue-600 text-white p-3.5 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Navigation className="w-4 h-4 animate-bounce" />
                  In 200m Turn Right onto 4th Street
                </div>
                <div className="text-[11px] opacity-90 mt-1">Next: St. Mary's Senior Community Center</div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs space-y-2">
                <div className="font-bold text-slate-300">Route Waypoints</div>
                <div className="space-y-1.5 text-slate-400 text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>08:15 AM - Central Metro Hub (Completed)</span>
                  </div>
                  <div className="flex items-center gap-2 text-white font-bold">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                    <span>08:45 AM - St. Mary's Senior Center (Next)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-600" />
                    <span>09:15 AM - Bayview Community Library</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <div className="bg-slate-900 border-t border-slate-800 p-2 flex items-center justify-around text-[10px]">
          <button
            onClick={() => setMobileTab('passengers')}
            className={`flex flex-col items-center gap-1 p-1 transition ${
              mobileTab === 'passengers' ? 'text-cyan-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Users className="w-4 h-4" />
            Passengers
          </button>
          <button
            onClick={() => setMobileTab('dvir')}
            className={`flex flex-col items-center gap-1 p-1 transition ${
              mobileTab === 'dvir' ? 'text-emerald-400 font-bold' : 'text-slate-400'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            DVIR
          </button>
          <button
            onClick={() => setMobileTab('route')}
            className={`flex flex-col items-center gap-1 p-1 transition ${
              mobileTab === 'route' ? 'text-blue-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Navigation className="w-4 h-4" />
            Dispatch
          </button>
        </div>
      </div>
    </div>
  );
};
