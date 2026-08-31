import { useState, useEffect, useCallback, useRef } from 'react';
import { Vehicle, AISafetyEvent, GeofenceZone } from '../types/fleet';
import { INITIAL_VEHICLES, MOCK_SAFETY_EVENTS, MOCK_GEOFENCES } from '../data/mockFleet';

export function useFleetSimulation() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>('veh-101');
  const [safetyEvents, setSafetyEvents] = useState<AISafetyEvent[]>(MOCK_SAFETY_EVENTS);
  const [geofences, setGeofences] = useState<GeofenceZone[]>(MOCK_GEOFENCES);
  
  // Simulation controls
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1); // 1x, 2x, 5x
  
  // Filter and search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all'); // all, driving, idling, parked, alert
  const [typeFilter, setTypeFilter] = useState<string>('all'); // all, community, commercial, medic, ev
  
  // Map layers
  const [showGeofences, setShowGeofences] = useState<boolean>(true);
  const [showTraffic, setShowTraffic] = useState<boolean>(true);
  const [showWeather, setShowWeather] = useState<boolean>(false);
  const [showPassengerStops, setShowPassengerStops] = useState<boolean>(true);
  const [mapStyle, setMapStyle] = useState<'dark' | 'light' | 'satellite' | 'street'>('dark');

  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || null;

  // Real-time position and telemetry simulator
  useEffect(() => {
    if (!isSimulating) return;

    const intervalMs = Math.max(800, 2000 / simSpeed);
    const interval = setInterval(() => {
      setVehicles((prevVehicles) =>
        prevVehicles.map((vehicle) => {
          if (vehicle.status !== 'driving' || vehicle.isImmobilized) {
            // If idling, slightly decrease fuel
            if (vehicle.status === 'idling') {
              return {
                ...vehicle,
                fuelLevelPct: Math.max(5, vehicle.fuelLevelPct - 0.01),
                lastPingTime: 'Just now'
              };
            }
            return vehicle;
          }

          // Advance vehicle along its heading vector
          const headingRad = (vehicle.heading * Math.PI) / 180;
          const speedFactor = (vehicle.speedKmh / 3600) * 0.0003 * simSpeed;
          const deltaLat = Math.cos(headingRad) * speedFactor;
          const deltaLng = Math.sin(headingRad) * speedFactor * 1.25;

          const newLat = vehicle.lat + deltaLat;
          const newLng = vehicle.lng + deltaLng;

          // Minor heading fluctuations simulating natural turns
          const headingJitter = (Math.random() - 0.5) * 4;
          let newHeading = (vehicle.heading + headingJitter) % 360;
          if (newHeading < 0) newHeading += 360;

          // Minor speed variations
          const speedJitter = Math.floor((Math.random() - 0.5) * 4);
          const newSpeed = Math.max(20, Math.min(95, vehicle.speedKmh + speedJitter));

          // HOS countdown
          const driveTimeRemaining = Math.max(0, vehicle.driver.hosDriveTimeRemaining - Math.floor(2 * simSpeed));
          const dutyTimeRemaining = Math.max(0, vehicle.driver.hosDutyTimeRemaining - Math.floor(2 * simSpeed));
          const breakTimeRemaining = Math.max(0, vehicle.driver.hosBreakTimeRemaining - Math.floor(2 * simSpeed));

          // Append waypoint
          const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false });
          const newWaypoint = { lat: newLat, lng: newLng, speed: newSpeed, timestamp: nowStr };
          const updatedHistory = [...vehicle.routeHistory.slice(-15), newWaypoint];

          // Fuel/Battery consumption
          const newFuel = vehicle.isElectric
            ? vehicle.fuelLevelPct
            : Math.max(2, vehicle.fuelLevelPct - 0.02 * simSpeed);
          const newBattery = vehicle.isElectric
            ? Math.max(5, vehicle.batterySocPct - 0.04 * simSpeed)
            : vehicle.batterySocPct;

          return {
            ...vehicle,
            lat: newLat,
            lng: newLng,
            heading: newHeading,
            speedKmh: newSpeed,
            fuelLevelPct: Number(newFuel.toFixed(1)),
            batterySocPct: Number(newBattery.toFixed(1)),
            odometerKm: Number((vehicle.odometerKm + (newSpeed / 3600) * 2 * simSpeed).toFixed(2)),
            lastPingTime: 'Just now',
            routeHistory: updatedHistory,
            driver: {
              ...vehicle.driver,
              hosDriveTimeRemaining: driveTimeRemaining,
              hosDutyTimeRemaining: dutyTimeRemaining,
              hosBreakTimeRemaining: breakTimeRemaining,
              distanceDrivenTodayKm: Number((vehicle.driver.distanceDrivenTodayKm + (newSpeed / 3600) * 2 * simSpeed).toFixed(1))
            }
          };
        })
      );
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isSimulating, simSpeed]);

  // Remote vehicle commands
  const toggleImmobilizer = useCallback((vehicleId: string) => {
    setVehicles((prev) =>
      prev.map((v) => {
        if (v.id === vehicleId) {
          const nextState = !v.isImmobilized;
          return {
            ...v,
            isImmobilized: nextState,
            status: nextState ? 'alert' : 'parked',
            speedKmh: nextState ? 0 : v.speedKmh,
            engineState: nextState ? 'off' : v.engineState
          };
        }
        return v;
      })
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

  // Passenger manifest interactions
  const updatePassengerStatus = useCallback((vehicleId: string, passengerId: string, newStatus: 'boarded' | 'scheduled' | 'dropped_off' | 'no_show') => {
    setVehicles((prev) =>
      prev.map((v) => {
        if (v.id !== vehicleId) return v;
        const updatedPassengers = v.manifest.passengers.map((p) =>
          p.id === passengerId ? { ...p, status: newStatus } : p
        );
        const boardedCount = updatedPassengers.filter((p) => p.status === 'boarded').length;
        const wheelchairBoarded = updatedPassengers.filter((p) => p.status === 'boarded' && p.requiresWheelchair).length;
        return {
          ...v,
          manifest: {
            ...v.manifest,
            currentCount: boardedCount,
            wheelchairsOnboard: wheelchairBoarded,
            passengers: updatedPassengers
          }
        };
      })
    );
  }, []);

  // Filtered vehicles calculation
  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.licensePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.assignedRouteName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || v.status === statusFilter;

    let matchesType = true;
    if (typeFilter === 'community') matchesType = v.type === 'Community Shuttle' || v.type === 'Wheelchair Transit Van';
    else if (typeFilter === 'commercial') matchesType = v.type === 'Commercial Hauler' || v.type === 'Cargo Sprinter';
    else if (typeFilter === 'medic') matchesType = v.type === 'Medic Rapid Responder';
    else if (typeFilter === 'ev') matchesType = v.isElectric;

    return matchesSearch && matchesStatus && matchesType;
  });

  return {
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
  };
}
