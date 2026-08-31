import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Users, 
  ShieldAlert, 
  Clock, 
  Wrench, 
  Smartphone, 
  Radio, 
  Command, 
  X, 
  ArrowRight,
  Truck
} from 'lucide-react';
import { Vehicle } from '../../types/fleet';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  vehicles: Vehicle[];
  onSelectVehicle: (id: string) => void;
  onNavigate: (view: 'fleet' | 'safety' | 'compliance' | 'maintenance' | 'dispatch') => void;
  onToggleTheme: (theme: 'deep-field' | 'daylight' | 'field') => void;
  onToggleDensity: (density: 'comfortable' | 'compact' | 'dense') => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  vehicles,
  onSelectVehicle,
  onNavigate,
  onToggleTheme,
  onToggleDensity
}) => {
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredVehicles = vehicles.filter(
    (v) =>
      v.name.toLowerCase().includes(query.toLowerCase()) ||
      v.code.toLowerCase().includes(query.toLowerCase()) ||
      v.driver.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center pt-[12vh] p-4">
      <div 
        className="w-full max-w-[640px] bg-[var(--soul-bg-raised)] border border-[var(--soul-line)] rounded-soul-xl shadow-soul-e5 overflow-hidden flex flex-col max-h-[520px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-[var(--soul-line)] flex items-center gap-3">
          <Search className="w-4 h-4 text-[var(--soul-fg-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, navigate module, or search vehicle..."
            className="flex-1 bg-transparent border-none text-[var(--soul-text-base)] text-[var(--soul-fg-primary)] placeholder-[var(--soul-fg-muted)] focus:outline-none"
            autoFocus
          />
          <kbd className="soul-micro px-2 py-0.5 rounded bg-[var(--soul-bg-sunken)] border border-[var(--soul-line)] text-[var(--soul-fg-muted)]">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-3 text-[var(--soul-text-sm)]">
          {/* Navigation Section */}
          <div>
            <div className="soul-micro px-2 py-1">Navigate Modules</div>
            <div className="space-y-0.5 mt-1">
              {[
                { id: 'fleet', label: 'Live Geospatial Command Map', icon: MapPin, shortcut: 'G M' },
                { id: 'dispatch', label: 'Community Transit & Passenger Dispatch', icon: Users, shortcut: 'G D' },
                { id: 'safety', label: 'AI Dashcam & Safety Review Hub', icon: ShieldAlert, shortcut: 'G S' },
                { id: 'compliance', label: 'FMCSA ELD & Hours of Service Logbook', icon: Clock, shortcut: 'G C' },
                { id: 'maintenance', label: 'OBD-II Diagnostics & Preventative Health', icon: Wrench, shortcut: 'G P' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id as any);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-soul-sm text-[var(--soul-fg-secondary)] hover:text-[var(--soul-fg-primary)] hover:bg-[var(--soul-bg-hover)] transition text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon className="w-4 h-4 text-[var(--soul-accent)]" />
                    <span>{item.label}</span>
                  </div>
                  <span className="soul-micro text-[var(--soul-fg-muted)] font-mono">{item.shortcut}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Fleet Assets Section */}
          {filteredVehicles.length > 0 && (
            <div>
              <div className="soul-micro px-2 py-1">Active Fleet Assets ({filteredVehicles.length})</div>
              <div className="space-y-0.5 mt-1">
                {filteredVehicles.slice(0, 5).map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      onSelectVehicle(v.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-soul-sm text-[var(--soul-fg-secondary)] hover:text-[var(--soul-fg-primary)] hover:bg-[var(--soul-bg-hover)] transition text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-4 h-4 text-[var(--soul-fg-muted)]" />
                      <div>
                        <div className="font-semibold text-[var(--soul-fg-primary)] text-[var(--soul-text-sm)]">
                          {v.code} <span className="font-normal text-[var(--soul-fg-muted)]">— {v.name}</span>
                        </div>
                        <div className="text-[10px] text-[var(--soul-fg-muted)] font-mono">
                          Driver: {v.driver.name} • {v.speedKmh} km/h • {v.address}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--soul-fg-muted)]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Theme & Density Commands */}
          <div>
            <div className="soul-micro px-2 py-1">Theme & Display Settings</div>
            <div className="grid grid-cols-3 gap-1.5 p-1">
              <button
                onClick={() => {
                  onToggleTheme('deep-field');
                  onClose();
                }}
                className="px-2.5 py-1.5 rounded-soul-sm bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-center text-xs font-semibold text-[var(--soul-fg-secondary)]"
              >
                Deep Field (Dark)
              </button>
              <button
                onClick={() => {
                  onToggleTheme('daylight');
                  onClose();
                }}
                className="px-2.5 py-1.5 rounded-soul-sm bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-center text-xs font-semibold text-[var(--soul-fg-secondary)]"
              >
                Daylight (Light)
              </button>
              <button
                onClick={() => {
                  onToggleTheme('field');
                  onClose();
                }}
                className="px-2.5 py-1.5 rounded-soul-sm bg-[var(--soul-bg-sunken)] hover:bg-[var(--soul-bg-hover)] border border-[var(--soul-line)] text-center text-xs font-semibold text-[var(--soul-fg-secondary)]"
              >
                Field (High Contrast)
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-2.5 border-t border-[var(--soul-line)] bg-[var(--soul-bg-sunken)] flex items-center justify-between text-[10px] text-[var(--soul-fg-muted)] font-mono">
          <span>Soul Design System v1.0.0</span>
          <span>Press ↑↓ to navigate • Enter to select</span>
        </div>
      </div>
    </div>
  );
};
