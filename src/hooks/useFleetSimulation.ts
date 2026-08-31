import { useState, useEffect, useCallback } from 'react';
import { Vehicle, GeofenceZone, CADAnnotation } from '../types/fleet';
import { INITIAL_VEHICLES, MOCK_GEOFENCES, MOCK_CAD_ANNOTATIONS } from '../data/mockFleet';

export function useFleetSimulation() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>('veh-401');
  const [geofences, setGeofences] = useState<GeofenceZone[]>(MOCK_GEOFENCES);
  const [cadAnnotations, setCadAnnotations] = useState<CADAnnotation[]>(MOCK_CAD_ANNOTATIONS);
  
  // Simulation controls
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  
  // Filter and search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  
  // Map layers (Soul §11.1 & §11.2)
  const [showGeofences, setShowGeofences] = useState<boolean>(true);
  const [showTraffic, setShowTraffic] = useState<boolean>(true);
  const [showWeather, setShowWeather] = useState<boolean>(false);
  const [showPassengerStops, setShowPassengerStops] = useState<boolean>(true);
  const [showContours, setShowContours] = useState<boolean>(true);
  const [showCadFeatures, setShowCadFeatures] = useState<boolean>(true);
  const [mapStyle, setMapStyle] = useState<'dark' | 'light' | 'satellite' | 'street'>('dark');

  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || null;

  // Real-time Mining Open-Pit Telemetry Simulator
  useEffect(() => {
    if (!isSimulating) return;

    const intervalMs = Math.max(800, 2000 / simSpeed);
    const interval = setInterval(() => {
      setVehicles((prevVehicles) =>
        prevVehicles.map((vehicle) => {
          if (vehicle.status !== 'driving' || vehicle.isImmobilized) {
            return vehicle;
          }

          // Advance vehicle along haul ramp
          const headingRad = (vehicle.heading * Math.PI) / 180;
          const speedFactor = (vehicle.speedKmh / 3600) * 0.00025 * simSpeed;
          const deltaLat = Math.cos(headingRad) * speedFactor;
          const deltaLng = Math.sin(headingRad) * speedFactor * 1.1;

          const newLat = vehicle.lat + deltaLat;
          const newLng = vehicle.lng + deltaLng;

          // Minor heading fluctuations
          const headingJitter = (Math.random() - 0.5) * 3;
          let newHeading = (vehicle.heading + headingJitter) % 360;
          if (newHeading < 0) newHeading += 360;

          // Realistic haul truck elevation change
          const elevationDelta = (vehicle.haulRoadGradePct / 100) * (vehicle.speedKmh * 0.28) * 2 * simSpeed;
          const newElevation = Number((vehicle.elevationM + elevationDelta).toFixed(1));

          // Speed & TKPH fluctuations
          const newSpeed = Math.max(15, Math.min(48, vehicle.speedKmh + (Math.random() - 0.5) * 2));
          const newTkph = Math.round((newSpeed * (vehicle.sensors.payloadTonnes + 260) / 2));

          const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false });
          const newWaypoint = { lat: newLat, lng: newLng, elevationM: newElevation, speed: newSpeed, timestamp: nowStr };
          const updatedHistory = [...vehicle.routeHistory.slice(-15), newWaypoint];

          // Fuel/Battery consumption
          const newFuel = vehicle.isElectric
            ? vehicle.fuelLevelPct
            : Math.max(5, vehicle.fuelLevelPct - 0.03 * simSpeed);
          const newBattery = vehicle.isElectric
            ? Math.max(10, vehicle.batterySocPct - 0.05 * simSpeed)
            : vehicle.batterySocPct;

          return {
            ...vehicle,
            lat: newLat,
            lng: newLng,
            elevationM: newElevation,
            heading: newHeading,
            speedKmh: Number(newSpeed.toFixed(1)),
            fuelLevelPct: Number(newFuel.toFixed(1)),
            batterySocPct: Number(newBattery.toFixed(1)),
            odometerKm: Number((vehicle.odometerKm + (newSpeed / 3600) * 2 * simSpeed).toFixed(2)),
            lastPingTime: 'Just now',
            routeHistory: updatedHistory,
            sensors: {
              ...vehicle.sensors,
              tkphTireRating: newTkph,
              hydraulicPressurePsi: Math.round(3100 + (Math.random() - 0.5) * 100)
            }
          };
        })
      );
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isSimulating, simSpeed]);

  // Remote Actions
  const toggleImmobilizer = useCallback((vehicleId: string) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === vehicleId ? { ...v, isImmobilized: !v.isImmobilized } : v))
    );
  }, []);

  const toggleDoorLock = useCallback((vehicleId: string) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === vehicleId ? { ...v, isDoorsLocked: !v.isDoorsLocked } : v))
    );
  }, []);

  const toggleHazardFlashing = useCallback((vehicleId: string) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === vehicleId ? { ...v, isHazardFlashing: !v.isHazardFlashing } : v))
    );
  }, []);

  const updatePassengerStatus = useCallback((vehicleId: string, passengerId: string, newStatus: string) => {
    // Stub
  }, []);

  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.assignedPitZone.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || v.status === statusFilter;

    let matchesType = true;
    if (typeFilter === 'hauler') matchesType = v.type === 'Ultra Haul Truck';
    else if (typeFilter === 'excavator') matchesType = v.type === 'Hydraulic Excavator';
    else if (typeFilter === 'drill') matchesType = v.type === 'Autonomous Drill';

    return matchesSearch && matchesStatus && matchesType;
  });

  return {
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
    showContours,
    setShowContours,
    showCadFeatures,
    setShowCadFeatures,
    mapStyle,
    setMapStyle,
    toggleImmobilizer,
    toggleDoorLock,
    toggleHazardFlashing,
    updatePassengerStatus
  };
}
