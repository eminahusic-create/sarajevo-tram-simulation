/*
 * Sarajevo Tram Simulation - FINAL GEOMETRIC FIX
 * * CORRECTIONS:
 * 1. MOVED Stadion & Koledž significantly RIGHT (East) as per green arrows.
 * 2. BROKE the line geometry: It is no longer a smooth curve.
 * - Segment A: Ilidža -> Koledž (Diagonal South-East)
 * - Segment B: Koledž -> Sokolovići (Vertical/South)
 * - Segment C: Sokolovići -> Hrasnica (Diagonal South-East)
 */

const simulationData = {
  lines: [
    {
      id: '1',
      name: 'Line 1: Željeznička stanica – Baščaršija',
      numTrams: 1,
      headway: 15,
      peakTrams: 0,
      stops: [
        'Željeznička stanica', 'Tehnička škola (Out)', 'Muzeji (Eastbound)', 'Marijin Dvor (Eastbound)', 
        'Skenderija', 'Pošta', 'Drvenija', 'Latinska ćuprija', 'Vijećnica', 
        'Baščaršija',
        'Katedrala', 'Banka', 'Park', 'Marijin Dvor (Westbound)', 'Muzeji (Westbound)', 
        'Tehnička škola (In)', 'Željeznička stanica'
      ]
    },
    {
      id: '2',
      name: 'Line 2: Čengić Vila – Baščaršija',
      numTrams: 1,
      headway: 10,
      peakTrams: 0,
      stops: [
        'Čengić Vila (Eastbound)', 'Dolac Malta (Eastbound)', 'Socijalno (Eastbound)', 'Pofalići (Eastbound)', 'Univerzitet (Eastbound)', 
        'Muzeji (Eastbound)', 'Marijin Dvor (Eastbound)', 
        'Skenderija', 'Pošta', 'Drvenija', 'Latinska ćuprija', 'Vijećnica', 
        'Baščaršija',
        'Katedrala', 'Banka', 'Park', 'Marijin Dvor (Westbound)', 'Muzeji (Westbound)', 
        'Univerzitet (Westbound)', 'Pofalići (Westbound)', 'Socijalno (Westbound)', 'Dolac Malta (Westbound)', 'Čengić Vila (Westbound)'
      ]
    },
    {
      id: '3',
      name: 'Line 3: Ilidža – Baščaršija',
      numTrams: 4,
      headway: 5,
      // During the peak periods (morning and afternoon) an additional vehicle is
      // dispatched from each terminus.  This ensures the busy corridor has
      // higher service frequency without overloading the all‑day schedule.
      peakTrams: 1,
      stops: [
        'Ilidža (Eastbound)', 'Kasindolska (Eastbound)', 'Energoinvest (Eastbound)', 'Stup (Eastbound)', 'Avaz (Eastbound)', 'Nedžarići (Eastbound)', 
        'Alipašino Polje (Eastbound)', 'RTV Dom (Eastbound)', 'Alipašin most (Eastbound)', 'Otoka (Eastbound)', 'Čengić Vila (Eastbound)', 
        'Dolac Malta (Eastbound)', 'Socijalno (Eastbound)', 'Pofalići (Eastbound)', 'Univerzitet (Eastbound)', 'Muzeji (Eastbound)', 
        'Marijin Dvor (Eastbound)', 
        'Skenderija', 'Pošta', 'Drvenija', 'Latinska ćuprija', 'Vijećnica', 
        'Baščaršija',
        'Katedrala', 'Banka', 'Park', 'Marijin Dvor (Westbound)', 'Muzeji (Westbound)', 
        'Univerzitet (Westbound)', 'Pofalići (Westbound)', 'Socijalno (Westbound)', 'Dolac Malta (Westbound)', 
        'Čengić Vila (Westbound)', 'Otoka (Westbound)', 'Alipašin most (Westbound)', 'RTV Dom (Westbound)', 'Alipašino Polje (Westbound)', 
        'Nedžarići (Westbound)', 'Avaz (Westbound)', 'Stup (Westbound)', 'Energoinvest (Westbound)', 'Kasindolska (Westbound)', 'Ilidža (Westbound)'
      ]
    },
    {
      id: '4',
      name: 'Line 4: Ilidža – Željeznička stanica',
      numTrams: 1,
      headway: 12,
      peakTrams: 0,
      stops: [
        'Ilidža (Eastbound)', 'Kasindolska (Eastbound)', 'Energoinvest (Eastbound)', 'Stup (Eastbound)', 'Avaz (Eastbound)', 'Nedžarići (Eastbound)', 
        'Alipašino Polje (Eastbound)', 'RTV Dom (Eastbound)', 'Alipašin most (Eastbound)', 'Otoka (Eastbound)', 'Čengić Vila (Eastbound)', 
        'Dolac Malta (Eastbound)', 'Socijalno (Eastbound)', 'Pofalići (Eastbound)', 'Univerzitet (Eastbound)', 'Muzeji (Eastbound)', 
        'Tehnička škola (In)', 'Željeznička stanica',
        'Tehnička škola (Out)', 'Muzeji (Westbound)', 'Univerzitet (Westbound)', 'Pofalići (Westbound)', 'Socijalno (Westbound)', 
        'Dolac Malta (Westbound)', 'Čengić Vila (Westbound)', 'Otoka (Westbound)', 'Alipašin most (Westbound)', 'RTV Dom (Westbound)', 
        'Alipašino Polje (Westbound)', 'Nedžarići (Westbound)', 'Avaz (Westbound)', 'Stup (Westbound)', 'Energoinvest (Westbound)', 
        'Kasindolska (Westbound)', 'Ilidža (Westbound)'
      ]
    },
    {
      id: '6',
      name: 'Line 6: Ilidža – Skenderija',
      numTrams: 1,
      headway: 8,
      peakTrams: 0,
      stops: [
        'Ilidža (Eastbound)', 'Kasindolska (Eastbound)', 'Energoinvest (Eastbound)', 'Stup (Eastbound)', 'Avaz (Eastbound)', 'Nedžarići (Eastbound)', 
        'Alipašino Polje (Eastbound)', 'RTV Dom (Eastbound)', 'Alipašin most (Eastbound)', 'Otoka (Eastbound)', 'Čengić Vila (Eastbound)', 
        'Dolac Malta (Eastbound)', 'Socijalno (Eastbound)', 'Pofalići (Eastbound)', 'Univerzitet (Eastbound)', 'Muzeji (Eastbound)', 
        'Marijin Dvor (Eastbound)', 'Skenderija',
        'Marijin Dvor (Westbound)', 'Muzeji (Westbound)', 'Univerzitet (Westbound)', 'Pofalići (Westbound)', 'Socijalno (Westbound)', 
        'Dolac Malta (Westbound)', 'Čengić Vila (Westbound)', 'Otoka (Westbound)', 'Alipašin most (Westbound)', 'RTV Dom (Westbound)', 
        'Alipašino Polje (Westbound)', 'Nedžarići (Westbound)', 'Avaz (Westbound)', 'Stup (Westbound)', 'Energoinvest (Westbound)', 
        'Kasindolska (Westbound)', 'Ilidža (Westbound)'
      ]
    },
    {
      id: '8',
      name: 'Line 8: Hrasnica – Baščaršija',
      numTrams: 3,
      headway: 6,
      // Provide one extra tram during the peak periods to handle heavy demand
      // to and from the Hrasnica corridor.  This ensures additional capacity
      // during morning and afternoon rush hours.
      peakTrams: 1,
      stops: [
        'Famos', 
        'Obdanište (Out)', 
        'Hrasnica Dom (Out)', 
        'Hrasnica Ulaz (Out)', 
        'Cvjećara (Out)', 
        'Sokolovići (Out)', 
        'Koledž (Out)', 
        'Stadion (Out)', 
        'Škola (Out)', 
        'Ilidža (Eastbound)',
        
        'Kasindolska (Eastbound)', 'Energoinvest (Eastbound)', 'Stup (Eastbound)', 'Avaz (Eastbound)', 'Nedžarići (Eastbound)',
        'Alipašino Polje (Eastbound)', 'RTV Dom (Eastbound)', 'Alipašin most (Eastbound)', 'Otoka (Eastbound)',
        'Čengić Vila (Eastbound)', 'Dolac Malta (Eastbound)', 'Socijalno (Eastbound)', 'Pofalići (Eastbound)',
        'Univerzitet (Eastbound)', 'Muzeji (Eastbound)', 'Marijin Dvor (Eastbound)', 
        'Skenderija', 'Pošta', 'Drvenija', 'Latinska ćuprija', 'Vijećnica', 
        'Baščaršija',
        
        'Katedrala', 'Banka', 'Park', 'Marijin Dvor (Westbound)', 'Muzeji (Westbound)', 
        'Univerzitet (Westbound)', 'Pofalići (Westbound)', 'Socijalno (Westbound)', 'Dolac Malta (Westbound)', 'Čengić Vila (Westbound)', 
        'Otoka (Westbound)', 'Alipašin most (Westbound)', 'RTV Dom (Westbound)', 'Alipašino Polje (Westbound)', 
        'Nedžarići (Westbound)', 'Avaz (Westbound)', 'Stup (Westbound)', 'Energoinvest (Westbound)', 'Kasindolska (Westbound)', 
        'Ilidža (Westbound)',
        
        'Škola (In)', 
        'Stadion (In)', 
        'Koledž (In)', 
        'Sokolovići (In)', 
        'Cvjećara (In)', 
        'Hrasnica Ulaz (In)', 
        'Hrasnica Dom (In)', 
        'Obdanište (In)', 
        'Famos'
      ]
    }
  ],
  demand: {}
};

let trams = [];
let animationId = null;
let simTime = 0;       
let lastUpdate = 0;   
let simSpeed = 1;     
let running = false;
let hoveredStation = null; 

const simulationSettings = {
  startHour: 5,
  endHour: 24,
  dayType: 'weekday',
  // Duration of the green phase at traffic lights (seconds). A red phase of equal length follows.
  greenLightDuration: 60,
  // Energy consumption per vehicle kilometre (kWh). Default based on ~12 MJ per vehicle‑km【859040961200658†L268-L279】 ≈ 3.33 kWh.
  energyPerKm: 3.33,
  // Carbon emissions per passenger kilometre for cars (kg). Approx based on 106 g CO₂/km average for new cars【450765418788874†L99-L110】 and average occupancy 1.5 passengers.
  carCO2PerPassengerKm: 0.07,
  // CO₂ emissions per kWh of electricity (kg). EU‑27 average 0.288 kg CO₂/kWh【790663586569492†L169-L170】.
  electricityCO2PerKwh: 0.288,
  // Maximum base demand per 15‑minute interval (passengers) used for demand generation. A higher value
  // produces more passengers overall. Increased to reflect larger city populations and
  // encourage heavier flows through the network.
  // Maximum base demand per 15‑minute interval (passengers) used for demand
  // generation.  A higher value produces more passengers overall.  Reduced
  // from 40 to 30 to temper the number of passengers boarding within a
  // single interval while still reflecting Sarajevo’s busy corridor.
  baseDemandMax: 30,
  // The massStationFactor and hrasnicaFactor have been removed.  Demand scaling is now
  // controlled entirely via per‑station ratings in stationRatings.  See the
  // Station Ratings tab for details.
  // Ratings for individual stations on a 1–5 scale. These values are used to
  // weight passenger demand generation. Keys are station names exactly as
  // they appear in the stop lists. Values default to 3 (average) but are
  // overridden in the ratings panel and saved with exported setups.
  stationRatings: {}

  ,
  // Population weights (approximate numbers of potential passengers) used to
  // scale demand generation. These values are derived from demographic
  // estimates in the Sarajevo Tram Network Optimization Project and can be
  // modified in the Station Ratings tab. Values are expressed in arbitrary
  // units proportional to the number of passengers per day.
  stationPopulation: {
    'Famos': 1500,
    'Obdanište (Out)': 500,
    'Obdanište (In)': 500,
    'Hrasnica Dom (Out)': 3240,
    'Hrasnica Dom (In)': 3240,
    'Hrasnica Ulaz (Out)': 3000,
    'Hrasnica Ulaz (In)': 3000,
    'Cvjećara (Out)': 600,
    'Cvjećara (In)': 600,
    'Sokolovići (Out)': 7150,
    'Sokolovići (In)': 7150,
    'Koledž (Out)': 2870,
    'Koledž (In)': 2870,
    'Stadion (Out)': 3070,
    'Stadion (In)': 3070,
    'Škola (Out)': 2000,
    'Škola (In)': 2000,
    'Ilidža (Eastbound)': 3000,
    'Ilidža (Westbound)': 3000,
    'Kasindolska (Eastbound)': 1000,
    'Kasindolska (Westbound)': 1000,
    'Energoinvest (Eastbound)': 1000,
    'Energoinvest (Westbound)': 1000,
    'Stup (Eastbound)': 1000,
    'Stup (Westbound)': 1000,
    'Avaz (Eastbound)': 1000,
    'Avaz (Westbound)': 1000,
    'Nedžarići (Eastbound)': 1000,
    'Nedžarići (Westbound)': 1000,
    'Alipašino Polje (Eastbound)': 1000,
    'Alipašino Polje (Westbound)': 1000,
    'RTV Dom (Eastbound)': 1000,
    'RTV Dom (Westbound)': 1000,
    'Alipašin most (Eastbound)': 1000,
    'Alipašin most (Westbound)': 1000,
    'Otoka (Eastbound)': 2500,
    'Otoka (Westbound)': 2500,
    'Čengić Vila (Eastbound)': 1500,
    'Čengić Vila (Westbound)': 1500,
    'Dolac Malta (Eastbound)': 1500,
    'Dolac Malta (Westbound)': 1500,
    'Socijalno (Eastbound)': 1500,
    'Socijalno (Westbound)': 1500,
    'Pofalići (Eastbound)': 1500,
    'Pofalići (Westbound)': 1500,
    'Univerzitet (Eastbound)': 1500,
    'Univerzitet (Westbound)': 1500,
    'Muzeji (Eastbound)': 2000,
    'Muzeji (Westbound)': 2000,
    'Marijin Dvor (Eastbound)': 3000,
    'Marijin Dvor (Westbound)': 3000,
    'Skenderija': 3000,
    'Pošta': 2000,
    'Drvenija': 2000,
    'Latinska ćuprija': 1500,
    'Vijećnica': 1500,
    'Baščaršija': 5000,
    'Katedrala': 2000,
    'Banka': 1500,
    'Park': 1500,
    'Tehnička škola (Out)': 1500,
    'Tehnička škola (In)': 1500,
    'Željeznička stanica': 2000
  }
};

// High‑traffic stations where passenger demand is markedly higher. Each station is
// defined exactly as it appears in the stop lists. These stops are weighted
// heavier when generating passenger demand.
const massStations = [
  'Ilidža (Eastbound)', 'Ilidža (Westbound)',
  'Koledž (Out)', 'Koledž (In)',
  'Otoka (Eastbound)', 'Otoka (Westbound)',
  'Marijin Dvor (Eastbound)', 'Marijin Dvor (Westbound)',
  'Drvenija'
];
// Placeholder for future high‑traffic stops (e.g. Hrasnica gondola).
const futureMassStations = ['Gondola Hrasnica'];

// Colour palette used to assign distinct colours to each line. If more
// lines are added than colours, the palette will cycle.
const lineColours = ['#e6194b', '#3cb44b', '#ffe119', '#4363d8', '#f58231', '#911eb4', '#46f0f0', '#f032e6', '#bcf60c', '#fabebe'];

let results = null;
// Queue data structure for each platform to enforce physical ordering.  Many
// stops in Sarajevo have separate inbound/outbound names (e.g. "Ilidža (Eastbound)"
// and "Ilidža (Westbound)") which share the same physical platform.  To prevent
// trams on different lines or directions from overtaking or departing
// concurrently at the same platform, we group such stops by their base name
// (the part before parentheses).  Each platform maintains a FIFO queue of
// trams currently occupying or waiting there.  When a tram arrives it is
// added to the queue; when it departs it removes itself.  Only the tram at
// the front of the queue may depart.  This prevents overtaking and models the
// single‑track constraint.
const stopQueues = {};

// Record the time of the last departure from each platform.  This is used to
// enforce a minimum gap between consecutive departures at the same platform,
// preventing vehicles from leaving back‑to‑back under high demand.  The
// gap helps spread out trams along the route and reduces the chance of
// unrealistic "bunching" or physical collisions.  The gap is defined by
// MIN_PLATFORM_GAP (seconds).
const platformLastDeparture = {};
// Remove the minimum departure gap so trams can depart back‑to‑back if needed.
const MIN_PLATFORM_GAP = 0; // seconds

// Determine the physical platform for a stop by stripping directional suffixes.
// Remove anything in parentheses, including the preceding space.  For example
// "Koledž (In)" and "Koledž (Out)" both map to "Koledž".
/**
 * Determine a queue identifier for a given stop.
 *
 * Sarajevo's tram network features a mix of single‑track sections (e.g.
 * terminals and depots) and dual‑track sections through the corridor.
 * Each "Eastbound", "Westbound", "In" or "Out" suffix represents a
 * physically separate track with its own platform. When queue names are
 * collapsed to the base station name, trams travelling in opposite
 * directions end up sharing the same queue and block each other
 * unnecessarily. To allow simultaneous use of the dual tracks, we use
 * the full stop name – including its directional suffix – as the queue
 * identifier. This way, eastbound and westbound trams (or inbound and
 * outbound variants) maintain separate queues and do not interfere.
 */
function getPlatformName(stopName) {
  // If stopName is falsy, return an empty string to avoid undefined keys.
  return stopName || '';
}

function enterQueue(tram, stopName) {
  if (!stopName) return;
  const platform = getPlatformName(stopName);
  if (!stopQueues[platform]) stopQueues[platform] = [];
  // Avoid duplicate entries
  if (!stopQueues[platform].includes(tram)) {
    stopQueues[platform].push(tram);
    // Record the simulation time when the tram entered this queue. This
    // timestamp is used by the deadlock breaker in updateTrams() to
    // detect when a vehicle has been waiting too long at the head of
    // the queue and to force a departure.
    tram.queueEnterSimTime = simTime;
  }
}

function leaveQueue(tram, stopName) {
  if (!stopName) return;
  const platform = getPlatformName(stopName);
  const q = stopQueues[platform];
  if (!q) return;
  const idx = q.indexOf(tram);
  if (idx >= 0) q.splice(idx, 1);
}
// Controls whether a given line is visible in the simulation.  Keys are line
// identifiers ("1", "2", etc.).  All lines default to visible.  When a
// checkbox in the filter panel is toggled, the corresponding entry is
// updated and the scene is redrawn.
let visibleLines = {};

// Instance handle for the demand distribution chart.  Stored globally so it can
// be destroyed and recreated whenever the underlying data changes.
window.demandChartInstance = null;

const mapImage = new Image();
mapImage.src = 'R.png';
let mapLoaded = false;
mapImage.onload = () => {
  mapLoaded = true;
};

// COORDINATE MAPPING
// "Broken" Line Geometry
// 1. Ilidža -> Koledž: Pushed RIGHT to create diagonal.
// 2. Koledž: The "Elbow" point.
// 3. Koledž -> Sokolovići: Drops down.
const stationRelativeCoords = {
  'Famos':               { x: 0.360, y: 0.965 }, 

  // UPBOUND (Inbound to Ilidža) - Right/Top Track
  'Obdanište (In)':      { x: 0.300, y: 0.962 }, 
  'Hrasnica Dom (In)':   { x: 0.240, y: 0.962 }, 
  'Hrasnica Ulaz (In)':  { x: 0.200, y: 0.962 }, 
  
  'Cvjećara (In)':       { x: 0.170, y: 0.850 }, 
  'Sokolovići (In)':     { x: 0.135, y: 0.740 }, 
  
  // THE BREAK: Moved Koledž & Stadion significantly RIGHT
  'Koledž (In)':         { x: 0.145, y: 0.630 }, // Sharp corner
  'Stadion (In)':        { x: 0.115, y: 0.540 }, 
  'Škola (In)':          { x: 0.090, y: 0.490 }, 

  // DOWNBOUND (Outbound to Famos) - Left/Bottom Track
  'Škola (Out)':         { x: 0.085, y: 0.495 },
  'Stadion (Out)':       { x: 0.110, y: 0.545 },
  'Koledž (Out)':        { x: 0.140, y: 0.635 }, // Sharp corner
  
  'Sokolovići (Out)':    { x: 0.130, y: 0.745 }, 
  'Cvjećara (Out)':      { x: 0.165, y: 0.855 }, 
  'Hrasnica Ulaz (Out)': { x: 0.200, y: 0.968 }, 
  'Hrasnica Dom (Out)':  { x: 0.240, y: 0.968 },
  'Obdanište (Out)':     { x: 0.300, y: 0.968 },

  // --- Ilidža Knot ---
  'Ilidža (Eastbound)':  { x: 0.065, y: 0.440 }, 
  'Ilidža (Westbound)':  { x: 0.065, y: 0.430 }, 

  // --- The Spine ---
  'Kasindolska (Eastbound)': { x: 0.085, y: 0.390 },
  'Kasindolska (Westbound)': { x: 0.085, y: 0.380 },
  'Energoinvest (Eastbound)':{ x: 0.105, y: 0.345 },
  'Energoinvest (Westbound)':{ x: 0.105, y: 0.335 },
  'Stup (Eastbound)':        { x: 0.125, y: 0.300 },
  'Stup (Westbound)':        { x: 0.125, y: 0.290 },

  // Horizontal Section
  'Avaz (Eastbound)':            { x: 0.155, y: 0.260 },
  'Avaz (Westbound)':            { x: 0.155, y: 0.250 },
  'Nedžarići (Eastbound)':       { x: 0.180, y: 0.260 },
  'Nedžarići (Westbound)':       { x: 0.180, y: 0.250 },
  'Alipašino Polje (Eastbound)': { x: 0.220, y: 0.260 },
  'Alipašino Polje (Westbound)': { x: 0.220, y: 0.250 },
  'RTV Dom (Eastbound)':         { x: 0.255, y: 0.260 },
  'RTV Dom (Westbound)':         { x: 0.255, y: 0.250 },
  'Alipašin most (Eastbound)':   { x: 0.290, y: 0.260 },
  'Alipašin most (Westbound)':   { x: 0.290, y: 0.250 },
  'Otoka (Eastbound)':           { x: 0.330, y: 0.260 },
  'Otoka (Westbound)':           { x: 0.330, y: 0.250 },
  'Čengić Vila (Eastbound)':     { x: 0.370, y: 0.260 },
  'Čengić Vila (Westbound)':     { x: 0.370, y: 0.250 },
  'Dolac Malta (Eastbound)':     { x: 0.420, y: 0.235 },
  'Dolac Malta (Westbound)':     { x: 0.420, y: 0.225 },
  'Socijalno (Eastbound)':       { x: 0.460, y: 0.210 },
  'Socijalno (Westbound)':       { x: 0.460, y: 0.200 },
  'Pofalići (Eastbound)':        { x: 0.490, y: 0.190 },
  'Pofalići (Westbound)':        { x: 0.490, y: 0.180 },
  'Univerzitet (Eastbound)':     { x: 0.520, y: 0.170 },
  'Univerzitet (Westbound)':     { x: 0.520, y: 0.160 },
  'Muzeji (Eastbound)':          { x: 0.570, y: 0.170 },
  'Muzeji (Westbound)':          { x: 0.570, y: 0.160 },
  'Marijin Dvor (Eastbound)':    { x: 0.610, y: 0.170 },
  'Marijin Dvor (Westbound)':    { x: 0.610, y: 0.160 },

  // --- City Center Loop ---
  'Skenderija':          { x: 0.650, y: 0.170 },
  'Pošta':               { x: 0.700, y: 0.170 },
  'Drvenija':            { x: 0.750, y: 0.170 },
  'Latinska ćuprija':    { x: 0.800, y: 0.170 },
  'Vijećnica':           { x: 0.880, y: 0.170 }, 
  'Baščaršija':          { x: 0.940, y: 0.140 }, 
  
  'Katedrala':           { x: 0.830, y: 0.110 },
  'Banka':               { x: 0.760, y: 0.110 },
  'Park':                { x: 0.680, y: 0.120 },

  // --- Railway Spur ---
  'Tehnička škola (Out)': { x: 0.590, y: 0.150 },
  'Tehnička škola (In)':  { x: 0.580, y: 0.150 },
  'Željeznička stanica':  { x: 0.590, y: 0.100 }
};

// Legacy constants retained for backward compatibility but no longer used directly.
// The simulation uses dynamic values from simulationSettings instead. These values serve as defaults when loading
// old setups without metrics settings.
let ENERGY_PER_KM = 2.0;
let CAR_EMISSION_PER_KM = 0.12;
let ELECTRIC_EMISSION = 0.02;
// Rest stops define locations where trams may lay over when there is slack in the schedule.
// According to the operational rules, only the main depots at Remiza (Željeznička stanica) and
// Hrasnica (Famos) allow resting.  Trams should not rest at intermediate stops like
// Nedžarići or Čengić Vila.  When there are no waiting passengers at these depots,
// the dwell time is extended by REST_DURATION to simulate layover.
const REST_STOPS = ['Željeznička stanica', 'Famos'];
const REST_DURATION = 600; 

/*
 * Scenario presets.  Each entry defines the number of trams on each line,
 * optional peak trams and the base demand value.  Selecting a scenario
 * replaces the corresponding values in the current simulation.  The
 * "custom" scenario preserves existing settings.
 */
const presetScenarios = {
  base: {
    name: 'Base',
    baseDemandMax: 30,
    lines: {
      '1': { numTrams: 1, peakTrams: 0 },
      '2': { numTrams: 1, peakTrams: 0 },
      '3': { numTrams: 4, peakTrams: 1 },
      '4': { numTrams: 1, peakTrams: 0 },
      '6': { numTrams: 1, peakTrams: 0 },
      '8': { numTrams: 3, peakTrams: 1 }
    }
  },
  rush: {
    name: 'Rush Hour',
    baseDemandMax: 40,
    lines: {
      '1': { numTrams: 2, peakTrams: 1 },
      '2': { numTrams: 2, peakTrams: 1 },
      '3': { numTrams: 6, peakTrams: 2 },
      '4': { numTrams: 2, peakTrams: 1 },
      '6': { numTrams: 2, peakTrams: 1 },
      '8': { numTrams: 5, peakTrams: 2 }
    }
  },
  low: {
    name: 'Low Service',
    baseDemandMax: 20,
    lines: {
      '1': { numTrams: 1, peakTrams: 0 },
      '2': { numTrams: 1, peakTrams: 0 },
      '3': { numTrams: 2, peakTrams: 0 },
      '4': { numTrams: 1, peakTrams: 0 },
      '6': { numTrams: 1, peakTrams: 0 },
      '8': { numTrams: 2, peakTrams: 0 }
    }
  }
};

// User‑defined scenarios loaded from imported setup files.  Keys are unique identifiers
// (typically the filename).  Each scenario definition mirrors the structure of presetScenarios,
// containing a name, baseDemandMax and line definitions.  After importing a setup file, a
// corresponding scenario is added here and the scenario dropdown is refreshed.
const userScenarios = {};


/**
 * Load a preset scenario into the current simulation.  A scenario defines
 * how many trams operate on each line, how many additional vehicles are
 * dispatched during the peak periods and the maximum base demand used when
 * generating passenger arrivals.  When a scenario is loaded the line table
 * and demand patterns are rebuilt to reflect the new parameters.  Existing
 * station ratings and population weights are preserved so that user‑defined
 * preferences remain intact.  If a scenario does not specify a value for a
 * particular line, the current value is retained.
 *
 * @param {string} key The key of the preset to load (e.g. "base", "rush", "low").
 */
function loadPresetScenario(key) {
  // Look up the scenario definition.  Prefer built‑in presets, but also check user
  // scenarios imported from files.  If a key is unknown, do nothing.
  const preset = presetScenarios[key] || userScenarios[key];
  if (!preset) return;
  // Apply the base demand value if provided.  Clamp to at least 1 to avoid zero demand.
  if (preset.baseDemandMax !== undefined) {
    const v = parseInt(preset.baseDemandMax, 10);
    simulationSettings.baseDemandMax = (!isNaN(v) && v > 0) ? v : simulationSettings.baseDemandMax;
    // Reflect the new base demand in the metrics input if present
    const baseInput = document.getElementById('baseDemandMax');
    if (baseInput) baseInput.value = simulationSettings.baseDemandMax;
  }
  // Update per‑line tram counts.  Only update lines listed in the preset.
  simulationData.lines.forEach(line => {
    const linePreset = preset.lines[line.id];
    if (linePreset) {
      if (linePreset.numTrams !== undefined) {
        line.numTrams = linePreset.numTrams;
      }
      if (linePreset.peakTrams !== undefined) {
        line.peakTrams = linePreset.peakTrams;
      }
    }
  });
  // Rebuild the line table to show updated tram counts and headways
  buildLineTable();
  // Regenerate passenger demand using the new base value and existing ratings
  initialiseDemand();
  populateStationSelect();
}

/**
 * Refresh the preset scenario dropdown to include any user‑defined scenarios.  The
 * dropdown always includes the built‑in presets (base, rush, low) and a custom
 * option, followed by any imported scenarios.  User scenarios use the file name
 * as the key and are added when a setup is imported.  The current selection
 * is preserved if possible.
 */
function updateScenarioDropdown() {
  const select = document.getElementById('scenarioSelect');
  if (!select) return;
  const current = select.value;
  // Build a list of option definitions
  const opts = [];
  // Custom option always first
  opts.push({ value: 'custom', text: 'Custom (current settings)' });
  // Presets: use the name property if available; fallback to capitalised key
  Object.keys(presetScenarios).forEach(key => {
    const pres = presetScenarios[key];
    let text = pres.name || key;
    // Provide a short description for built‑in scenarios
    if (key === 'base') text = 'Base – moderate demand with default trams';
    else if (key === 'rush') text = 'Rush Hour – more trams and higher demand';
    else if (key === 'low') text = 'Low Service – fewer trams and lighter demand';
    opts.push({ value: key, text });
  });
  // User scenarios
  Object.keys(userScenarios).forEach(key => {
    const scenario = userScenarios[key];
    const name = scenario.name || key;
    opts.push({ value: key, text: name });
  });
  // Clear existing options
  select.innerHTML = '';
  // Populate options, preserving selection if possible
  opts.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.text;
    if (opt.value === current) {
      option.selected = true;
    }
    select.appendChild(option);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initialiseDemand();
  buildLineTable();
  populateStationSelect();
  attachEventHandlers();
  buildFilterControls();
  const canvas = document.getElementById('simCanvas');
  canvas.addEventListener('mousemove', handleMouseMove);
  showPanel('setup');
  // Populate scenario dropdown with any user‑defined scenarios that were loaded from previous imports
  updateScenarioDropdown();
});

function handleMouseMove(e) {
  const canvas = document.getElementById('simCanvas');
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mouseX = (e.clientX - rect.left) * scaleX;
  const mouseY = (e.clientY - rect.top) * scaleY;
  
  const width = canvas.width;
  const height = canvas.height;
  let scale = 1, offsetX = 0, offsetY = 0;
  
  if (mapLoaded) {
    scale = Math.min(width / mapImage.width, height / mapImage.height);
    offsetX = (width - mapImage.width * scale) / 2;
    offsetY = (height - mapImage.height * scale) / 2;
  }
  
  let found = null;
  for (const [name, rel] of Object.entries(stationRelativeCoords)) {
     const sx = offsetX + rel.x * mapImage.width * scale;
     const sy = offsetY + rel.y * mapImage.height * scale;
     const dist = Math.sqrt((mouseX - sx)**2 + (mouseY - sy)**2);
     if (dist < 10) {
       found = name;
       break;
     }
  }
  
  hoveredStation = found;
  if (!running) {
    drawScene();
  }
}

function initialiseDemand() {
  // Reset demand structure
  simulationData.demand = {};
  const numIntervals = 96; // 24 hours * 4 intervals per hour
  // Determine time‑of‑day weightings for weekday/weekend. Higher weights during school
  // and work peaks, lower otherwise.
  const intervalWeights = [];
  for (let i = 0; i < numIntervals; i++) {
    const hour = Math.floor((i * 15) / 60);
    let w;
    if (simulationSettings.dayType === 'weekend') {
      if ((hour >= 9 && hour < 11) || (hour >= 17 && hour < 19)) {
        w = 2.5;
      } else if (hour >= 12 && hour < 15) {
        w = 2;
      } else {
        w = 0.8;
      }
    } else {
      // Weekday
      if ((hour >= 6 && hour < 9) || (hour >= 15 && hour < 17)) {
        w = 3;
      } else if ((hour >= 12 && hour < 14) || (hour >= 17 && hour < 19)) {
        w = 2;
      } else {
        w = 1;
      }
    }
    intervalWeights.push(w);
  }
  // Generate demand for each line and stop
  simulationData.lines.forEach(line => {
    simulationData.demand[line.id] = {};
    line.stops.forEach(stop => {
      const arr = [];
      for (let i = 0; i < numIntervals; i++) {
        // Base random component (0–baseDemandMax passengers) scaled by time‑of‑day weight
        let base = Math.floor(Math.random() * (simulationSettings.baseDemandMax + 1));
        let weight = intervalWeights[i];
        // Apply user‑defined rating (1–5) scaled around 3 (baseline).
        const rating = simulationSettings.stationRatings[stop] !== undefined ? simulationSettings.stationRatings[stop] : 3;
        weight *= (rating / 3);
        // Apply population weight: use stationPopulation if defined; default baseline 1000.
        const pop = (simulationSettings.stationPopulation && simulationSettings.stationPopulation[stop] !== undefined) ? simulationSettings.stationPopulation[stop] : 1000;
        weight *= (pop / 1000);
        arr.push(Math.round(base * weight));
      }
      simulationData.demand[line.id][stop] = arr;
    });
  });

  // Update the demand distribution chart to reflect the new passenger counts.  If the chart
  // function is available, call it after demand generation.
  if (typeof renderDemandChart === 'function') {
    renderDemandChart();
  }
}

function buildLineTable() {
  const tbody = document.querySelector('#lineTable tbody');
  tbody.innerHTML = '';
  simulationData.lines.forEach((line, index) => {
    const tr = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.textContent = line.name;
    // Number of trams operating all day
    const tdTrams = document.createElement('td');
    const inputTrams = document.createElement('input');
    inputTrams.type = 'number';
    inputTrams.min = '0';
    inputTrams.value = line.numTrams;
    inputTrams.addEventListener('change', () => {
      line.numTrams = parseInt(inputTrams.value, 10) || 0;
    });
    tdTrams.appendChild(inputTrams);
    // Peak trams input (additional trams during rush hours)
    const tdPeakTrams = document.createElement('td');
    const inputPeakTrams = document.createElement('input');
    inputPeakTrams.type = 'number';
    inputPeakTrams.min = '0';
    // Ensure peakTrams exists on the line
    if (line.peakTrams === undefined) line.peakTrams = 0;
    inputPeakTrams.value = line.peakTrams;
    inputPeakTrams.addEventListener('change', () => {
      line.peakTrams = parseInt(inputPeakTrams.value, 10) || 0;
    });
    tdPeakTrams.appendChild(inputPeakTrams);
    // Off‑peak headway input
    const tdOff = document.createElement('td');
    const inputOff = document.createElement('input');
    inputOff.type = 'number';
    inputOff.min = '1';
    inputOff.value = (line.offPeakHeadway !== undefined ? line.offPeakHeadway : line.headway);
    inputOff.addEventListener('change', () => {
      let v = parseFloat(inputOff.value);
      if (isNaN(v) || v < 1) v = 1;
      line.offPeakHeadway = v;
      inputOff.value = v;
    });
    tdOff.appendChild(inputOff);
    // Peak headway input
    const tdPeak = document.createElement('td');
    const inputPeak = document.createElement('input');
    inputPeak.type = 'number';
    inputPeak.min = '1';
    inputPeak.value = (line.peakHeadway !== undefined ? line.peakHeadway : line.headway);
    inputPeak.addEventListener('change', () => {
      let v = parseFloat(inputPeak.value);
      if (isNaN(v) || v < 1) v = 1;
      line.peakHeadway = v;
      inputPeak.value = v;
    });
    tdPeak.appendChild(inputPeak);
    tr.appendChild(tdName);
    tr.appendChild(tdTrams);
    tr.appendChild(tdPeakTrams);
    tr.appendChild(tdOff);
    tr.appendChild(tdPeak);
    tbody.appendChild(tr);
  });
  // No need to rebuild hourly schedule inputs. Hourly schedule is no longer used.
}

/**
 * Build the hourly schedule input grid. Each line is represented by a row and each
 * hour (0–23) by a column. Values represent the number of departures per hour
 * across both directions. Default values are derived from the line’s peak and
 * off‑peak headways. Modifying a cell updates the underlying hourlyTrams array
 * for the corresponding line.
 */
function buildScheduleInputs() {
  const container = document.getElementById('scheduleInputsContainer');
  if (!container) return;
  container.innerHTML = '';
  // Create a table to hold the hourly schedule grid
  const table = document.createElement('table');
  table.classList.add('schedule-grid-table');
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  // Top‑left empty corner
  const emptyTh = document.createElement('th');
  emptyTh.textContent = '';
  headRow.appendChild(emptyTh);
  // Create hour headers 00–23
  for (let h = 0; h < 24; h++) {
    const th = document.createElement('th');
    th.textContent = h.toString().padStart(2, '0');
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  simulationData.lines.forEach(line => {
    // Initialise hourlyTrams if not already defined or if length changed
    if (!Array.isArray(line.hourlyTrams) || line.hourlyTrams.length !== 24) {
      line.hourlyTrams = [];
      for (let h = 0; h < 24; h++) {
        const isPeak = (h >= 6 && h < 9) || (h >= 15 && h < 18);
        const headway = isPeak ? (line.peakHeadway !== undefined ? line.peakHeadway : line.headway) : (line.offPeakHeadway !== undefined ? line.offPeakHeadway : line.headway);
        // Convert headway (minutes) to number of departures per hour. Use Math.max to avoid division by zero.
        const departures = headway > 0 ? Math.floor(60 / headway) : 0;
        line.hourlyTrams[h] = departures;
      }
    }
    const tr = document.createElement('tr');
    const nameTd = document.createElement('td');
    nameTd.textContent = line.id;
    tr.appendChild(nameTd);
    for (let h = 0; h < 24; h++) {
      const td = document.createElement('td');
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '0';
      input.step = '1';
      input.value = line.hourlyTrams[h];
      input.addEventListener('change', () => {
        let v = parseInt(input.value, 10);
        if (isNaN(v) || v < 0) v = 0;
        line.hourlyTrams[h] = v;
        input.value = v;
      });
      td.appendChild(input);
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  container.appendChild(table);
}

function populateStationSelect() {
  const select = document.getElementById('stationSelect');
  select.innerHTML = '';
  const stops = simulationData.lines.find(l => l.id === '8').stops;
  stops.forEach(stop => {
    const opt = document.createElement('option');
    opt.value = stop;
    opt.textContent = stop;
    select.appendChild(opt);
  });
  select.addEventListener('change', () => {
    buildDemandTable(select.value);
  });
  buildDemandTable(select.value);
}

function buildDemandTable(stopName) {
  const container = document.getElementById('demandTableContainer');
  container.innerHTML = '';
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  const thHour = document.createElement('th');
  thHour.textContent = 'Hour';
  headRow.appendChild(thHour);
  ['00–15', '15–30', '30–45', '45–60'].forEach(label => {
    const th = document.createElement('th');
    th.textContent = label;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  const demandArr = simulationData.demand['8'][stopName];
  for (let h = 0; h < 24; h++) {
    const tr = document.createElement('tr');
    const tdHour = document.createElement('td');
    tdHour.textContent = h.toString().padStart(2, '0') + ':00';
    tr.appendChild(tdHour);
    for (let q = 0; q < 4; q++) {
      const td = document.createElement('td');
      const idx = h * 4 + q;
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '0';
      input.value = demandArr[idx];
      input.addEventListener('change', () => {
        demandArr[idx] = parseInt(input.value, 10) || 0;
      });
      td.appendChild(input);
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  container.appendChild(table);
}

function attachEventHandlers() {
  document.getElementById('tabSetup').addEventListener('click', () => {
    showPanel('setup');
  });
  document.getElementById('tabSimulation').addEventListener('click', () => {
    showPanel('simulation');
  });
  const tabPatterns = document.getElementById('tabPatterns');
  if (tabPatterns) {
    tabPatterns.addEventListener('click', () => {
      showPanel('patterns');
    });
  }
  // Metrics tab
  const tabMetrics = document.getElementById('tabMetrics');
  if (tabMetrics) {
    tabMetrics.addEventListener('click', () => {
      showPanel('metrics');
    });
  }
  // Ratings tab
  const tabRatings = document.getElementById('tabRatings');
  if (tabRatings) {
    tabRatings.addEventListener('click', () => {
      showPanel('ratings');
      buildRatingsTable();
    });
  }
  document.getElementById('exportButton').addEventListener('click', exportSetup);
  document.getElementById('importInput').addEventListener('change', importSetup);
  document.getElementById('startSim').addEventListener('click', startSimulation);
  document.getElementById('pauseSim').addEventListener('click', pauseSimulation);
  document.getElementById('simSpeed').addEventListener('change', e => {
    simSpeed = parseFloat(e.target.value);
  });
  const startHourInput = document.getElementById('startHour');
  const endHourInput = document.getElementById('endHour');
  const dayTypeSelect = document.getElementById('dayType');
  startHourInput.addEventListener('change', () => {
    let val = parseInt(startHourInput.value, 10);
    if (isNaN(val) || val < 0) val = 0;
    if (val > 23) val = 23;
    simulationSettings.startHour = val;
    // Schedule grid removed: nothing to rebuild when service hours change.
  });
  endHourInput.addEventListener('change', () => {
    let val = parseInt(endHourInput.value, 10);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 24) val = 24;
    simulationSettings.endHour = val;
    // Schedule grid removed: nothing to rebuild when service hours change.
  });
  dayTypeSelect.addEventListener('change', () => {
    simulationSettings.dayType = dayTypeSelect.value;
    initialiseDemand();
    populateStationSelect();
  });

  // Update the green light duration when the user changes it. Clamp to a reasonable range.
  const greenInput = document.getElementById('greenDuration');
  if (greenInput) {
    greenInput.addEventListener('change', () => {
      let val = parseInt(greenInput.value, 10);
      if (isNaN(val) || val < 5) val = 5;
      if (val > 300) val = 300;
      simulationSettings.greenLightDuration = val;
      greenInput.value = val;
    });
  }

  // Metrics inputs: update simulation settings on change
  const energyInput = document.getElementById('energyPerKm');
  const electricityInput = document.getElementById('electricityCO2');
  const carCO2Input = document.getElementById('carCO2');
  const baseDemandInput = document.getElementById('baseDemandMax');
  // Removed massStationFactor and hrasnicaFactor inputs. Demand weighting now depends solely on per‑station ratings.
  if (energyInput) {
    energyInput.addEventListener('change', () => {
      let v = parseFloat(energyInput.value);
      if (isNaN(v) || v <= 0) v = 0.1;
      simulationSettings.energyPerKm = v;
    });
  }
  if (electricityInput) {
    electricityInput.addEventListener('change', () => {
      let v = parseFloat(electricityInput.value);
      if (isNaN(v) || v < 0) v = 0;
      simulationSettings.electricityCO2PerKwh = v;
    });
  }
  if (carCO2Input) {
    carCO2Input.addEventListener('change', () => {
      let v = parseFloat(carCO2Input.value);
      if (isNaN(v) || v < 0) v = 0;
      simulationSettings.carCO2PerPassengerKm = v;
    });
  }
  if (baseDemandInput) {
    baseDemandInput.addEventListener('change', () => {
      let v = parseInt(baseDemandInput.value, 10);
      if (isNaN(v) || v < 1) v = 1;
      simulationSettings.baseDemandMax = v;
      initialiseDemand();
      populateStationSelect();
    });
  }
  // Load preset scenario when button is clicked
  const scenarioSelect = document.getElementById('scenarioSelect');
  const loadBtn = document.getElementById('loadScenario');
  if (loadBtn && scenarioSelect) {
    loadBtn.addEventListener('click', () => {
      const key = scenarioSelect.value;
      if (key && key !== 'custom') {
        loadPresetScenario(key);
      }
    });
  }
  // No event handlers for massStationFactor or hrasnicaFactor
  document.getElementById('toggleResults').addEventListener('click', () => {
    const container = document.getElementById('resultsTableContainer');
    if (container.classList.contains('hidden')) {
      buildResultsTable();
      container.classList.remove('hidden');
      document.getElementById('toggleResults').textContent = 'Hide Results';
    } else {
      container.classList.add('hidden');
      document.getElementById('toggleResults').textContent = 'Show Results';
    }
  });
  const toggleScheduleBtn = document.getElementById('toggleSchedule');
  if (toggleScheduleBtn) {
    toggleScheduleBtn.addEventListener('click', () => {
      const container = document.getElementById('scheduleTableContainer');
      if (container.classList.contains('hidden')) {
        buildScheduleTable();
        container.classList.remove('hidden');
        toggleScheduleBtn.textContent = 'Hide Schedule';
      } else {
        container.classList.add('hidden');
        toggleScheduleBtn.textContent = 'Show Schedule';
      }
    });
  }
}

function showPanel(name) {
  const panels = {
    setup: document.getElementById('setupPanel'),
    simulation: document.getElementById('simulationPanel'),
    patterns: document.getElementById('patternsPanel'),
    ratings: document.getElementById('ratingsPanel'),
    metrics: document.getElementById('metricsPanel')
  };
  const tabs = {
    setup: document.getElementById('tabSetup'),
    simulation: document.getElementById('tabSimulation'),
    patterns: document.getElementById('tabPatterns'),
    ratings: document.getElementById('tabRatings'),
    metrics: document.getElementById('tabMetrics')
  };
  Object.values(panels).forEach(panel => panel && panel.classList.add('hidden'));
  Object.values(tabs).forEach(tab => tab && tab.classList.remove('active'));
  const panel = panels[name];
  const tab = tabs[name];
  if (panel) panel.classList.remove('hidden');
  if (tab) tab.classList.add('active');
  if (name === 'simulation') {
    adjustCanvasSize();
  }
}

function exportSetup() {
  const exportObj = {
    lines: simulationData.lines,
    demand: simulationData.demand,
    settings: simulationSettings
  };
  const data = JSON.stringify(exportObj, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tram_setup.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function importSetup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.lines && parsed.demand) {
        simulationData.lines = parsed.lines;
        simulationData.demand = parsed.demand;
        if (parsed.settings) {
          simulationSettings.startHour = parsed.settings.startHour || simulationSettings.startHour;
          simulationSettings.endHour = parsed.settings.endHour || simulationSettings.endHour;
          simulationSettings.dayType = parsed.settings.dayType || simulationSettings.dayType;
          document.getElementById('startHour').value = simulationSettings.startHour;
          document.getElementById('endHour').value = simulationSettings.endHour;
          document.getElementById('dayType').value = simulationSettings.dayType;
        }
        buildLineTable();
        initialiseDemand();
        populateStationSelect();

        // Register this imported setup as a user‑defined scenario so it can be reloaded later.
        // Use the filename as the key to identify the scenario.  Capture current line counts and
        // peak counts.  If a name property exists on the parsed object use it, otherwise use
        // the filename.  The scenario stores baseDemandMax and per‑line tram counts.
        const importName = file.name || ('scenario_' + Date.now());
        const scenarioDefinition = {
          name: parsed.name || importName,
          baseDemandMax: parsed.settings && parsed.settings.baseDemandMax ? parsed.settings.baseDemandMax : simulationSettings.baseDemandMax,
          lines: {}
        };
        simulationData.lines.forEach(l => {
          scenarioDefinition.lines[l.id] = {
            numTrams: l.numTrams,
            peakTrams: l.peakTrams
          };
        });
        userScenarios[importName] = scenarioDefinition;
        updateScenarioDropdown();
      } else {
        alert('Invalid setup file.');
      }
    } catch (err) {
      alert('Failed to parse JSON: ' + err.message);
    }
  };
  reader.readAsText(file);
}

function startSimulation() {
  if (running) return;
  // Clear existing trams
  trams = [];
  // Clear stop queues from any previous run
  for (const k in stopQueues) {
    if (Object.prototype.hasOwnProperty.call(stopQueues, k)) {
      delete stopQueues[k];
    }
  }
  const startHour = simulationSettings.startHour;
  const endHour = simulationSettings.endHour;
  // For each line, build departure schedules for normal and peak trams.  Each tram is
  // assigned a list of absolute departure times (seconds since midnight).  Normal
  // vehicles repeat every numTrams × headway minutes; peak vehicles repeat every
  // (numTrams + peakTrams) × peakHeadway minutes and begin at 06:00 and 15:00.
  simulationData.lines.forEach((line, idx) => {
    // Assign a colour to the line
    line.colour = lineColours[idx % lineColours.length];
    const normalCount = parseInt(line.numTrams, 10) || 0;
    const peakCount = parseInt(line.peakTrams, 10) || 0;
    const offHeadway = (line.offPeakHeadway !== undefined ? line.offPeakHeadway : line.headway);
    const peakHeadway = (line.peakHeadway !== undefined ? line.peakHeadway : line.headway);
    // Determine an approximate one‑way run time (seconds) for this line based on segment travel and dwell.
    const numSegments = line.stops.length - 1;
    const segmentTimeSec = 120; // seconds per segment
    const dwellPerStopSec = 30; // base dwell per stop
    const oneWayTimeSec = numSegments * segmentTimeSec + line.stops.length * dwellPerStopSec;
    // Ensure cycle times are not shorter than the physical run time.  Each tram's next departure
    // interval should be at least as long as the one‑way time plus some buffer.  We approximate
    // the buffer by dwellPerStopSec.
    const minCycleNormal = oneWayTimeSec + dwellPerStopSec;
    const minCyclePeak = oneWayTimeSec + dwellPerStopSec;
    // Create schedules for normal vehicles
    for (let i = 0; i < normalCount; i++) {
      const departures = [];
      let t = startHour * 3600 + offHeadway * 60 * i;
      // The cycle time between successive departures of this vehicle is the maximum of the
      // theoretical headway cycle (headway × num vehicles) and the physical run time.  This
      // prevents trams from being scheduled to depart again before they return to the terminus.
      const theoreticalCycle = offHeadway * 60 * (normalCount > 0 ? normalCount : 1);
      const cycle = Math.max(theoreticalCycle, minCycleNormal);
      while (t < endHour * 3600) {
        departures.push(t);
        t += cycle;
      }
      const reverse = (i % 2 === 1);
      const stopsForTram = reverse ? line.stops.slice().reverse() : line.stops;
      trams.push({
        lineId: line.id,
        colour: line.colour,
        stops: stopsForTram,
        departureTimes: departures,
        departureIndex: 0,
        currentStopIndex: 0,
        progress: 0,
        dwellRemaining: 0,
        onboard: [],
        finished: false,
        started: false,
        energyConsumed: 0,
        co2Saved: 0,
        passengersServed: 0
      });
    }
    // Create schedules for peak vehicles
    const peakStartTimes = [6 * 3600, 15 * 3600];
    const totalVehicles = normalCount + peakCount;
    const peakCycle = peakHeadway * 60 * (totalVehicles > 0 ? totalVehicles : 1);
    for (const baseStart of peakStartTimes) {
      for (let j = 0; j < peakCount; j++) {
        let t = baseStart + peakHeadway * 60 * j;
        if (t < startHour * 3600 || t >= endHour * 3600) continue;
        const departures = [];
        // The cycle time for peak vehicles includes all vehicles (normal + peak) but must also
        // respect the physical run time.  Compute theoretical and physical cycles and take the max.
        const theoreticalCyclePeak = peakHeadway * 60 * (totalVehicles > 0 ? totalVehicles : 1);
        const cyclePeak = Math.max(theoreticalCyclePeak, minCyclePeak);
        while (t < endHour * 3600) {
          departures.push(t);
          t += cyclePeak;
        }
        const reverse = ((j + normalCount) % 2 === 1);
        const stopsForTram = reverse ? line.stops.slice().reverse() : line.stops;
        trams.push({
          lineId: line.id,
          colour: line.colour,
          stops: stopsForTram,
          departureTimes: departures,
          departureIndex: 0,
          currentStopIndex: 0,
          progress: 0,
          dwellRemaining: 0,
          onboard: [],
          finished: false,
          started: false,
          energyConsumed: 0,
          co2Saved: 0,
          passengersServed: 0
        });
      }
    }
  });
  // Reset simulation time and stats
  simTime = simulationSettings.startHour * 3600;
  lastUpdate = performance.now();
  running = true;
  document.getElementById('startSim').disabled = true;
  document.getElementById('pauseSim').disabled = false;
  resetResults();
  adjustCanvasSize();
  const progress = document.getElementById('timeProgress');
  const timeDisplay = document.getElementById('timeDisplay');
  if (progress) {
    progress.min = simulationSettings.startHour * 3600;
    progress.max = simulationSettings.endHour * 3600;
    progress.value = simTime;
  }
  if (timeDisplay) {
    timeDisplay.textContent = formatTime(simTime);
  }
  buildLegend();
  buildFilterControls();
  requestAnimationFrame(simulationLoop);
}

function pauseSimulation() {
  if (!running) return;
  running = false;
  document.getElementById('startSim').disabled = false;
  document.getElementById('pauseSim').disabled = true;
}

function simulationLoop(timestamp) {
  if (!running) return;
  const dt = (timestamp - lastUpdate) / 1000 * simSpeed; 
  lastUpdate = timestamp;
  simTime += dt;
  if (simTime >= simulationSettings.endHour * 3600) {
    pauseSimulation();
    buildResultsTable();
    const container = document.getElementById('resultsTableContainer');
    container.classList.remove('hidden');
    document.getElementById('toggleResults').textContent = 'Hide Results';
    return;
  }
  const progress = document.getElementById('timeProgress');
  const timeDisplay = document.getElementById('timeDisplay');
  if (progress) progress.value = simTime;
  if (timeDisplay) timeDisplay.textContent = formatTime(simTime);
  updateTrams(dt);
  drawScene();
  updateStatsPanel();
  animationId = requestAnimationFrame(simulationLoop);
}

function updateTrams(dt) {
  trams.forEach(tram => {
    // Determine the current and next departure times for this tram
    const deps = tram.departureTimes;
    if (!deps || deps.length === 0) return;
    const currentDeparture = deps[tram.departureIndex % deps.length];
    // Skip if this tram's next departure has not yet occurred
    if (simTime < currentDeparture) {
      return;
    }
    // If the tram has finished its run, prepare for the next departure when time allows
    if (tram.finished) {
      const nextIndex = (tram.departureIndex + 1) % deps.length;
      const nextDeparture = deps[nextIndex];
      if (simTime >= nextDeparture) {
        tram.departureIndex = nextIndex;
        tram.currentStopIndex = 0;
        tram.progress = 0;
        tram.dwellRemaining = 0;
        tram.finished = false;
        tram.onboard = [];
        tram.started = false;
      }
      return;
    }
    // Board passengers at the first stop when departing.  Capture the number boarded
    // and use it to compute dwell time accurately.  Without this, the dwell
    // calculation may underestimate how long a busy tram should remain.
    if (!tram.started && tram.currentStopIndex === 0 && tram.progress === 0 && tram.dwellRemaining === 0 && simTime >= currentDeparture) {
      const boarded = boardPassengers(tram);
      tram.dwellRemaining = dwellTime(tram, 0, boarded);
      tram.started = true;
    }
    // Handle dwell time
    if (tram.dwellRemaining > 0) {
      tram.dwellRemaining -= dt;
      if (tram.dwellRemaining <= 0) {
        tram.dwellRemaining = 0;
      }
      return;
    }
    // Obey traffic lights: hold if in red phase at a station
    if (tram.progress === 0 && simulationSettings.greenLightDuration > 0) {
      const cycle = simulationSettings.greenLightDuration * 2;
      const timeInCycle = simTime % cycle;
      if (timeInCycle >= simulationSettings.greenLightDuration) {
        return;
      }
    }
    // Queue handling: ensure trams depart in arrival order.  When a tram is
    // ready to leave (progress=0 and no dwell), it must be at the front of
    // its platform's queue to depart.  To avoid deadlocks under heavy
    // demand, we remove the minimum‑gap requirement and add a fail‑safe:
    // if a tram has been waiting at the front of the queue for more than
    // 10 seconds of simulation time, it will depart regardless of other
    // constraints.  This allows continuous flow at busy stations.
    if (tram.progress === 0 && tram.dwellRemaining === 0) {
      const stopName = tram.stops[tram.currentStopIndex];
      const platform = getPlatformName(stopName);
      const q = stopQueues[platform];
      if (q && q.length > 0) {
        const idx = q.indexOf(tram);
        if (idx > 0) {
          // Tram is not at the front.  If it has been waiting too long,
          // force it to depart by removing it from the queue.  This
          // deadlock breaker lets trams leapfrog after 10 seconds.
          const waitTime = simTime - (tram.queueEnterSimTime || simTime);
          if (waitTime < 10) {
            return;
          }
          // Remove from its current position in the queue and proceed.
          q.splice(idx, 1);
        }
        // Now either it was at the front originally or has been promoted.
        // Remove it from the queue to allow departure.
        leaveQueue(tram, stopName);
      }
    }
    // Collision avoidance: enforce single‑vehicle occupancy at each stop.  Only one
    // tram (regardless of line) can occupy a stop at a time.  If another tram is
    // present at this stop and either still boarding/alighting, travelling
    // between stops (progress>0) or scheduled to depart earlier (based on its
    // current departure time), this tram must wait.  In the case where both
    // trams are ready and scheduled to depart at the same time, the one that
    // was created earlier (lower index in the trams array) takes priority.  This
    // prevents deadlocks across lines and ensures fair queuing behaviour.
    /*
     * Collision avoidance is now handled entirely by platform queues (see queue
     * handling above).  All trams that arrive at a shared physical platform
     * are added to a FIFO queue.  Only the tram at the front of the queue may
     * depart.  This removes the need for per‑line or cross‑line checks here.
     */
    // Move along the segment
    const segmentTime = 120; // seconds per segment
    const segmentLength = totalLineLength(tram.stops, tram.lineId) / (tram.stops.length - 1);
    if (tram.progress < 1) {
      const distanceThisStep = dt / segmentTime;
      tram.progress += distanceThisStep;
      // Energy and CO₂ calculations
      const ePerKm = simulationSettings.energyPerKm;
      const carPerKm = simulationSettings.carCO2PerPassengerKm;
      const electPerKwh = simulationSettings.electricityCO2PerKwh;
      const energy = ePerKm * (segmentLength * distanceThisStep);
      tram.energyConsumed += energy;
      if (results) results.totalEnergy += energy;
      const passengers = tram.onboard.length;
      const co2Car = passengers * carPerKm * (segmentLength * distanceThisStep);
      const co2Tram = ePerKm * electPerKwh * (segmentLength * distanceThisStep);
      const co2Segment = co2Car - co2Tram;
      tram.co2Saved += co2Segment;
      if (results) results.totalCO2 += co2Segment;
    }
    // Arrive at next stop when progress reaches 1
    if (tram.progress >= 1) {
      tram.progress -= 1;
      tram.currentStopIndex++;
      const arrivingStopIndex = tram.currentStopIndex;
      let leaving = 0;
      // Alight passengers whose destination is this stop
      tram.onboard = tram.onboard.filter(pass => {
        if (pass.destIndex === arrivingStopIndex) {
          leaving++;
          return false;
        }
        return true;
      });
      tram.passengersServed += leaving;
      if (tram.currentStopIndex < tram.stops.length) {
        // Enter the queue for the new stop.  This ensures trams depart in order of arrival.
        const newStopName = tram.stops[tram.currentStopIndex];
        enterQueue(tram, newStopName);
        const boarded = boardPassengers(tram);
        tram.dwellRemaining = dwellTime(tram, leaving, boarded);
        const stopName = tram.stops[tram.currentStopIndex];
        if (REST_STOPS.includes(stopName)) {
          const waitingAfterBoard = countWaitingPassengers(tram);
          if (waitingAfterBoard <= 0) {
            tram.dwellRemaining += REST_DURATION;
          }
        }
      } else {
        // End of line
        // Remove from queue at the terminal stop
        const lastStopName = tram.stops[tram.stops.length - 1];
        leaveQueue(tram, lastStopName);
        tram.finished = true;
        tram.started = false;
      }
    }
  });
}

function dwellTime(tram, leaving, boarded) {
  // Base dwell time in seconds.  In practice trams have a limited dwell even when
  // there are more passengers waiting than capacity.  We compute dwell based
  // directly on the number of passengers who actually boarded (boarded) and
  // those who alighted (leaving), rather than estimating from remaining
  // capacity.  This avoids extremely short dwell times at very busy stops.
  const base = 30;
  let dwell = base + boarded * 0.5 + leaving * 0.3;
  const maxDwell = 60;
  if (dwell > maxDwell) dwell = maxDwell;
  return dwell;
}

function countWaitingPassengers(tram) {
  const stopName = tram.stops[tram.currentStopIndex];
  const interval = Math.floor(simTime / (15 * 60));
  const demandArr = simulationData.demand[tram.lineId][stopName];
  if (!demandArr) return 0;
  const num = demandArr[interval % demandArr.length];
  return num;
}

function boardPassengers(tram) {
  const stopName = tram.stops[tram.currentStopIndex];
  const interval = Math.floor(simTime / (15 * 60));
  const demandArr = simulationData.demand[tram.lineId][stopName];
  if (!demandArr) return 0;
  const index = interval % demandArr.length;
  const waiting = demandArr[index];
  if (waiting <= 0) {
    if (results && results.stationStats[stopName]) {
      const timeStr = formatTime(simTime);
      results.stationStats[stopName].emptyTimes.push(timeStr);
    }
    return 0;
  }
  const capacity = tramCapacity(tram) - tram.onboard.length;
  const toBoard = Math.min(waiting, capacity);
  demandArr[index] -= toBoard;
  if (results && results.stationStats[stopName]) {
    results.stationStats[stopName].served += toBoard;
    const missed = waiting - toBoard;
    results.stationStats[stopName].missed += missed;
    results.totalServed += toBoard;
    results.totalMissed += missed;
    if (toBoard === 0 && waiting === 0) {
      const timeStr = formatTime(simTime);
      results.stationStats[stopName].emptyTimes.push(timeStr);
    }
  }
  for (let i = 0; i < toBoard; i++) {
    const destIndex = tram.currentStopIndex + 1 + Math.floor(Math.random() * (tram.stops.length - tram.currentStopIndex - 1));
    tram.onboard.push({ destIndex });
  }
  return toBoard;
}

function tramCapacity(tram) {
  return tram.lineId === '8' ? 180 : 150;
}

function totalLineLength(stops, lineId) {
  // Approximate the physical length of a line based on its ID and number of stops.
  // Line 8 (Hrasnica extension) is approximately 13 km end‑to‑end (single track length).
  if (lineId === '8') {
    return 13.0;
  }
  // Other lines (1–6) cover roughly the Ilidža–Baščaršija corridor (~11.25 km). Scale
  // linearly by the ratio of stops compared to a reference route of 23 stops.
  return (stops.length / 23) * 11.25;
}

function drawScene() {
  const canvas = document.getElementById('simCanvas');
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  let scale, offsetX, offsetY;
  // Draw the background map if available
  if (mapLoaded) {
    scale = Math.min(width / mapImage.width, height / mapImage.height);
    offsetX = (width - mapImage.width * scale) / 2;
    offsetY = (height - mapImage.height * scale) / 2;
    ctx.drawImage(mapImage, offsetX, offsetY, mapImage.width * scale, mapImage.height * scale);
  } else {
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, width, height);
    scale = 1;
    offsetX = 0;
    offsetY = 0;
  }
  // Helper to convert station names to canvas coordinates
  const getPos = stop => {
    const rel = stationRelativeCoords[stop];
    if (!rel) return { x: 0, y: 0 };
    return {
      x: offsetX + rel.x * mapImage.width * scale,
      y: offsetY + rel.y * mapImage.height * scale
    };
  };
  // Draw each line as a path
  simulationData.lines.forEach(line => {
    const stops = line.stops;
    const positions = stops.map(stop => getPos(stop));
    ctx.strokeStyle = 'rgba(66, 135, 245, 0.6)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    positions.forEach((pos, idx) => {
      if (idx === 0) ctx.moveTo(pos.x, pos.y);
      else ctx.lineTo(pos.x, pos.y);
    });
    ctx.stroke();
  });
  // Determine which stations appear in any line
  const visibleStops = new Set();
  simulationData.lines.forEach(line => {
    line.stops.forEach(stop => visibleStops.add(stop));
  });
  // Draw stations: highlight mass stations
  visibleStops.forEach(stop => {
    const pos = getPos(stop);
    const isMass = massStations.includes(stop);
    const isFuture = futureMassStations.includes(stop);
    const radius = isMass || isFuture ? 6 : 4;
    ctx.fillStyle = isMass ? '#ffcc00' : isFuture ? '#ff9999' : '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  // Tooltip for hovered station.  Show station name and its rating if available.
  if (hoveredStation && stationRelativeCoords[hoveredStation]) {
    const pos = getPos(hoveredStation);
    const rating = simulationSettings.stationRatings[hoveredStation] || 3;
    const text = `${hoveredStation} (Rating: ${rating})`;
    const padding = 4;
    ctx.font = '12px Arial';
    const textWidth = ctx.measureText(text).width;
    const rectX = pos.x + 8;
    const rectY = pos.y - 18;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(rectX, rectY, textWidth + padding * 2, 18);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText(text, rectX + padding, rectY + 14 - 4);
  }
  // Draw trams
  trams.forEach(tram => {
    // Skip drawing if this line is toggled off
    if (visibleLines[tram.lineId] === false) {
      return;
    }
    // Determine if this tram has departed.  A tram departs at its scheduled departure time in
    // departureTimes[departureIndex].  Skip drawing if it has not yet left or has finished its run.
    const deps = tram.departureTimes;
    const depTime = deps ? deps[tram.departureIndex % deps.length] : 0;
    if (simTime < depTime || tram.finished) return;
    // Precompute positions for this tram's route
    const positions = tram.stops.map(stop => getPos(stop));
    const segIdx = tram.currentStopIndex;
    if (segIdx < positions.length - 1) {
      const startP = positions[segIdx];
      const endP = positions[segIdx + 1];
      const x = startP.x + (endP.x - startP.x) * tram.progress;
      const y = startP.y + (endP.y - startP.y) * tram.progress;
      ctx.fillStyle = tram.colour || '#444444';
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#000';
      ctx.font = '9px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(tram.onboard.length + '/' + tramCapacity(tram), x, y - 8);
    }
  });
}

function updateStatsPanel() {
  const stats = document.getElementById('stats');
  if (!running) {
    stats.innerHTML = '<em>Simulation paused.</em>';
    return;
  }
  const totalEnergy = results ? results.totalEnergy : 0;
  const totalCO2 = results ? results.totalCO2 : 0;
  // Compute current onboard passengers and capacities for active trams
  let totalOnboard = 0;
  let totalCap = 0;
  trams.forEach(tram => {
    // Include only trams that have departed and have not finished.  Use departureTimes and index.
    const deps = tram.departureTimes;
    if (!deps || deps.length === 0) return;
    const depTime = deps[tram.departureIndex % deps.length];
    if (simTime >= depTime && !tram.finished) {
      totalOnboard += tram.onboard.length;
      totalCap += tramCapacity(tram);
    }
  });
  const avgOccupancy = totalCap > 0 ? (totalOnboard / totalCap) * 100 : 0;
  const totalServed = results ? results.totalServed : 0;
  const totalMissed = results ? results.totalMissed : 0;
  stats.innerHTML = `
    <div><strong>Simulated Time:</strong> ${formatTime(simTime)}</div>
    <div><strong>Total Passengers Served:</strong> ${totalServed.toFixed(0)}</div>
    <div><strong>Total Passengers Missed:</strong> ${totalMissed.toFixed(0)}</div>
    <div><strong>Average Occupancy:</strong> ${avgOccupancy.toFixed(1)}% of capacity</div>
    <div><strong>Energy Consumed:</strong> ${totalEnergy.toFixed(2)} kWh</div>
    <div><strong>CO₂ Saved (vs cars):</strong> ${totalCO2.toFixed(2)} kg</div>
  `;
}

function resetResults() {
  results = {
    stationStats: {},
    totalServed: 0,
    totalMissed: 0,
    totalEnergy: 0,
    totalCO2: 0
  };
  // Initialise stats for every stop across all lines
  simulationData.lines.forEach(line => {
    line.stops.forEach(stop => {
      if (!results.stationStats[stop]) {
        results.stationStats[stop] = { served: 0, missed: 0, emptyTimes: [] };
      }
    });
  });
}

function buildResultsTable() {
  const container = document.getElementById('resultsTableContainer');
  container.innerHTML = '';
  if (!results) {
    container.textContent = 'No results yet. Run a simulation first.';
    return;
  }
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  ['Station', 'Served', 'Missed', 'Empty Arrivals'].forEach(text => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  Object.keys(results.stationStats).forEach(stop => {
    const row = document.createElement('tr');
    const cellName = document.createElement('td');
    cellName.textContent = stop;
    const cellServed = document.createElement('td');
    cellServed.textContent = results.stationStats[stop].served.toFixed(0);
    const cellMissed = document.createElement('td');
    cellMissed.textContent = results.stationStats[stop].missed.toFixed(0);
    const cellEmpty = document.createElement('td');
    const times = results.stationStats[stop].emptyTimes || [];
    if (times.length === 0) {
      cellEmpty.textContent = '–';
    } else if (times.length <= 5) {
      cellEmpty.textContent = times.join(', ');
    } else {
      const preview = times.slice(0, 5).join(', ');
      cellEmpty.textContent = `${preview} … (${times.length}×)`;
    }
    row.appendChild(cellName);
    row.appendChild(cellServed);
    row.appendChild(cellMissed);
    row.appendChild(cellEmpty);
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  const totalsRow = document.createElement('tr');
  totalsRow.style.fontWeight = 'bold';
  const totalLabel = document.createElement('td');
  totalLabel.textContent = 'Total';
  const totalServedCell = document.createElement('td');
  totalServedCell.textContent = results.totalServed.toFixed(0);
  const totalMissedCell = document.createElement('td');
  totalMissedCell.textContent = results.totalMissed.toFixed(0);
  const totalEmptyCell = document.createElement('td');
  totalEmptyCell.textContent = '';
  totalsRow.appendChild(totalLabel);
  totalsRow.appendChild(totalServedCell);
  totalsRow.appendChild(totalMissedCell);
  totalsRow.appendChild(totalEmptyCell);
  tbody.appendChild(totalsRow);
  container.appendChild(table);
}

function buildScheduleTable() {
  const container = document.getElementById('scheduleTableContainer');
  container.innerHTML = '';
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  ['Line', 'Tram #', 'Direction', 'Departure', 'Arrival (last stop)', 'Back at start'].forEach(text => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  const startT = simulationSettings.startHour * 3600;
  const endT = simulationSettings.endHour * 3600;
  simulationData.lines.forEach(line => {
    if (!line || (line.numTrams || 0) + (line.peakTrams || 0) <= 0) return;
    // Approximate round trip time: segments * 120s + dwell (30s per stop) * 2 (for return)
    const numSegments = line.stops.length - 1;
    const dwellPerStop = 30;
    const oneWayTime = numSegments * 120 + line.stops.length * dwellPerStop;
    const roundTripTime = oneWayTime * 2;
    const startT = simulationSettings.startHour * 3600;
    const endT = simulationSettings.endHour * 3600;
    const depRecords = [];
    // Build departures for normal trams evenly spaced throughout the day
    const normalCount = parseInt(line.numTrams, 10) || 0;
    if (normalCount > 0) {
      const serviceSeconds = endT - startT;
      const interval = serviceSeconds / normalCount;
      for (let i = 0; i < normalCount; i++) {
        const startTime = startT + interval * i;
        const reverse = (i % 2 === 1);
        depRecords.push({ startTime, reverse, name: line.name, tramIndex: i + 1 });
      }
    }
    // Peak trams starting at 6:00 and 15:00
    const peakCount = parseInt(line.peakTrams, 10) || 0;
    const peakStartTimes = [6 * 3600, 15 * 3600];
    const peakHeadway = (line.peakHeadway !== undefined ? line.peakHeadway : line.headway);
    const peakInterval = (peakHeadway || 10) * 60;
    let peakIndex = 0;
    peakStartTimes.forEach(base => {
      for (let j = 0; j < peakCount; j++) {
        const st = base + peakInterval * j;
        if (st >= startT && st < endT) {
          const reverse = ((j + normalCount) % 2 === 1);
          depRecords.push({ startTime: st, reverse, name: line.name, tramIndex: normalCount + peakIndex + 1 });
          peakIndex++;
        }
      }
    });
    // Sort departure records by time
    depRecords.sort((a, b) => a.startTime - b.startTime);
    // Create table rows for each departure
    depRecords.forEach((rec, idx) => {
      const depTime = rec.startTime;
      const arrival = depTime + oneWayTime;
      const back = arrival + oneWayTime;
      const row = document.createElement('tr');
      const cellLine = document.createElement('td');
      cellLine.textContent = rec.name;
      const cellTram = document.createElement('td');
      cellTram.textContent = rec.tramIndex.toString();
      const cellDir = document.createElement('td');
      const dirText = rec.reverse ? `${line.stops[line.stops.length - 1]} → ${line.stops[0]}` : `${line.stops[0]} → ${line.stops[line.stops.length - 1]}`;
      cellDir.textContent = dirText;
      const cellDep = document.createElement('td');
      cellDep.textContent = formatTime(depTime);
      const cellArr = document.createElement('td');
      cellArr.textContent = formatTime(arrival);
      const cellBack = document.createElement('td');
      cellBack.textContent = back < 24 * 3600 ? formatTime(back) : formatTime(back % (24 * 3600)) + ' (+1 day)';
      row.appendChild(cellLine);
      row.appendChild(cellTram);
      row.appendChild(cellDir);
      row.appendChild(cellDep);
      row.appendChild(cellArr);
      row.appendChild(cellBack);
      tbody.appendChild(row);
    });
  });
  table.appendChild(tbody);
  if (!tbody.hasChildNodes()) {
    container.textContent = 'No scheduled departures for the configured lines.';
  } else {
    container.appendChild(table);
  }
}

/**
 * Render a bar chart showing the aggregate passenger demand across all stations.  This chart
 * illustrates how passenger demand is distributed throughout the network based on the current
 * demand generation settings (base demand, station ratings and population weights).  It uses
 * Chart.js for rendering.  Only the top 15 stations by total daily demand are shown to keep
 * the chart readable.  Called whenever demand is regenerated.
 */
function renderDemandChart() {
  const canvas = document.getElementById('demandChart');
  if (!canvas || typeof Chart === 'undefined') return;
  const ctx = canvas.getContext('2d');
  // Aggregate total demand for each station across all lines
  const stationTotals = {};
  Object.keys(simulationData.demand).forEach(lineId => {
    const stops = simulationData.demand[lineId];
    Object.keys(stops).forEach(stop => {
      const arr = stops[stop];
      const total = arr.reduce((a, b) => a + b, 0);
      stationTotals[stop] = (stationTotals[stop] || 0) + total;
    });
  });
  // Convert to array and sort by descending demand
  const sorted = Object.entries(stationTotals).sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 15);
  const labels = top.map(item => item[0]);
  const data = top.map(item => item[1]);
  // Destroy previous chart if exists
  if (window.demandChartInstance) {
    window.demandChartInstance.destroy();
  }
  window.demandChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Total passengers per day (demand)',
          data: data,
          backgroundColor: 'rgba(66, 135, 245, 0.6)',
          borderColor: 'rgba(66, 135, 245, 1)',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          ticks: {
            autoSkip: false,
            maxRotation: 90,
            minRotation: 45
          }
        },
        y: {
          beginAtZero: true
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.parsed.y.toFixed(0) + ' passengers';
            }
          }
        },
        legend: {
          display: false
        }
      }
    }
  });
}

// Build the table of station ratings allowing the user to assign a 1–5 score to each stop.
function buildRatingsTable() {
  const container = document.getElementById('ratingsTableContainer');
  if (!container) return;
  container.innerHTML = '';
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  ['Station', 'Rating (1–5)', 'Population weight'].forEach(text => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  // Gather unique stations from all lines
  const stations = new Set();
  simulationData.lines.forEach(line => {
    line.stops.forEach(stop => {
      stations.add(stop);
    });
  });
  // Convert to array and sort alphabetically ignoring case
  const stationList = Array.from(stations).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  stationList.forEach(name => {
    const row = document.createElement('tr');
    const cellName = document.createElement('td');
    cellName.textContent = name;
    const cellSelect = document.createElement('td');
    const select = document.createElement('select');
    for (let i = 1; i <= 5; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = i;
      select.appendChild(opt);
    }
    // Determine default rating: 5 for mass stations, 4 for Hrasnica branch stops, 3 otherwise
    const isMass = massStations.includes(name);
    const hrasSub = /Famos|Cvjećara|Sokolovići|Koledž|Stadion|Škola|Hrasnica/.test(name);
    let defaultRating = 3;
    if (isMass) {
      defaultRating = 5;
    } else if (hrasSub) {
      defaultRating = 4;
    }
    // If previously defined in settings, use that value
    if (simulationSettings.stationRatings[name] !== undefined) {
      defaultRating = simulationSettings.stationRatings[name];
    }
    select.value = defaultRating;
    // Save the rating when changed
    select.addEventListener('change', () => {
      simulationSettings.stationRatings[name] = parseInt(select.value);
      initialiseDemand();
    });
    cellSelect.appendChild(select);
    row.appendChild(cellName);
    row.appendChild(cellSelect);
    // Population weight input
    const cellPop = document.createElement('td');
    const popInput = document.createElement('input');
    popInput.type = 'number';
    popInput.min = '0';
    popInput.step = '1';
    // Determine default population weight. If already set, use it; else check stationPopulation dictionary or set to 1000
    let defaultPop = 1000;
    if (simulationSettings.stationPopulation && simulationSettings.stationPopulation[name] !== undefined) {
      defaultPop = simulationSettings.stationPopulation[name];
    } else {
      // Provide higher defaults for high‑traffic and Hrasnica stops
      if (isMass) {
        defaultPop = 3000;
      } else if (hrasSub) {
        defaultPop = 2000;
      }
    }
    popInput.value = defaultPop;
    // Save on change
    popInput.addEventListener('change', () => {
      let val = parseInt(popInput.value, 10);
      if (isNaN(val) || val < 0) val = 0;
      if (!simulationSettings.stationPopulation) simulationSettings.stationPopulation = {};
      simulationSettings.stationPopulation[name] = val;
      initialiseDemand();
    });
    cellPop.appendChild(popInput);
    row.appendChild(cellPop);
    tbody.appendChild(row);
    // Update settings with default if not set
    if (simulationSettings.stationRatings[name] === undefined) {
      simulationSettings.stationRatings[name] = defaultRating;
    }
    if (!simulationSettings.stationPopulation) simulationSettings.stationPopulation = {};
    if (simulationSettings.stationPopulation[name] === undefined) {
      simulationSettings.stationPopulation[name] = defaultPop;
    }
  });
  table.appendChild(tbody);
  container.appendChild(table);
}

// Build the legend showing which colour corresponds to each tram line. Called at the
// beginning of a simulation run.
function buildLegend() {
  const legend = document.getElementById('legend');
  if (!legend) return;
  legend.innerHTML = '';
  // Collect unique lines that have at least one tram
  const activeLines = simulationData.lines.filter(l => (l.numTrams || 0) > 0);
  activeLines.forEach(line => {
    const div = document.createElement('div');
    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.backgroundColor = line.colour;
    div.appendChild(swatch);
    const label = document.createElement('span');
    label.textContent = line.name;
    div.appendChild(label);
    legend.appendChild(div);
  });
}

// Construct or update the line visibility controls.  Each line is given a
// checkbox and colour swatch.  When a checkbox is toggled, the
// corresponding line is hidden or shown in the simulation.  If the
// visibleLines object does not yet contain an entry for a line, it is set
// to true by default.
function buildFilterControls() {
  const container = document.getElementById('filterControls');
  if (!container) return;
  container.innerHTML = '';
  simulationData.lines.forEach((line, index) => {
    const lineId = line.id;
    if (visibleLines[lineId] === undefined) {
      visibleLines[lineId] = true;
    }
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = visibleLines[lineId];
    checkbox.dataset.lineId = lineId;
    checkbox.addEventListener('change', (e) => {
      const id = e.target.dataset.lineId;
      visibleLines[id] = e.target.checked;
      drawScene();
    });
    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    // Use line.colour if assigned, otherwise fall back to the palette
    const colour = line.colour || lineColours[index % lineColours.length];
    swatch.style.backgroundColor = colour;
    const nameSpan = document.createElement('span');
    nameSpan.textContent = 'Line ' + line.id;
    label.appendChild(checkbox);
    label.appendChild(swatch);
    label.appendChild(nameSpan);
    container.appendChild(label);
  });
}

function formatTime(sec) {
  const h = Math.floor(sec / 3600) % 24;
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function adjustCanvasSize() {
  const canvas = document.getElementById('simCanvas');
  const parentWidth = canvas.parentNode.clientWidth;
  canvas.width = parentWidth - 20; 
}

window.addEventListener('resize', () => {
  adjustCanvasSize();
});