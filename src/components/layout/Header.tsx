import React from 'react';
import { 
  Truck, 
  Users, 
  ShieldAlert, 
  Clock, 
  Radio, 
  Play, 
  Pause, 
  FastForward, 
  Layers, 
  Search, 
  Bell, 
  Smartphone,
  Sparkles,
  Activity,
  Wrench,
  FileText,
  MapPin,
  CalendarCheck
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface HeaderProps {
  activeView: 'fleet' | 'safety' | 'compliance' | 'maintenance' | 'dispatch';
  setActiveView: (view: 'fleet' | 'safety' | 'compliance' | 'maintenance' | 'dispatch') => void;
  vehicles: Vehicle[];
  isSimulating: boolean;
  setIsSimulating: (val: boolean) => void;
  simSpeed: number;
  setSimSpeed: (val: number) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  onOpenDriverAppModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  vehicles,
  isSimulating,
  setIsSimulating,
  simSpeed,
  setSimSpeed,
  searchQuery,
  setSearchQuery,
  onOpenDriverAppModal
}) => {
  // Aggregate KPIs
  const totalVehicles = vehicles.length;
  const drivingCount = vehicles.filter((v) => v.status === 'driving').length;
  const idlingCount = vehicles.filter((v) => v.status === 'idling').length;
  const parkedCount = vehicles.filter((v) => v.status === 'parked').length;
  const alertCount = vehicles.filter((v) => v.status === 'alert').length;

  const totalPassengers = vehicles.reduce((sum, v) => sum + (v.manifest?.currentCount || 0), 0);
  const totalWheelchairs = vehicles.reduce((sum, v) => sum + (v.manifest?.wheelchairsOnboard || 0), 0);

  return (
    <header className="bg-[#0b1320] border-b border-slate-800/80 text-slate-100 z-30 shadow-xl flex flex-col">
      {/* Top Main Navigation Bar */}
      <div className="h-16 px-4 flex items-center justify-between gap-3">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                FLEET OS
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Motive Pro
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Enterprise Telematics & Community Transit</p>
          </div>
        </div>

        {/* View Switcher Tabs (Motive Style) */}
        <div className="hidden lg:flex items-center bg-slate-900/90 border border-slate-800 p-1 rounded-xl shadow-inner">
          <button
            onClick={() => setActiveView('fleet')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'fleet'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Live Command Map
          </button>
          
          <button
            onClick={() => setActiveView('dispatch')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'dispatch'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Community Transit
            {totalPassengers > 0 && (
              <span className="px-1.5 py-0.2 bg-emerald-500/30 text-emerald-300 text-[10px] rounded-full font-bold">
                {totalPassengers}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveView('safety')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'safety'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            AI Dashcam & Safety
          </button>

          <button
            onClick={() => setActiveView('compliance')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'compliance'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            HOS & Compliance
          </button>

          <button
            onClick={() => setActiveView('maintenance')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'maintenance'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            OBD-II & Maintenance
            {alertCount > 0 && (
              <span className="px-1.5 py-0.2 bg-rose-500 text-white text-[10px] rounded-full font-bold animate-pulse">
                {alertCount}
              </span>
            )}
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-48 sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vehicle, driver, plate..."
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-xs"
            >
              ×
            </button>
          )}
        </div>

        {/* Live GPS Telemetry Simulator Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
            <span className="text-[11px] text-slate-400 px-2 font-mono flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-emerald-400 animate-ping-slow' : 'bg-slate-600'}`} />
              GPS 2s Log:
            </span>
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`p-1.5 rounded transition ${isSimulating ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}
              title={isSimulating ? "Pause GPS Feed" : "Resume GPS Feed"}
            >
              {isSimulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <div className="h-4 w-px bg-slate-800 mx-1" />
            {[1, 2, 5].map((speed) => (
              <button
                key={speed}
                onClick={() => setSimSpeed(speed)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                  simSpeed === speed ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>

          {/* Driver App Simulator Trigger */}
          <button
            onClick={onOpenDriverAppModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/30 transition-all"
            title="Open Driver Mobile Companion Terminal"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Driver App</span>
          </button>
        </div>
      </div>

      {/* High Density Motive KPI Sub-Bar */}
      <div className="bg-slate-900/60 border-t border-slate-800/60 px-4 py-1.5 flex items-center justify-between overflow-x-auto text-[11px]">
        <div className="flex items-center gap-4 text-slate-300">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="text-slate-400 font-normal">Active Fleet:</span>
            <span className="font-bold text-white">{totalVehicles} units</span>
          </div>

          <div className="h-3 w-px bg-slate-800" />

          {/* Status Breakdown */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {drivingCount} Driving
            </span>
            <span className="flex items-center gap-1 text-amber-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {idlingCount} Idling
            </span>
            <span className="flex items-center gap-1 text-blue-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              {parkedCount} Parked
            </span>
            {alertCount > 0 && (
              <span className="flex items-center gap-1 text-rose-400 font-bold bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/30 animate-pulse">
                <ShieldAlert className="w-3 h-3" />
                {alertCount} Warning / DTC
              </span>
            )}
          </div>

          <div className="h-3 w-px bg-slate-800" />

          {/* Passenger & Community Transit Stat */}
          <div className="flex items-center gap-2 text-slate-300">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>Transit Occupancy:</span>
            <span className="font-bold text-cyan-300">{totalPassengers} passengers onboard</span>
            <span className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded font-mono">
              ♿ {totalWheelchairs} WAV slots active
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-slate-400">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Fleet Safety Index:</span>
            <span className="font-bold text-emerald-400 font-mono">94.8 / 100</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>FMCSA ELD Status:</span>
            <span className="text-emerald-400 font-semibold">100% Compliant</span>
          </div>
        </div>
      </div>
    </header>
  );
};
