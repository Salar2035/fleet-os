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
  Activity
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';
import { getSoulStatus } from '../../utils/formatters';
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

  const statusInfo = getSoulStatus(vehicle.status);
  const isCommunity = vehicle.manifest?.isCommunityTransport;
  const passengerCount = vehicle.manifest?.currentCount || 0;
  const dtcCount = vehicle.diagnostics?.dtcCodes?.length || 0;

  return (
    <div
      className={`fixed top-24 left-0 bottom-7 z-20 w-full sm:w-[480px] lg:w-[540px] bg-[var(--soul-bg-raised)] border-r border-[var(--soul-line)] shadow-soul-e3 flex flex-col transition-transform duration-220 ease-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* 1. Drawer Header (Rule R1: Title, Freshness Stamp, Status Marker) */}
      <div className="p-3.5 border-b border-[var(--soul-line)] bg-[var(--soul-bg-surface)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-soul-sm bg-[var(--soul-accent-quiet)] border border-[var(--soul-accent)]/30 flex items-center justify-center text-[var(--soul-accent)] shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-[var(--soul-text-base)] text-[var(--soul-fg-primary)] font-mono tracking-tight">
                  {vehicle.code}
                </span>
                <span 
                  className="soul-micro px-2 py-0.5 rounded-soul-xs flex items-center gap-1 font-bold"
                  style={{ backgroundColor: statusInfo.bgVar, color: statusInfo.colorVar }}
                >
                  <span className={`soul-status-dot ${statusInfo.dotClass}`} />
                  {statusInfo.label}
                </span>
                {vehicle.isElectric && (
                  <span className="soul-micro px-1.5 py-0.5 rounded-soul-xs bg-[var(--soul-status-ok-bg)] text-[var(--soul-status-ok)] border border-[var(--soul-status-ok)]/30">
                    EV 100%
                  </span>
                )}
              </div>
              <p className="text-[var(--soul-text-sm)] text-[var(--soul-fg-secondary)] font-medium mt-0.5">{vehicle.name}</p>
              <div className="flex items-center gap-2 text-[10px] text-[var(--soul-fg-muted)] font-mono mt-1">
                <span>PLATE: <strong className="text-[var(--soul-fg-primary)]">{vehicle.licensePlate}</strong></span>
                <span>·</span>
                <span>VIN: <strong className="text-[var(--soul-fg-primary)]">{vehicle.vin.substring(0, 10)}...</strong></span>
                <span>·</span>
                <span>PING: <strong className="text-[var(--soul-status-ok)]">{vehicle.lastPingTime}</strong></span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-soul-xs bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)] transition"
            title="Close Drawer (Esc)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2. Tab Bar (Soul §10.14) */}
        <div className="flex items-center gap-1 mt-3 border-b border-[var(--soul-line-subtle)] pb-1 overflow-x-auto text-[var(--soul-text-xs)]">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'driver', label: 'Driver & HOS', icon: Clock },
            { id: 'passengers', label: 'Passengers', icon: Users, badge: isCommunity ? passengerCount : undefined },
            { id: 'dashcam', label: 'AI Dashcam', icon: Video },
            { id: 'diagnostics', label: 'Diagnostics', icon: Wrench, badge: dtcCount > 0 ? dtcCount : undefined },
            { id: 'history', label: 'Route Log', icon: History },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`relative px-2.5 py-1.5 rounded-soul-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                  isActive
                    ? 'bg-[var(--soul-action-bg)] text-white shadow-soul-e1'
                    : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)] hover:bg-[var(--soul-bg-hover)]'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`soul-micro px-1 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)]'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Drawer Scrollable Body Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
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
