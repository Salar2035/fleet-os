import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { FleetView } from './components/views/FleetView';
import { HaulageEfficiencyView } from './components/views/HaulageEfficiencyView';
import { BlastDrillView } from './components/views/BlastDrillView';
import { ComplianceView } from './components/views/ComplianceView';
import { MaintenanceView } from './components/views/MaintenanceView';
import { OfflineSyncView } from './components/views/OfflineSyncView';
import { RuggedTabletSimulator } from './components/views/RuggedTabletSimulator';
import { CommandPalette } from './components/common/CommandPalette';
import { useFleetSimulation } from './hooks/useFleetSimulation';

export function App() {
  const [activeView, setActiveView] = useState<'fleet' | 'haulage' | 'blast' | 'compliance' | 'maintenance' | 'offline'>('fleet');
  const [isDriverAppOpen, setIsDriverAppOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Soul Design System Theme & Density states
  const [currentTheme, setCurrentTheme] = useState<'deep-field' | 'daylight' | 'field'>('deep-field');
  const [currentDensity, setCurrentDensity] = useState<'comfortable' | 'compact' | 'dense'>('compact');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-density', currentDensity);
  }, [currentDensity]);

  const {
    vehicles,
    filteredVehicles,
    selectedVehicle,
    selectedVehicleId,
    setSelectedVehicleId,
    geofences,
    cadAnnotations,
    isSimulating,
    setIsSimulating,
    simSpeed,
    setSimSpeed,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    typeFilter,
    setTypeFilter,
    showGeofences,
    setShowGeofences,
    showTraffic,
    setShowTraffic,
    showWeather,
    setShowWeather,
    showPassengerStops,
    setShowPassengerStops,
    mapStyle,
    setMapStyle,
    toggleImmobilizer,
    toggleDoorLock,
    toggleHazardFlashing,
    updatePassengerStatus
  } = useFleetSimulation();

  const handleSelectVehicleFromModule = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setActiveView('fleet');
  };

  return (
    <div className="min-h-screen bg-[var(--soul-bg-base)] text-[var(--soul-fg-primary)] flex flex-col overflow-hidden font-sans">
      {/* Soul Top Bar (56px) + Context Bar (40px) */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        vehicles={vehicles}
        isSimulating={isSimulating}
        setIsSimulating={setIsSimulating}
        simSpeed={simSpeed}
        setSimSpeed={setSimSpeed}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenDriverAppModal={() => setIsDriverAppOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        currentTheme={currentTheme}
        setTheme={setCurrentTheme}
        currentDensity={currentDensity}
        setDensity={setCurrentDensity}
      />

      {/* Main Viewport */}
      <main className="flex-1 relative overflow-hidden">
        {activeView === 'fleet' && (
          <FleetView
            vehicles={vehicles}
            filteredVehicles={filteredVehicles}
            selectedVehicle={selectedVehicle}
            selectedVehicleId={selectedVehicleId}
            setSelectedVehicleId={setSelectedVehicleId}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            geofences={geofences}
            cadAnnotations={cadAnnotations}
            showGeofences={showGeofences}
            setShowGeofences={setShowGeofences}
            showTraffic={showTraffic}
            setShowTraffic={setShowTraffic}
            showWeather={showWeather}
            setShowWeather={setShowWeather}
            showPassengerStops={showPassengerStops}
            setShowPassengerStops={setShowPassengerStops}
            mapStyle={mapStyle}
            setMapStyle={setMapStyle}
            toggleImmobilizer={toggleImmobilizer}
            toggleDoorLock={toggleDoorLock}
            toggleHazardFlashing={toggleHazardFlashing}
            updatePassengerStatus={updatePassengerStatus}
          />
        )}

        {activeView === 'haulage' && (
          <HaulageEfficiencyView
            vehicles={vehicles}
            onSelectVehicle={handleSelectVehicleFromModule}
          />
        )}

        {activeView === 'blast' && (
          <BlastDrillView
            vehicles={vehicles}
            onSelectVehicle={handleSelectVehicleFromModule}
          />
        )}

        {activeView === 'compliance' && (
          <ComplianceView vehicles={vehicles} />
        )}

        {activeView === 'maintenance' && (
          <MaintenanceView
            vehicles={vehicles}
            onSelectVehicle={handleSelectVehicleFromModule}
          />
        )}

        {activeView === 'offline' && (
          <OfflineSyncView vehicles={vehicles} />
        )}
      </main>

      {/* Ruggedized Mining Tablet Terminal Simulator */}
      {selectedVehicle && (
        <RuggedTabletSimulator
          vehicle={selectedVehicle}
          isOpen={isDriverAppOpen}
          onClose={() => setIsDriverAppOpen(false)}
        />
      )}

      {/* Soul Command Palette (⌘K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        vehicles={vehicles}
        onSelectVehicle={handleSelectVehicleFromModule}
        onNavigate={(v: any) => setActiveView(v)}
        onToggleTheme={setCurrentTheme}
        onToggleDensity={setCurrentDensity}
      />
    </div>
  );
}

export default App;
