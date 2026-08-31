export type VehicleStatus = 'driving' | 'idling' | 'parked' | 'offline' | 'alert';
export type DutyStatus = 'driving' | 'on_duty' | 'sleeper' | 'off_duty';
export type VehicleType = 
  | 'Community Shuttle' 
  | 'Wheelchair Transit Van' 
  | 'Commercial Hauler' 
  | 'EV Minibus' 
  | 'Medic Rapid Responder' 
  | 'Cargo Sprinter';

export interface Passenger {
  id: string;
  name: string;
  phone: string;
  pickupStop: string;
  dropoffStop: string;
  scheduledPickup: string;
  scheduledDropoff: string;
  status: 'boarded' | 'scheduled' | 'dropped_off' | 'no_show';
  requiresWheelchair: boolean;
  specialAssistance?: string;
  fareStatus: 'paid' | 'pass_holder' | 'concession' | 'subsidized';
}

export interface PassengerManifest {
  isCommunityTransport: boolean;
  currentCount: number;
  maxCapacity: number;
  wheelchairsOnboard: number;
  maxWheelchairSlots: number;
  passengers: Passenger[];
  nextStop: {
    name: string;
    etaMinutes: number;
    distanceKm: number;
    action: 'Pickup' | 'Drop-off' | 'Transfer' | 'Terminus';
    passengerChanges: string;
  };
}

export interface DTCCode {
  code: string;
  severity: 'critical' | 'warning' | 'info';
  description: string;
  subsystem: string;
  detectedAt: string;
}

export interface Diagnostics {
  engineHealthPct: number;
  batterySocPct: number;
  oilLifePct: number;
  brakePadWearPct: number;
  coolantTempC: number;
  transmissionTempC: number;
  tirePressurePsi: {
    frontLeft: number;
    frontRight: number;
    rearLeft: number;
    rearRight: number;
  };
  dtcCodes: DTCCode[];
  lastDvirDate: string;
  lastDvirStatus: 'passed' | 'minor_defect' | 'critical_defect';
}

export interface Driver {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  email: string;
  licenseNumber: string;
  licenseExp: string;
  dutyStatus: DutyStatus;
  dutyStatusSince: string;
  // Motive standard HOS Clocks
  hosDriveTimeRemaining: number; // in seconds (e.g. 11h max)
  hosDutyTimeRemaining: number;  // in seconds (e.g. 14h max)
  hosCycleTimeRemaining: number; // in seconds (e.g. 70h/8day)
  hosBreakTimeRemaining: number; // in seconds (e.g. 8h max driving without 30m break)
  safetyScore: number; // 0-100
  fatigueRiskScore: 'low' | 'moderate' | 'high' | 'critical';
  tripsTodayCount: number;
  distanceDrivenTodayKm: number;
}

export interface GPSWaypoint {
  lat: number;
  lng: number;
  speed: number;
  timestamp: string;
}

export interface Vehicle {
  id: string;
  code: string; // e.g. "VAN-104"
  name: string; // e.g. "Metro Transit Shuttle #4"
  type: VehicleType;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  vin: string;
  isElectric: boolean;
  
  // Real-time tracking & state
  status: VehicleStatus;
  lat: number;
  lng: number;
  heading: number; // 0-360 degrees
  speedKmh: number;
  address: string;
  lastPingTime: string;
  
  // Telemetry
  fuelLevelPct: number;
  batterySocPct: number;
  odometerKm: number;
  engineRpm: number;
  engineState: 'running' | 'idle' | 'off';
  
  // Remote state control
  isImmobilized: boolean;
  isDoorsLocked: boolean;
  isHazardFlashing: boolean;
  
  // Assigned Driver & Manifest
  driver: Driver;
  manifest: PassengerManifest;
  diagnostics: Diagnostics;
  
  // Route history
  routeHistory: GPSWaypoint[];
  assignedRouteName: string;
  geofenceZoneName?: string;
}

export interface AISafetyEvent {
  id: string;
  vehicleId: string;
  vehicleCode: string;
  driverName: string;
  driverAvatar: string;
  type: 'cell_phone' | 'distracted_driving' | 'harsh_braking' | 'harsh_acceleration' | 'tailgating' | 'speeding_zone' | 'drowsiness_detected';
  severity: 'critical' | 'warning' | 'moderate';
  timestamp: string;
  location: string;
  speedKmh: number;
  speedLimitKmh: number;
  gForce?: number;
  aiConfidencePct: number;
  status: 'needs_review' | 'coached' | 'dismissed';
  notes?: string;
  videoDurationSec: number;
  videoThumbnail: string;
}

export interface GeofenceZone {
  id: string;
  name: string;
  type: 'hub' | 'depot' | 'hospital' | 'school' | 'maintenance';
  coordinates: [number, number][];
  color: string;
  radiusMeters?: number;
  vehiclesInsideCount: number;
}
