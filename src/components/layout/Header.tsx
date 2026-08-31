import React from 'react';
import { 
  Truck, 
  Users, 
  ShieldAlert, 
  Clock, 
  Radio, 
  Play, 
  Pause, 
  Search, 
  Command, 
  Smartphone,
  Sun,
  Moon,
  Zap,
  MapPin,
  Wrench,
  Sliders,
  Sparkles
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
  onOpenCommandPalette: () => void;
  currentTheme: 'deep-field' | 'daylight' | 'field';
  setTheme: (theme: 'deep-field' | 'daylight' | 'field') => void;
  currentDensity: 'comfortable' | 'compact' | 'dense';
  setDensity: (density: 'comfortable' | 'compact' | 'dense') => void;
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
  onOpenDriverAppModal,
  onOpenCommandPalette,
  currentTheme,
  setTheme,
  currentDensity,
  setDensity
}) => {
  const totalVehicles = vehicles.length;
  const drivingCount = vehicles.filter((v) => v.status === 'driving').length;
  const alertCount = vehicles.filter((v) => v.status === 'alert').length;
  const totalPassengers = vehicles.reduce((sum, v) => sum + (v.manifest?.currentCount || 0), 0);
  const totalWAV = vehicles.reduce((sum, v) => sum + (v.manifest?.wheelchairsOnboard || 0), 0);

  return (
    <header className="bg-[var(--soul-bg-surface)] border-b border-[var(--soul-line)] text-[var(--soul-fg-primary)] z-30 shadow-soul-e1 flex flex-col select-none">
      {/* 1. Global Top Bar (56px) - Per Soul §6.1 */}
      <div className="h-14 px-4 flex items-center justify-between gap-3 border-b border-[var(--soul-line-subtle)]">
        {/* Product Mark & Core Brand */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-soul-sm bg-[var(--soul-action-bg)] flex items-center justify-center text-white shadow-soul-e1">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[var(--soul-text-base)] tracking-tight">
                FLEET OS
              </span>
              <span className="soul-micro px-1.5 py-0.5 rounded-soul-xs bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] border border-[var(--soul-accent)]/30">
                SDSS v1.0
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Group (Soul Tabs with 2px Underline per §10.14) */}
        <nav className="hidden lg:flex items-center gap-1">
          {[
            { id: 'fleet', label: 'Live Geospatial Map', icon: MapPin },
            { id: 'dispatch', label: 'Community Transit', icon: Users, count: totalPassengers },
            { id: 'safety', label: 'AI Dashcam & Safety', icon: ShieldAlert },
            { id: 'compliance', label: 'HOS & Compliance', icon: Clock },
            { id: 'maintenance', label: 'OBD-II Diagnostics', icon: Wrench, alert: alertCount },
          ].map((tab) => {
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id as any)}
                className={`relative flex items-center gap-2 px-3 py-2 text-[var(--soul-text-sm)] font-medium transition ${
                  isActive
                    ? 'text-[var(--soul-fg-primary)]'
                    : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-secondary)]'
                }`}
              >
                <tab.icon className={`w-3.5 h-3.5 ${isActive ? 'text-[var(--soul-accent)]' : ''}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="soul-micro px-1.5 py-0.2 rounded-full bg-[var(--soul-accent-quiet)] text-[var(--soul-accent)] font-bold">
                    {tab.count}
                  </span>
                )}
                {tab.alert !== undefined && tab.alert > 0 && (
                  <span className="soul-micro px-1.5 py-0.2 rounded-full bg-[var(--soul-status-alert-bg)] text-[var(--soul-status-alert)] font-bold">
                    {tab.alert}
                  </span>
                )}
                {/* 2px active underline */}
                {isActive && (
                  <div className="absolute bottom-0 left-2 right-2 h-[2px] bg-[var(--soul-accent)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Global Controls: ⌘K Search, Theme, Density, Driver App */}
        <div className="flex items-center gap-2">
          {/* ⌘K Command Palette Button (Soul §10.8) */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-soul-sm bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)] hover:border-[var(--soul-line-strong)] text-xs transition"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="soul-micro px-1.5 py-0.5 rounded bg-[var(--soul-bg-canvas)] border border-[var(--soul-line)]">
              Ctrl+K
            </kbd>
          </button>

          {/* Theme Selector (Deep Field / Daylight / Field) */}
          <div className="flex items-center bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] p-0.5 rounded-soul-sm">
            <button
              onClick={() => setTheme('deep-field')}
              className={`p-1.5 rounded-soul-xs transition ${
                currentTheme === 'deep-field' ? 'bg-[var(--soul-bg-surface)] text-[var(--soul-accent)] shadow-soul-e1' : 'text-[var(--soul-fg-muted)]'
              }`}
              title="Deep Field (Dark Analytic)"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('daylight')}
              className={`p-1.5 rounded-soul-xs transition ${
                currentTheme === 'daylight' ? 'bg-[var(--soul-bg-surface)] text-[var(--soul-action-bg)] shadow-soul-e1' : 'text-[var(--soul-fg-muted)]'
              }`}
              title="Daylight (Light Report)"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('field')}
              className={`p-1.5 rounded-soul-xs transition font-mono text-[10px] font-bold ${
                currentTheme === 'field' ? 'bg-[var(--soul-action-bg)] text-black' : 'text-[var(--soul-fg-muted)]'
              }`}
              title="Field (High Contrast Outdoor)"
            >
              HC
            </button>
          </div>

          {/* Density Selector (Soul §3.8) */}
          <div className="hidden md:flex items-center bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] p-0.5 rounded-soul-sm text-[10px] font-mono">
            {(['dense', 'compact', 'comfortable'] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDensity(d)}
                className={`px-2 py-1 rounded-soul-xs capitalize transition ${
                  currentDensity === d
                    ? 'bg-[var(--soul-bg-surface)] text-[var(--soul-fg-primary)] font-bold shadow-soul-e1'
                    : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-secondary)]'
                }`}
              >
                {d[0]}
              </button>
            ))}
          </div>

          {/* Mobile Driver App Simulator Trigger */}
          <button
            onClick={onOpenDriverAppModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-soul-sm bg-[var(--soul-action-bg)] hover:bg-[var(--soul-action-bg-hover)] text-white text-xs font-semibold shadow-soul-e1 transition"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Driver Terminal</span>
          </button>
        </div>
      </div>

      {/* 2. Context Bar (40px) - Soul §6.1 & Rule R1 One-Second State Test */}
      <div className="h-10 px-4 bg-[var(--soul-bg-canvas)] flex items-center justify-between overflow-x-auto text-[var(--soul-text-xs)]">
        <div className="flex items-center gap-4 text-[var(--soul-fg-secondary)]">
          {/* R1 Title & Freshness */}
          <div className="flex items-center gap-2">
            <span className="soul-micro text-[var(--soul-fg-muted)]">SCOPE:</span>
            <span className="font-semibold text-[var(--soul-fg-primary)]">Bay Area Transit District (SF/Oakland)</span>
          </div>

          <div className="h-3 w-px bg-[var(--soul-line)]" />

          {/* R2 Fixed Status Vocabulary: LIVE dot + word */}
          <div className="flex items-center gap-1.5">
            <span className="soul-status-dot live" />
            <span className="soul-micro text-[var(--soul-status-ok)] font-bold">LIVE</span>
            <span className="text-[var(--soul-fg-muted)] font-mono">2s GPS Telemetry SLA</span>
          </div>

          <div className="h-3 w-px bg-[var(--soul-line)]" />

          {/* R3 Metric: Tabular numbers with units & basis */}
          <div className="flex items-center gap-2 font-mono">
            <span className="text-[var(--soul-fg-primary)] font-bold tabular-nums">{totalVehicles} units active</span>
            <span className="text-[var(--soul-fg-muted)]">({drivingCount} driving · {alertCount} alert)</span>
            <span className="text-[var(--soul-accent)] font-bold tabular-nums">· {totalPassengers} seated passengers</span>
            <span className="text-[var(--soul-fg-muted)]">({totalWAV} WAV active)</span>
          </div>
        </div>

        {/* GPS Stream Telemetry Speed Toggle */}
        <div className="flex items-center gap-2 font-mono text-[var(--soul-text-2xs)]">
          <div className="flex items-center gap-1 bg-[var(--soul-bg-surface)] border border-[var(--soul-line)] p-0.5 rounded-soul-sm">
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className="px-2 py-0.5 text-[var(--soul-fg-primary)] hover:text-[var(--soul-accent)] font-bold flex items-center gap-1"
            >
              {isSimulating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isSimulating ? 'STREAMING' : 'PAUSED'}</span>
            </button>
            <div className="h-3 w-px bg-[var(--soul-line)]" />
            {[1, 2, 5].map((spd) => (
              <button
                key={spd}
                onClick={() => setSimSpeed(spd)}
                className={`px-1.5 py-0.5 rounded-soul-xs font-bold transition ${
                  simSpeed === spd
                    ? 'bg-[var(--soul-action-bg)] text-white'
                    : 'text-[var(--soul-fg-muted)] hover:text-[var(--soul-fg-primary)]'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          <span className="soul-micro text-[var(--soul-fg-muted)] hidden md:inline">
            PROVENANCE: MOTIVE CAN-BUS GATEWAY
          </span>
        </div>
      </div>
    </header>
  );
};
