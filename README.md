# Fleet OS | Enterprise Fleet & Community Transport Management System

An industrial-grade Fleet Operating and Management System built with **React 18, TypeScript, Tailwind CSS, Leaflet, and Lucide Icons**, benchmarked against **Motive (KeepTruckin)**.

---

## 🌟 Key Features

### 1. 2D Geospatial Fleet Command & Live GPS Tracking
- **Real-Time GPS Engine**: Sub-2-second telemetry simulation with smooth coordinate interpolation, vehicle heading vector rotation, speed variation, and dynamic breadcrumbs.
- **Interactive Multi-layer Basemaps**: Tactical Dark, CartoDB Positron (Light), ESRI Satellite, and OpenStreetMap.
- **Geofence Hubs & Traffic Overlays**: Visual polygons for transit hubs, central depots, and hospital complexes with vehicle entry/exit counters.
- **Scheduled Passenger Stop Pins**: Visual pins for passenger pickups/drop-offs with interactive popups.

### 2. Interactive Left Slide-Out Detailed Drawer
Clicking any vehicle marker or asset queue item slides open the comprehensive operational panel:
- **⚡ Overview & Telematics**: Live speedometer dial, fuel / EV battery SOC, odometer, engine RPM, coolant temp, street address, and remote encrypted commands (**Engine Immobilizer Anti-Theft Lock**, **Door Lock/Unlock**, **Hazard Flashers**).
- **👤 Driver & HOS Compliance**: Driver profile, contact buttons, Motive 4-Ring HOS countdown clocks (11h Drive, 14h Shift, 70h Cycle, 30m Rest Break), Safety score, and AI Fatigue risk meter.
- **👥 Passenger Manifest & Community Transport**: Seated occupancy gauge, wheelchair accessibility (WAV) slots, next stop ETA with boarding changes, and passenger roster with **Board** / **Drop-off** action controls.
- **📹 Dual AI Smart Dashcam Stream**: Road front camera and in-cab driver camera with real-time AI bounding boxes (lead distance tracking, gaze & cell phone usage detection).
- **🔧 OBD-II Diagnostics & TPMS**: Active DTC error code center with severity flags, 4-wheel TPMS tire pressure heatmap graphic, and digital DVIR sign-offs.
- **📍 Route Breadcrumb Timeline**: Chronological GPS waypoint logs with export capabilities.

### 3. Integrated Operational Modules
- **🛰️ Live Command Map**: Split-view operational canvas with collapsible fleet queue.
- **👥 Community Transit Dispatch**: Central passenger booking schedule, wheelchair dispatching, on-time performance metrics.
- **🛡️ AI Dashcam Safety Center**: Incident video reviewer modal with driver coaching workflows.
- **📋 FMCSA ELD Compliance Hub**: 24-Hour Duty Status Grid (Off Duty, Sleeper, Driving, On Duty) & DVIR archive.
- **🔧 Preventative Maintenance & OBD-II**: Fleet health matrix, tire wear monitor, and automated repair work order dispatcher.
- **📱 Driver Mobile App Simulator**: Dedicated smartphone mockup terminal for the field/driver persona (Pre-trip DVIR checklist, passenger manifest scanner, turn-by-turn routing).

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation & Launch
```bash
# Navigate to project directory
cd "d:/Tech GIS/Projects/Fleet OS"

# Install dependencies (already installed)
npm install

# Start Vite Development Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
