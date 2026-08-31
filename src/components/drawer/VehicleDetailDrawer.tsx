import React, { useState } from 'react';
import { 
  X, 
  Truck, 
  Users, 
  Clock, 
  ShieldAlert, 
  Wrench, 
  History, 
  Video, 
  ExternalLink, 
  Share2,
  ChevronRight,
  Activity,
  Layers
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';
import { getStatusBadge } from '../../utils/formatters';
import { OverviewTab } from './tabs/OverviewTab';
import { DriverHostTab } from './tabs/DriverHostTab';
import { PassengerManifestTab } from './tabs/PassengerManifestTab';
import { DashcamFeedTab } from './tabs/DashcamFeedTab';
import { DiagnosticsTab } from './tabs/DiagnosticsTab';
import { TripHistoryTab } from './tabs/TripHistoryTab';

interface VehicleDetailDrawerProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
  toggleImmobilizer: (id: string) => void;
  toggleDoorLock: (id: string) => void;
  toggleHazardFlashing: (id: string) => void;
  updatePassengerStatus: (vehicleId: string, passengerId: string, newStatus: 'boarded' | 'scheduled' | 'dropped_off' | 'no_show') => void;
}

type DrawerTab = 'overview' | 'driver' | 'passengers' | 'dashcam' | 'diagnostics' | 'history';

export const VehicleDetailDrawer: React.FC<VehicleDetailDrawerProps> = ({
  vehicle,
  isOpen,
  onClose,
  toggleImmobilizer,
  toggleDoorLock,
  toggleHazardFlashing,
  updatePassengerStatus
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('overview');

  if (!vehicle) return null;

  const statusBadge = getStatusBadge(vehicle.status);
  const isCommunity = vehicle.manifest?.isCommunityTransport;
  const passengerCount = vehicle.manifest?.currentCount || 0;
  const dtcCount = vehicle.diagnostics?.dtcCodes?.length || 0;

  return (
    <div
      className={`fixed top-16 left-0 bottom-0 z-20 w-full sm:w-[480px] lg:w-[540px] bg-[#0d1624]/95 backdrop-blur-md border-r border-slate-800 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-800/90 bg-slate-900/80">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base text-white tracking-tight">{vehicle.code}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${statusBadge.bg} ${statusBadge.text} ${statusBadge.border}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
                  {statusBadge.label}
                </span>
                {vehicle.isElectric && (
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-1.5 py-0.5 rounded border border-emerald-500/30">
                    EV 100%
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 font-medium mt-0.5">{vehicle.name}</p>
              <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-1">
                <span>Plate: <strong className="text-slate-200">{vehicle.licensePlate}</strong></span>
                <span>•</span>
                <span>VIN: <strong className="text-slate-200">{vehicle.vin.substring(0, 10)}...</strong></span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            title="Close Drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="flex items-center gap-1 mt-4 border-b border-slate-800/60 pb-1 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Overview
          </button>

          <button
            onClick={() => setActiveTab('driver')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'driver'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Driver & HOS
          </button>

          <button
            onClick={() => setActiveTab('passengers')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'passengers'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Passengers
            {isCommunity && (
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 font-bold">
                {passengerCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('dashcam')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'dashcam'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            AI Dashcam
          </button>

          <button
            onClick={() => setActiveTab('diagnostics')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'diagnostics'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            Diagnostics
            {dtcCount > 0 && (
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-bold animate-pulse">
                {dtcCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'history'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            Route Log
          </button>
        </div>
      </div>

      {/* Drawer Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'overview' && (
          <OverviewTab
            vehicle={vehicle}
            toggleImmobilizer={toggleImmobilizer}
            toggleDoorLock={toggleDoorLock}
            toggleHazardFlashing={toggleHazardFlashing}
          />
        )}
        {activeTab === 'driver' && <DriverHostTab vehicle={vehicle} />}
        {activeTab === 'passengers' && (
          <PassengerManifestTab
            vehicle={vehicle}
            updatePassengerStatus={updatePassengerStatus}
          />
        )}
        {activeTab === 'dashcam' && <DashcamFeedTab vehicle={vehicle} />}
        {activeTab === 'diagnostics' && <DiagnosticsTab vehicle={vehicle} />}
        {activeTab === 'history' && <TripHistoryTab vehicle={vehicle} />}
      </div>
    </div>
  );
};
