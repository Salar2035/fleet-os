import { Vehicle, GeofenceZone, CADAnnotation } from '../types/fleet';

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'veh-401',
    code: 'HT-401',
    name: 'CAT 797F Ultra-Class Haul Truck #401',
    type: 'Ultra Haul Truck',
    make: 'Caterpillar',
    model: '797F Tier 4F Mining Hauler',
    year: 2023,
    licensePlate: 'MINE-HT401',
    vin: 'CAT0797FEW109281',
    isElectric: false,
    status: 'driving',
    lat: -23.3642,
    lng: 119.7214,
    elevationM: 184.2, // RL (Relative Level) Bench height
    heading: 48,
    speedKmh: 24, // Loaded uphill crawl
    haulRoadGradePct: 8.4, // Steep haul ramp gradient
    address: 'East Haul Ramp · Section B-4 (Bench 180 to ROM)',
    lastPingTime: 'Just now',
    fuelLevelPct: 82,
    batterySocPct: 0,
    odometerKm: 34120,
    engineRpm: 1750,
    cyclePhase: 'Hauling (Loaded)',
    assignedPitZone: 'North Pit · Bench 240 RL',
    destinationZone: 'Primary Gyratory Crusher #1',
    tripsTodayCount: 14,
    tonnesMovedToday: 4820,
    offlineBufferPacketCount: 0,
    isOfflineMode: false,
    isImmobilized: false,
    isDoorsLocked: true,
    isHazardFlashing: false,
    assignedRouteName: 'Ramp 04: Bench 240 Ore -> Crusher 01',
    geofenceZoneName: 'Main Pit East Haul Corridor',
    sensors: {
      payloadTonnes: 348.6,
      maxPayloadTonnes: 360.0,
      tkphTireRating: 412, // Tonne-Kilometre/Hr (safe < 480)
      maxTkph: 480,
      hydraulicPressurePsi: 3200,
      hydraulicTempC: 84,
      engineCoolantTempC: 92,
      fuelBurnRateLph: 184.2,
      slopeStabilityMmPerDay: 0.4,
      vibrationG: 0.12,
      cabinMethanePpm: 0.0,
      tirePressurePsi: {
        frontLeft: 115,
        frontRight: 114,
        rearLeftDual: 118,
        rearRightDual: 117
      }
    },
    driver: {
      id: 'op-01',
      name: 'Darren "Mack" Thorne',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      phone: '+61 491 570 110',
      email: 'd.thorne@pilbaramine.com',
      licenseNumber: 'WA-MINE-HV882',
      licenseExp: '2027-09-30',
      dutyStatus: 'driving',
      dutyStatusSince: '06:00 AWST',
      hosDriveTimeRemaining: 21600, // 6h left
      hosDutyTimeRemaining: 28800,
      hosCycleTimeRemaining: 180000,
      hosBreakTimeRemaining: 7200,
      safetyScore: 98,
      fatigueRiskScore: 'low',
      tripsTodayCount: 14,
      distanceDrivenTodayKm: 142.8,
      radioChannel: 'VHF-Ch 14 (Pit Ops)'
    },
    manifest: {
      isCommunityTransport: false,
      currentCount: 0,
      maxCapacity: 0,
      wheelchairsOnboard: 0,
      maxWheelchairSlots: 0,
      passengers: [],
      nextStop: {
        name: 'Primary Gyratory Crusher Hopper #1',
        etaMinutes: 3,
        distanceKm: 0.9,
        action: 'Dumping Ore (Grade 62.4% Fe)',
        passengerChanges: 'High-grade hematite discharge'
      }
    },
    diagnostics: {
      engineHealthPct: 98,
      batterySocPct: 95,
      oilLifePct: 78,
      brakePadWearPct: 24,
      coolantTempC: 92,
      transmissionTempC: 86,
      tirePressurePsi: {
        frontLeft: 115,
        frontRight: 114,
        rearLeft: 118,
        rearRight: 117
      },
      dtcCodes: [],
      lastDvirDate: 'Today, 05:45 AWST',
      lastDvirStatus: 'passed'
    },
    routeHistory: [
      { lat: -23.3680, lng: 119.7180, elevationM: 140, speed: 18, timestamp: '08:20:00' },
      { lat: -23.3665, lng: 119.7195, elevationM: 160, speed: 22, timestamp: '08:23:00' },
      { lat: -23.3650, lng: 119.7205, elevationM: 175, speed: 24, timestamp: '08:26:00' },
      { lat: -23.3642, lng: 119.7214, elevationM: 184, speed: 24, timestamp: '08:29:00' }
    ]
  },
  {
    id: 'veh-402',
    code: 'HT-402',
    name: 'Komatsu 930E-5 Electric Hauler #402',
    type: 'Ultra Haul Truck',
    make: 'Komatsu',
    model: '930E-5 Ultra-Class AC Drive',
    year: 2024,
    licensePlate: 'MINE-HT402',
    vin: 'KM930E5AC0918231',
    isElectric: true,
    status: 'driving',
    lat: -23.3590,
    lng: 119.7260,
    elevationM: 260.0,
    heading: 215,
    speedKmh: 42, // Empty return downhill
    haulRoadGradePct: -7.8,
    address: 'West Return Ramp (Crusher to Bench 240)',
    lastPingTime: 'Just now',
    fuelLevelPct: 0,
    batterySocPct: 78,
    odometerKm: 18900,
    engineRpm: 1200,
    cyclePhase: 'Returning (Empty)',
    assignedPitZone: 'Primary Gyratory Crusher #1',
    destinationZone: 'North Pit · Bench 240 (Shovel 201)',
    tripsTodayCount: 16,
    tonnesMovedToday: 5120,
    offlineBufferPacketCount: 0,
    isOfflineMode: false,
    isImmobilized: false,
    isDoorsLocked: true,
    isHazardFlashing: false,
    assignedRouteName: 'Ramp 02: Crusher -> Shovel 201 Return',
    geofenceZoneName: 'Primary Crusher Precinct',
    sensors: {
      payloadTonnes: 0.0,
      maxPayloadTonnes: 320.0,
      tkphTireRating: 280,
      maxTkph: 480,
      hydraulicPressurePsi: 2900,
      hydraulicTempC: 72,
      engineCoolantTempC: 45,
      fuelBurnRateLph: 34.0, // Dynamic braking regeneration
      slopeStabilityMmPerDay: 0.2,
      vibrationG: 0.08,
      cabinMethanePpm: 0.0,
      tirePressurePsi: {
        frontLeft: 112,
        frontRight: 112,
        rearLeftDual: 115,
        rearRightDual: 115
      }
    },
    driver: {
      id: 'op-02',
      name: 'Chloe Gallagher',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      phone: '+61 491 570 322',
      email: 'c.gallagher@pilbaramine.com',
      licenseNumber: 'WA-MINE-HV901',
      licenseExp: '2028-04-12',
      dutyStatus: 'driving',
      dutyStatusSince: '06:00 AWST',
      hosDriveTimeRemaining: 21600,
      hosDutyTimeRemaining: 28800,
      hosCycleTimeRemaining: 194400,
      hosBreakTimeRemaining: 7200,
      safetyScore: 99,
      fatigueRiskScore: 'low',
      tripsTodayCount: 16,
      distanceDrivenTodayKm: 164.2,
      radioChannel: 'VHF-Ch 14 (Pit Ops)'
    },
    manifest: {
      isCommunityTransport: false,
      currentCount: 0,
      maxCapacity: 0,
      wheelchairsOnboard: 0,
      maxWheelchairSlots: 0,
      passengers: [],
      nextStop: {
        name: 'Hydraulic Shovel Face 201 (Bench 240)',
        etaMinutes: 4,
        distanceKm: 1.8,
        action: 'Spotting under Shovel Bucket',
        passengerChanges: 'Prepare for 4-pass loading'
      }
    },
    diagnostics: {
      engineHealthPct: 100,
      batterySocPct: 78,
      oilLifePct: 92,
      brakePadWearPct: 14,
      coolantTempC: 45,
      transmissionTempC: 58,
      tirePressurePsi: {
        frontLeft: 112,
        frontRight: 112,
        rearLeft: 115,
        rearRight: 115
      },
      dtcCodes: [],
      lastDvirDate: 'Today, 05:30 AWST',
      lastDvirStatus: 'passed'
    },
    routeHistory: [
      { lat: -23.3550, lng: 119.7280, elevationM: 310, speed: 38, timestamp: '08:22:00' },
      { lat: -23.3570, lng: 119.7270, elevationM: 285, speed: 40, timestamp: '08:25:00' },
      { lat: -23.3590, lng: 119.7260, elevationM: 260, speed: 42, timestamp: '08:28:00' }
    ]
  },
  {
    id: 'veh-201',
    code: 'SHV-201',
    name: 'CAT 6060 Hydraulic Mining Shovel',
    type: 'Hydraulic Excavator',
    make: 'Caterpillar',
    model: '6060 Hydraulic Face Shovel (34m³ Bucket)',
    year: 2022,
    licensePlate: 'MINE-SHV201',
    vin: 'CAT6060EX009211',
    isElectric: false,
    status: 'idling',
    lat: -23.3710,
    lng: 119.7150,
    elevationM: 120.0,
    heading: 90,
    speedKmh: 0,
    haulRoadGradePct: 0.0,
    address: 'North Pit Floor · High-Grade Cut #3 (Bench 120 RL)',
    lastPingTime: 'Just now',
    fuelLevelPct: 68,
    batterySocPct: 0,
    odometerKm: 8420,
    engineRpm: 1600,
    cyclePhase: 'Spotting & Loading',
    assignedPitZone: 'North Pit · Bench 120 RL',
    destinationZone: 'Continuous Face Excavation',
    tripsTodayCount: 42,
    tonnesMovedToday: 14700,
    offlineBufferPacketCount: 0,
    isOfflineMode: false,
    isImmobilized: false,
    isDoorsLocked: true,
    isHazardFlashing: false,
    assignedRouteName: 'Fixed Position Excavation Face #03',
    geofenceZoneName: 'High-Grade Excavation Zone Alpha',
    sensors: {
      payloadTonnes: 54.0, // Per bucket pass
      maxPayloadTonnes: 60.0,
      tkphTireRating: 0,
      maxTkph: 0,
      hydraulicPressurePsi: 4600,
      hydraulicTempC: 89,
      engineCoolantTempC: 88,
      fuelBurnRateLph: 245.0,
      slopeStabilityMmPerDay: 0.8,
      vibrationG: 0.35,
      cabinMethanePpm: 0.0,
      tirePressurePsi: { frontLeft: 0, frontRight: 0, rearLeftDual: 0, rearRightDual: 0 }
    },
    driver: {
      id: 'op-03',
      name: 'Kev "Shovel" Henderson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      phone: '+61 491 570 882',
      email: 'k.henderson@pilbaramine.com',
      licenseNumber: 'WA-MINE-EX441',
      licenseExp: '2026-11-20',
      dutyStatus: 'on_duty',
      dutyStatusSince: '06:00 AWST',
      hosDriveTimeRemaining: 21600,
      hosDutyTimeRemaining: 28800,
      hosCycleTimeRemaining: 172800,
      hosBreakTimeRemaining: 7200,
      safetyScore: 96,
      fatigueRiskScore: 'low',
      tripsTodayCount: 42,
      distanceDrivenTodayKm: 1.2,
      radioChannel: 'VHF-Ch 14 (Pit Ops)'
    },
    manifest: {
      isCommunityTransport: false,
      currentCount: 0,
      maxCapacity: 0,
      wheelchairsOnboard: 0,
      maxWheelchairSlots: 0,
      passengers: [],
      nextStop: {
        name: 'Bench 120 Dig Face',
        etaMinutes: 0,
        distanceKm: 0,
        action: 'Loading Haul Truck HT-403',
        passengerChanges: 'Bucket 2 of 4 in progress'
      }
    },
    diagnostics: {
      engineHealthPct: 97,
      batterySocPct: 98,
      oilLifePct: 68,
      brakePadWearPct: 10,
      coolantTempC: 88,
      transmissionTempC: 82,
      tirePressurePsi: { frontLeft: 0, frontRight: 0, rearLeft: 0, rearRight: 0 },
      dtcCodes: [],
      lastDvirDate: 'Today, 05:15 AWST',
      lastDvirStatus: 'passed'
    },
    routeHistory: [{ lat: -23.3710, lng: 119.7150, elevationM: 120, speed: 0, timestamp: '08:00:00' }]
  },
  {
    id: 'veh-102',
    code: 'DRL-102',
    name: 'Epiroc Pit Viper 271 Autonomous Drill',
    type: 'Autonomous Drill',
    make: 'Epiroc',
    model: 'Pit Viper 271 XC Autonomous',
    year: 2023,
    licensePlate: 'MINE-DRL102',
    vin: 'EP271XC9910291',
    isElectric: false,
    status: 'alert',
    lat: -23.3610,
    lng: 119.7080,
    elevationM: 320.0,
    heading: 180,
    speedKmh: 0,
    haulRoadGradePct: 0.0,
    address: 'South-West Blast Pattern #12 (Bench 320 RL)',
    lastPingTime: '2s ago',
    fuelLevelPct: 54,
    batterySocPct: 0,
    odometerKm: 2100,
    engineRpm: 1900,
    cyclePhase: 'Spotting & Loading',
    assignedPitZone: 'Bench 320 Blast Pre-Split Pattern',
    destinationZone: 'Drill Hole #B12-48 (18m Target Depth)',
    tripsTodayCount: 38,
    tonnesMovedToday: 0,
    offlineBufferPacketCount: 14,
    isOfflineMode: true, // Operating with buffered telemetry in low-bandwidth bench
    isImmobilized: false,
    isDoorsLocked: true,
    isHazardFlashing: true,
    assignedRouteName: 'Blast Pattern Drill Grid 8x8m',
    geofenceZoneName: 'Blast Exclusion & Pre-Split Sector',
    sensors: {
      payloadTonnes: 0.0,
      maxPayloadTonnes: 0.0,
      tkphTireRating: 0,
      maxTkph: 0,
      hydraulicPressurePsi: 4800,
      hydraulicTempC: 98, // High hydraulic temp alert
      engineCoolantTempC: 104,
      fuelBurnRateLph: 142.0,
      slopeStabilityMmPerDay: 1.8, // Seismic displacement alert
      vibrationG: 0.88,
      cabinMethanePpm: 0.0,
      tirePressurePsi: { frontLeft: 0, frontRight: 0, rearLeftDual: 0, rearRightDual: 0 }
    },
    driver: {
      id: 'op-04',
      name: 'Autonomous Controller · Tele-Remote',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      phone: '+61 491 570 990',
      email: 'tele.drill@pilbaramine.com',
      licenseNumber: 'WA-MINE-AUT01',
      licenseExp: '2029-01-01',
      dutyStatus: 'on_duty',
      dutyStatusSince: '06:00 AWST',
      hosDriveTimeRemaining: 28800,
      hosDutyTimeRemaining: 36000,
      hosCycleTimeRemaining: 216000,
      hosBreakTimeRemaining: 18000,
      safetyScore: 84,
      fatigueRiskScore: 'low',
      tripsTodayCount: 38,
      distanceDrivenTodayKm: 0.8,
      radioChannel: 'VHF-Ch 08 (Blast Ops)'
    },
    manifest: {
      isCommunityTransport: false,
      currentCount: 0,
      maxCapacity: 0,
      wheelchairsOnboard: 0,
      maxWheelchairSlots: 0,
      passengers: [],
      nextStop: {
        name: 'Borehole #B12-48 Target Depth 18.0m',
        etaMinutes: 1,
        distanceKm: 0.0,
        action: 'Sub-Drill Bit Penetration 16.4m / 18.0m',
        passengerChanges: 'Penetration rate: 1.2 m/min'
      }
    },
    diagnostics: {
      engineHealthPct: 76,
      batterySocPct: 88,
      oilLifePct: 42,
      brakePadWearPct: 12,
      coolantTempC: 104,
      transmissionTempC: 98,
      tirePressurePsi: { frontLeft: 0, frontRight: 0, rearLeft: 0, rearRight: 0 },
      dtcCodes: [
        {
          code: 'HYD-0492',
          severity: 'warning',
          description: 'High Hydraulic Rotary Head Temperature (98°C > 90°C SLA)',
          subsystem: 'Drill Hydraulics',
          detectedAt: 'Today, 08:14 AWST'
        },
        {
          code: 'SLP-9102',
          severity: 'critical',
          description: 'Geotechnical Slope Radar Warning (1.8mm/day displacement at Bench 320 Crest)',
          subsystem: 'Slope Radar Telemetry',
          detectedAt: 'Today, 08:22 AWST'
        }
      ],
      lastDvirDate: 'Today, 05:00 AWST',
      lastDvirStatus: 'minor_defect'
    },
    routeHistory: [{ lat: -23.3610, lng: 119.7080, elevationM: 320, speed: 0, timestamp: '08:10:00' }]
  },
  {
    id: 'veh-301',
    code: 'WTR-301',
    name: 'CAT 777G Heavy Mine Water Sprayer',
    type: 'Water Tanker',
    make: 'Caterpillar',
    model: '777G 75,000L Dust Suppression Sprayer',
    year: 2022,
    licensePlate: 'MINE-WTR301',
    vin: 'CAT777GWTR99201',
    isElectric: false,
    status: 'driving',
    lat: -23.3630,
    lng: 119.7235,
    elevationM: 210.0,
    heading: 330,
    speedKmh: 32,
    haulRoadGradePct: 4.2,
    address: 'East Haul Ramp · Dust Suppression Circuit',
    lastPingTime: 'Just now',
    fuelLevelPct: 74,
    batterySocPct: 0,
    odometerKm: 41200,
    engineRpm: 1550,
    cyclePhase: 'Hauling (Loaded)',
    assignedPitZone: 'Ramp 04 Spray Corridor',
    destinationZone: 'Standpipe Refill Station #2',
    tripsTodayCount: 8,
    tonnesMovedToday: 600,
    offlineBufferPacketCount: 0,
    isOfflineMode: false,
    isImmobilized: false,
    isDoorsLocked: true,
    isHazardFlashing: false,
    assignedRouteName: 'Continuous Haul Road Wet-Down',
    geofenceZoneName: 'Main Pit East Haul Corridor',
    sensors: {
      payloadTonnes: 72.0, // Water tank capacity
      maxPayloadTonnes: 75.0,
      tkphTireRating: 310,
      maxTkph: 450,
      hydraulicPressurePsi: 2800,
      hydraulicTempC: 68,
      engineCoolantTempC: 86,
      fuelBurnRateLph: 92.0,
      slopeStabilityMmPerDay: 0.1,
      vibrationG: 0.09,
      cabinMethanePpm: 0.0,
      tirePressurePsi: { frontLeft: 105, frontRight: 105, rearLeftDual: 108, rearRightDual: 108 }
    },
    driver: {
      id: 'op-05',
      name: 'Shane Macintyre',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      phone: '+61 491 570 411',
      email: 's.macintyre@pilbaramine.com',
      licenseNumber: 'WA-MINE-WTR19',
      licenseExp: '2027-02-28',
      dutyStatus: 'driving',
      dutyStatusSince: '06:00 AWST',
      hosDriveTimeRemaining: 21600,
      hosDutyTimeRemaining: 28800,
      hosCycleTimeRemaining: 187200,
      hosBreakTimeRemaining: 7200,
      safetyScore: 97,
      fatigueRiskScore: 'low',
      tripsTodayCount: 8,
      distanceDrivenTodayKm: 88.0,
      radioChannel: 'VHF-Ch 14 (Pit Ops)'
    },
    manifest: {
      isCommunityTransport: false,
      currentCount: 0,
      maxCapacity: 0,
      wheelchairsOnboard: 0,
      maxWheelchairSlots: 0,
      passengers: [],
      nextStop: {
        name: 'High-Volume Standpipe Station #2',
        etaMinutes: 6,
        distanceKm: 2.2,
        action: 'Water Cannon Refill (75k Litres)',
        passengerChanges: 'Flow rate 8,000 L/min'
      }
    },
    diagnostics: {
      engineHealthPct: 99,
      batterySocPct: 98,
      oilLifePct: 84,
      brakePadWearPct: 18,
      coolantTempC: 86,
      transmissionTempC: 78,
      tirePressurePsi: { frontLeft: 105, frontRight: 105, rearLeft: 108, rearRight: 108 },
      dtcCodes: [],
      lastDvirDate: 'Today, 05:40 AWST',
      lastDvirStatus: 'passed'
    },
    routeHistory: [
      { lat: -23.3650, lng: 119.7220, elevationM: 195, speed: 30, timestamp: '08:20:00' },
      { lat: -23.3640, lng: 119.7230, elevationM: 202, speed: 32, timestamp: '08:24:00' },
      { lat: -23.3630, lng: 119.7235, elevationM: 210, speed: 32, timestamp: '08:28:00' }
    ]
  }
];

export const MOCK_GEOFENCES: GeofenceZone[] = [
  {
    id: 'geo-pit-01',
    name: 'North Pit Active Floor (Bench 120-180 RL)',
    type: 'open_pit',
    elevationRL: 120,
    safetyStatus: 'active',
    coordinates: [
      [-23.360, 119.705],
      [-23.360, 119.725],
      [-23.375, 119.725],
      [-23.375, 119.705]
    ],
    color: '#06B6D4',
    vehiclesInsideCount: 3,
    tonnesHourlyRate: 2400
  },
  {
    id: 'geo-crush-01',
    name: 'Primary Gyratory Crusher & ROM Pad',
    type: 'primary_crusher',
    elevationRL: 340,
    safetyStatus: 'active',
    coordinates: [
      [-23.352, 119.722],
      [-23.352, 119.735],
      [-23.360, 119.735],
      [-23.360, 119.722]
    ],
    color: '#10B981',
    vehiclesInsideCount: 1,
    tonnesHourlyRate: 3800
  },
  {
    id: 'geo-blast-01',
    name: 'Scheduled Blast Zone B-12 (Exclusion Radius 500m)',
    type: 'blast_exclusion',
    elevationRL: 320,
    safetyStatus: 'restricted',
    coordinates: [
      [-23.358, 119.702],
      [-23.358, 119.712],
      [-23.365, 119.712],
      [-23.365, 119.702]
    ],
    color: '#EF4444',
    vehiclesInsideCount: 1
  }
];

export const MOCK_CAD_ANNOTATIONS: CADAnnotation[] = [
  {
    id: 'cad-01',
    type: 'fault',
    label: 'Geological Shear Zone Fault #F-04 (Dip 68° W)',
    coordinates: [
      [-23.362, 119.710],
      [-23.372, 119.718]
    ],
    color: '#F59E0B',
    strikeDip: '340° / 68° W'
  },
  {
    id: 'cad-02',
    type: 'blast_boundary',
    label: 'Pre-Split Blast Boundary Pattern 12B',
    coordinates: [
      [-23.359, 119.705],
      [-23.359, 119.710],
      [-23.363, 119.710],
      [-23.363, 119.705]
    ],
    color: '#EF4444',
    depthM: 18.0
  }
];
