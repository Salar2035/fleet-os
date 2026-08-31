import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { FleetView } from './components/views/FleetView';
import { SafetyHubView } from './components/views/SafetyHubView';
import { ComplianceView } from './components/views/ComplianceView';
import { MaintenanceView } from './components/views/MaintenanceView';
import { CommunityDispatchView } from './components/views/CommunityDispatchView';
import { DriverMobileAppSimulator } from './components/views/DriverMobileAppSimulator';
import { useFleetSimulation } from './hooks/useFleetSimulation';

export function App() {
  const [activeView, setActiveView] = useState<'fleet' | 'safety' | 'compliance' | 'maintenance' | 'dispatch'>('fleet');
  const [isDriverAppOpen, setIsDriverAppOpen] = useState<boolean>(false);

  const {
    vehicles,
    filteredVehicles,
    selectedVehicle,
    selectedVehicleId,
    setSelectedVehicleId,
    safetyEvents,
    setSafetyEvents,
    geofences,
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
    <div className="min-h-screen bg-[#0b1320] text-slate-100 flex flex-col overflow-hidden font-sans">
      {/* Enterprise Top Navigation & KPI Sub-Bar */}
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

        {activeView === 'safety' && (
          <SafetyHubView
            safetyEvents={safetyEvents}
            setSafetyEvents={setSafetyEvents}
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

        {activeView === 'dispatch' && (
          <CommunityDispatchView
            vehicles={vehicles}
            onSelectVehicle={handleSelectVehicleFromModule}
            updatePassengerStatus={updatePassengerStatus}
          />
        )}
      </main>

      {/* Driver Mobile Companion Simulator Modal */}
      {selectedVehicle && (
        <DriverMobileAppSimulator
          vehicle={selectedVehicle}
          isOpen={isDriverAppOpen}
          onClose={() => setIsDriverAppOpen(false)}
          updatePassengerStatus={updatePassengerStatus}
        />
      )}
    </div>
  );
}

export default App;
