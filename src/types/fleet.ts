export type MiningCategory = 
  | 'Ultra Haul Truck' 
  | 'Hydraulic Excavator' 
  | 'Autonomous Drill' 
  | 'Wheel Loader' 
  | 'Water Tanker' 
  | 'Exploration Rover';

export type HaulCyclePhase = 
  | 'Spotting & Loading' 
  | 'Hauling (Loaded)' 
  | 'Queueing at Crusher' 
  | 'Dumping at ROM' 
  | 'Returning (Empty)' 
  | 'Parked at Bay';

export type PitZoneType = 
  | 'open_pit' 
  | 'bench' 
  | 'blast_exclusion' 
  | 'primary_crusher' 
  | 'rom_pad' 
  | 'waste_dump' 
  | 'tailings_dam';

export interface MiningSensorTelemetry {
  payloadTonnes: number;
  maxPayloadTonnes: number;
  tkphTireRating: number; // Tonne-Kilometre Per Hour
  maxTkph: number;
  hydraulicPressurePsi: number;
  hydraulicTempC: number;
  engineCoolantTempC: number;
  fuelBurnRateLph: number;
  slopeStabilityMmPerDay: number;
  vibrationG: number;
  cabinMethanePpm: number;
  tirePressurePsi: {
    frontLeft: number;
    frontRight: number;
    rearLeftDual: number;
    rearRightDual: number;
  };
}

export interface Operator {
  id: string;
  name: string;
  avatar: string;
  license: string;
  shiftStartedAt: string;
  shiftHoursRemaining: number;
  fatigueRiskScore: 'low' | 'moderate' | 'high';
  radioChannel: string;
  safetyCertifications: string[];
}

export interface GPSWaypoint {
  lat: number;
  lng: number;
  elevationM: number;
  speed: number;
  timestamp: string;
}

export interface DTCCode {
  code: string;
  severity: 'critical' | 'warning' | 'info';
  description: string;
  subsystem: string;
  detectedAt: string;
}

export interface AISafetyEvent {
  id: string;
  vehicleId: string;
  vehicleCode: string;
  driverName: string;
  driverAvatar: string;
  timestamp: string;
  type: 'distracted_driving' | 'cell_phone' | 'forward_collision_warning' | 'harsh_braking' | 'fatigue_drowsiness' | 'seatbelt_unbuckled';
  severity: 'critical' | 'warning' | 'moderate';
  status: 'needs_review' | 'coached' | 'dismissed';
  videoThumbnail: string;
  videoDurationSec: number;
  speedKmh: number;
  location: string;
  aiConfidencePct: number;
  notes: string;
}

export interface Vehicle {
  id: string;
  code: string;
  name: string;
  type: MiningCategory;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  vin: string;
  isElectric: boolean;
  
  status: 'driving' | 'idling' | 'parked' | 'offline' | 'alert';
  lat: number;
  lng: number;
  elevationM: number;
  heading: number;
  speedKmh: number;
  haulRoadGradePct: number;
  address: string;
  lastPingTime: string;
  
  cyclePhase: HaulCyclePhase;
  assignedPitZone: string;
  destinationZone: string;
  tripsTodayCount: number;
  tonnesMovedToday: number;
  
  offlineBufferPacketCount: number;
  isOfflineMode: boolean;
  
  isImmobilized: boolean;
  isDoorsLocked: boolean;
  isHazardFlashing: boolean;
  
  sensors: MiningSensorTelemetry;
  driver: {
    id: string;
    name: string;
    avatar: string;
    phone: string;
    email: string;
    licenseNumber: string;
    licenseExp: string;
    dutyStatus: 'driving' | 'on_duty' | 'sleeper' | 'off_duty';
    dutyStatusSince: string;
    hosDriveTimeRemaining: number;
    hosDutyTimeRemaining: number;
    hosCycleTimeRemaining: number;
    hosBreakTimeRemaining: number;
    safetyScore: number;
    fatigueRiskScore: 'low' | 'moderate' | 'high';
    tripsTodayCount: number;
    distanceDrivenTodayKm: number;
    radioChannel?: string;
  };
  manifest: {
    isCommunityTransport: boolean;
    currentCount: number;
    maxCapacity: number;
    wheelchairsOnboard: number;
    maxWheelchairSlots: number;
    passengers: any[];
    nextStop: {
      name: string;
      etaMinutes: number;
      distanceKm: number;
      action: string;
      passengerChanges: string;
    };
  };
  diagnostics: {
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
  };
  routeHistory: GPSWaypoint[];
  assignedRouteName: string;
  geofenceZoneName?: string;
  fuelLevelPct: number;
  batterySocPct: number;
  odometerKm: number;
  engineRpm: number;
}

export interface GeofenceZone {
  id: string;
  name: string;
  type: PitZoneType;
  coordinates: [number, number][];
  color: string;
  elevationRL: number;
  safetyStatus: 'active' | 'blast_cleared' | 'restricted' | 'evacuate';
  vehiclesInsideCount: number;
  tonnesHourlyRate?: number;
}

export interface CADAnnotation {
  id: string;
  type: 'fault' | 'blast_boundary' | 'grade_marker' | 'borehole';
  label: string;
  coordinates: [number, number][];
  color: string;
  depthM?: number;
  strikeDip?: string;
}
