import React, { useRef, useState, useEffect, useMemo, useCallback } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Upload,
  Download,
  Share2,
  Sliders,
  Sparkles,
  Info,
  Maximize2,
  Plus,
  Crosshair,
  Lock,
  Unlock,
  Trash2,
  Compass,
  CheckCircle,
  HelpCircle,
  AlertTriangle
} from "lucide-react";
import { CelestialBody, CollisionMode, SimulatorOptions, KeplerMetrics, EnergyMetrics, DebrisParticle, Challenge } from "../types";

// Standard gravity sandbox scenarios for instant play
const PRESET_SCENARIOS = {
  solarSystem: {
    G: 0.15,
    collisionMode: "merge" as CollisionMode,
    scaleMode: "exaggerated" as const,
    showGrid: true,
    showTrails: true,
    bodies: [
      {
        id: "sun-preset",
        name: "Sol (Sun)",
        x: 400,
        y: 300,
        vx: 0,
        vy: 0,
        mass: 40000,
        radius: 25,
        color: "#f59e0b",
        glowColor: "rgba(245, 158, 11, 0.5)",
        isFixed: true,
        classification: "Sun",
        trail: []
      },
      {
        id: "mercury-preset",
        name: "Mercury",
        x: 400,
        y: 220,
        vx: 8.6,
        vy: 0,
        mass: 30,
        radius: 6,
        color: "#94a3b8",
        glowColor: "rgba(148, 163, 184, 0.2)",
        classification: "Terrestrial",
        trail: []
      },
      {
        id: "earth-preset",
        name: "Earth",
        x: 400,
        y: 170,
        vx: 6.2,
        vy: 0,
        mass: 300,
        radius: 11,
        color: "#3b82f6",
        glowColor: "rgba(59, 130, 246, 0.3)",
        classification: "Terrestrial",
        trail: []
      },
      {
        id: "mars-preset",
        name: "Mars",
        x: 400,
        y: 120,
        vx: 5.0,
        vy: 0,
        mass: 120,
        radius: 8,
        color: "#ef4444",
        glowColor: "rgba(239, 68, 68, 0.3)",
        classification: "Terrestrial",
        trail: []
      },
      {
        id: "jupiter-preset",
        name: "Jupiter",
        x: 400,
        y: 40,
        vx: 3.9,
        vy: 0,
        mass: 2500,
        radius: 18,
        color: "#f97316",
        glowColor: "rgba(249, 115, 22, 0.3)",
        classification: "Jovian",
        trail: []
      }
    ] as CelestialBody[]
  },
  binaryStar: {
    G: 0.12,
    collisionMode: "bounce" as CollisionMode,
    scaleMode: "exaggerated" as const,
    showGrid: true,
    showTrails: true,
    bodies: [
      {
        id: "binary-a",
        name: "Sirius Prime",
        x: 310,
        y: 300,
        vx: 0,
        vy: -2.3,
        mass: 25000,
        radius: 18,
        color: "#60a5fa",
        glowColor: "rgba(96, 165, 250, 0.4)",
        classification: "Sun",
        trail: []
      },
      {
        id: "binary-b",
        name: "Sirius Minor",
        x: 490,
        y: 300,
        vx: 0,
        vy: 2.3,
        mass: 25000,
        radius: 18,
        color: "#a78bfa",
        glowColor: "rgba(167, 139, 250, 0.4)",
        classification: "Sun",
        trail: []
      },
      {
        id: "binary-planet",
        name: "Stellar Voyager",
        x: 400,
        y: 150,
        vx: 4.8,
        vy: 0,
        mass: 10,
        radius: 6,
        color: "#10b981",
        glowColor: "rgba(16, 185, 129, 0.3)",
        classification: "Satellite",
        trail: []
      }
    ] as CelestialBody[]
  },
  chaosLagrange: {
    G: 0.2,
    collisionMode: "explode" as CollisionMode,
    scaleMode: "exaggerated" as const,
    showGrid: true,
    showTrails: true,
    bodies: [
      {
        id: "lagrange-core",
        name: "Super-Star Beta",
        x: 400,
        y: 300,
        vx: 0,
        vy: 0,
        mass: 45000,
        radius: 20,
        color: "#f43f5e",
        glowColor: "rgba(244, 63, 94, 0.5)",
        isFixed: true,
        classification: "Sun",
        trail: []
      },
      {
        id: "lagrange-p1",
        name: "Heavy Asteroid A",
        x: 200,
        y: 300,
        vx: 0,
        vy: 6.7,
        mass: 1000,
        radius: 11,
        color: "#e2e8f0",
        glowColor: "rgba(226, 232, 240, 0.2)",
        classification: "Terrestrial",
        trail: []
      },
      {
        id: "lagrange-p2",
        name: "Heavy Asteroid B",
        x: 600,
        y: 300,
        vx: 0,
        vy: -6.7,
        mass: 1000,
        radius: 11,
        color: "#cbd5e1",
        glowColor: "rgba(203, 213, 225, 0.2)",
        classification: "Terrestrial",
        trail: []
      }
    ] as CelestialBody[]
  }
};

interface CosmicSimulatorProps {
  challengeMode?: Challenge | null;
  onChallengeSuccess?: () => void;
  onChallengeFailure?: () => void;
}

export function CosmicSimulator({
  challengeMode = null,
  onChallengeSuccess,
  onChallengeFailure
}: CosmicSimulatorProps) {
  // Simulator main states
  const [bodies, setBodies] = useState<CelestialBody[]>([]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [timeStep] = useState<number>(0.15); // integration delta step
  const [timeElapsed, setTimeElapsed] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [instructions, setInstructions] = useState<string>("");

  // Options states
  const [options, setOptions] = useState<SimulatorOptions>({
    G: 0.15,
    collisionMode: "merge",
    scaleMode: "exaggerated",
    showGrid: true,
    showTrails: true,
    lockCameraId: null,
    cinematicMode: false
  });

  // Track coordinates and details
  const [selectedBodyId, setSelectedBodyId] = useState<string | null>(null);
  const [creationClass, setCreationClass] = useState<CelestialBody["classification"]>("Terrestrial");
  const [energyHistory, setEnergyHistory] = useState<{ ek: number; ep: number; et: number }[]>([]);

  // Interactive addition of bodies
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [dragCurrent, setDragCurrent] = useState<{ x: number; y: number } | null>(null);

  // Canvas Viewport Panning & Zoom states
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [panPrevMouse, setPanPrevMouse] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Explosion Particle systems
  const particlesRef = useRef<DebrisParticle[]>([]);

  // Simulation loop tracking
  const requestRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Camera settings
  const targetCamPosRef = useRef<{ x: number; y: number }>({ x: 400, y: 300 });
  const viewShiftRef = useRef<number>(0); // for cinematic angle rotation

  // Selected body analytical references
  const activeSelectedBody = useMemo(() => {
    return bodies.find(b => b.id === selectedBodyId) || null;
  }, [bodies, selectedBodyId]);

  // Initial load preset or deep-linked state URL
  useEffect(() => {
    // Check if there is a share link payload in URL query or hash
    const urlParams = new URLSearchParams(window.location.search);
    const stateParam = urlParams.get("sandboxState");

    if (challengeMode) {
      // Setup the challenge
      const setupObj = challengeMode.setup(800, 600);
      setBodies(setupObj.bodies);
      setInstructions(setupObj.instruction);
      setIsPlaying(false); // Let user launch manually!
      setTimeElapsed(0);
      setOptions(prev => ({
        ...prev,
        lockCameraId: "explorer-probe",
        G: 0.15
      }));
      setSelectedBodyId("explorer-probe");
    } else if (stateParam) {
      try {
        const decoded = JSON.parse(atob(decodeURIComponent(stateParam)));
        if (decoded && Array.isArray(decoded.bodies)) {
          setBodies(decoded.bodies);
          setOptions(prev => ({
            ...prev,
            G: decoded.G ?? prev.G,
            collisionMode: decoded.collisionMode ?? prev.collisionMode,
            scaleMode: decoded.scaleMode ?? prev.scaleMode
          }));
        }
      } catch (err) {
        // Fallback to template preset if decode fails
        resetToPreset("solarSystem");
      }
    } else {
      resetToPreset("solarSystem");
    }

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [challengeMode]);

  // Handle scenario loader
  const resetToPreset = (key: keyof typeof PRESET_SCENARIOS) => {
    const p = PRESET_SCENARIOS[key];
    // Deep clone bodies helper
    const cloneBodies = JSON.parse(JSON.stringify(p.bodies)) as CelestialBody[];
    setBodies(cloneBodies);
    setOptions(prev => ({
      ...prev,
      G: p.G,
      collisionMode: p.collisionMode,
      scaleMode: p.scaleMode,
      lockCameraId: null
    }));
    setPan({ x: 0, y: 0 });
    setZoom(1);
    setTimeElapsed(0);
    setEnergyHistory([]);
    particlesRef.current = [];
    if (cloneBodies.length > 0) {
      // Lock onto any key planetary body or lightest movable body to begin tracking
      const terrestrial = cloneBodies.find(b => b.classification === "Terrestrial");
      setSelectedBodyId(terrestrial ? terrestrial.id : cloneBodies[0].id);
    }
  };

  // Impart radial explosion particles
  const spawnExplosion = (x: number, y: number, color1: string, color2: string) => {
    const pCount = 20 + Math.floor(Math.random() * 10);
    const list: DebrisParticle[] = [];
    for (let j = 0; j < pCount; j++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 4.5;
      const life = 25 + Math.floor(Math.random() * 35);
      list.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: Math.random() > 0.5 ? color1 : color2,
        radius: 1.5 + Math.random() * 3.5,
        life,
        maxLife: life
      });
    }
    particlesRef.current = [...particlesRef.current, ...list];
  };

  // 2D elastic collision formula helper
  const resolveBounces = (b1: CelestialBody, b2: CelestialBody) => {
    const dx = b2.x - b1.x;
    const dy = b2.y - b1.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist === 0) return;

    // Normal unit vectors
    const nx = dx / dist;
    const ny = dy / dist;

    // Relative velocity
    const rvx = b2.vx - b1.vx;
    const rvy = b2.vy - b1.vy;

    // Resolve overlap (penetration separation)
    const overlap = (b1.radius + b2.radius) - dist;
    if (overlap > 0 && !b1.isFixed && !b2.isFixed) {
      b1.x -= nx * overlap * 0.5;
      b1.y -= ny * overlap * 0.5;
      b2.x += nx * overlap * 0.5;
      b2.y += ny * overlap * 0.5;
    } else if (overlap > 0 && b1.isFixed && !b2.isFixed) {
      b2.x += nx * overlap;
      b2.y += ny * overlap;
    } else if (overlap > 0 && !b1.isFixed && b2.isFixed) {
      b1.x -= nx * overlap;
      b1.y -= ny * overlap;
    }

    // Velocity along normal
    const velNormal = rvx * nx + rvy * ny;

    // If moving away already, do nothing
    if (velNormal > 0) return;

    // Coefficient of restitution
    const restitution = 0.85;

    // Calculate impulse scalar
    const m1 = b1.mass || 1;
    const m2 = b2.mass || 1;
    const impulse = (-(1 + restitution) * velNormal) / (1 / m1 + 1 / m2);

    // Apply impulse
    if (!b1.isFixed) {
      b1.vx -= (impulse / m1) * nx;
      b1.vy -= (impulse / m1) * ny;
    }
    if (!b2.isFixed) {
      b2.vx += (impulse / m2) * nx;
      b2.vy += (impulse / m2) * ny;
    }
  };

  // Calculation of potential and kinetic energies
  const recalculateEnergiesOfSelected = useCallback((trackedBody: CelestialBody, currentBodies: CelestialBody[]) => {
    if (!trackedBody || trackedBody.isDead) return;

    // 1. Kinetic energy = 0.5 * m * v^2
    const vSq = trackedBody.vx * trackedBody.vx + trackedBody.vy * trackedBody.vy;
    const ek = 0.5 * trackedBody.mass * vSq;

    // 2. Potential energy = sum(-G * m1 * m2 / r)
    let ep = 0;
    currentBodies.forEach(other => {
      if (other.id === trackedBody.id || other.isDead) return;
      const dx = other.x - trackedBody.x;
      const dy = other.y - trackedBody.y;
      const r_dist = Math.sqrt(dx * dx + dy * dy);
      if (r_dist > 5) {
        ep -= (options.G * trackedBody.mass * other.mass) / r_dist;
      }
    });

    const et = ek + ep;
    setEnergyHistory(prev => {
      const updated = [...prev, { ek, ep, et }];
      return updated.length > 120 ? updated.slice(updated.length - 120) : updated;
    });
  }, [options.G]);

  // Solver for Kepler eccentricity, orbits, semi-major axis
  const computedKeplerMetrics = useMemo<KeplerMetrics | null>(() => {
    if (!activeSelectedBody || activeSelectedBody.isDead) return null;

    // Pick parent: find the body with the highest mass that is not itself
    let parent: CelestialBody | null = null;
    let maxMass = 0;
    bodies.forEach(b => {
      if (b.id !== activeSelectedBody.id && b.mass > maxMass && !b.isDead) {
        maxMass = b.mass;
        parent = b;
      }
    });

    if (!parent) return null;

    // Constants
    const G_val = options.G;
    const M_total = parent.mass;

    // Relative position vectors
    const rx = activeSelectedBody.x - parent.x;
    const ry = activeSelectedBody.y - parent.y;
    const r = Math.sqrt(rx * rx + ry * ry);

    // Relative velocity vectors
    const rvx = activeSelectedBody.vx - parent.vx;
    const rvy = activeSelectedBody.vy - parent.vy;
    const vSq = rvx * rvx + rvy * rvy;

    // Specific energy
    const mu = G_val * M_total;
    if (mu === 0) return null;

    const specificEnergy = 0.5 * vSq - mu / r;

    // Angular momentum h = r x v
    const h = rx * rvy - ry * rvx;

    // Eccentricity constant: e = sqrt(1 + 2 * epsilon * h^2 / mu^2)
    const disc = 1 + (2 * specificEnergy * h * h) / (mu * mu);
    const eccentricity = Math.sqrt(disc > 0 ? disc : 0);

    // Semi-major axis
    const semiMajorAxis = specificEnergy !== 0 ? -mu / (2 * specificEnergy) : Infinity;

    // Periapsis & Apoapsis
    let periapsis = 0;
    let apoapsis = 0;

    let orbitType: KeplerMetrics["orbitType"] = "Unknown";
    if (eccentricity < 0.04) {
      orbitType = "Circular";
      periapsis = r;
      apoapsis = r;
    } else if (eccentricity < 0.98) {
      orbitType = "Elliptical";
      periapsis = semiMajorAxis * (1 - eccentricity);
      apoapsis = semiMajorAxis * (1 + eccentricity);
    } else if (eccentricity >= 0.98 && eccentricity < 1.05) {
      orbitType = "Parabolic";
      periapsis = Math.abs(h * h / (2 * mu));
      apoapsis = Infinity;
    } else {
      orbitType = "Hyperbolic";
      periapsis = Math.abs(semiMajorAxis * (eccentricity - 1));
      apoapsis = Infinity;
    }

    return {
      semiMajorAxis,
      eccentricity,
      orbitType,
      periapsis,
      apoapsis
    };
  }, [bodies, activeSelectedBody, options.G]);

  // Main tick physics calculation
  const runPhysicsStep = useCallback(() => {
    setBodies(currentBodies => {
      // Create a working clone of current frame stars
      const working = currentBodies.map(b => ({
        ...b,
        trail: [...b.trail]
      }));

      // 1. Calculate accelerations and apply standard Gravitational Forces
      const size = working.length;
      for (let i = 0; i < size; i++) {
        const b1 = working[i];
        if (b1.isDead || b1.isFixed) continue;

        let ax = 0;
        let ay = 0;

        for (let j = 0; j < size; j++) {
          if (i === j) continue;
          const b2 = working[j];
          if (b2.isDead) continue;

          const dx = b2.x - b1.x;
          const dy = b2.y - b1.y;
          const distSq = dx * dx + dy * dy;
          const r_dist = Math.sqrt(distSq);

          if (r_dist < 4) continue; // prevent singularity dividing by zero

          // Newtonian formulation force on b1 due to b2:
          // a = F / m = G * m2 / r^2
          // acceleration vector components:
          const accelMag = (options.G * b2.mass) / distSq;
          ax += (dx / r_dist) * accelMag;
          ay += (dy / r_dist) * accelMag;
        }

        // Apply velocities update under current speed rate
        b1.vx += ax * timeStep * speedMultiplier;
        b1.vy += ay * timeStep * speedMultiplier;
      }

      // 2. Adjust positions with calculated velocities
      working.forEach(b => {
        if (b.isDead || b.isFixed) return;
        b.x += b.vx * timeStep * speedMultiplier;
        b.y += b.vy * timeStep * speedMultiplier;

        // Record coordinates path trail history
        if (options.showTrails) {
          b.trail.push({ x: b.x, y: b.y });
          if (b.trail.length > 250) {
            b.trail.shift(); // keep trail memory efficient
          }
        } else {
          b.trail = [];
        }
      });

      // 3. Collision handling resolution step (Merge, Bounce, or Exploded)
      for (let i = 0; i < size; i++) {
        const b1 = working[i];
        if (b1.isDead) continue;

        for (let j = i + 1; j < size; j++) {
          const b2 = working[j];
          if (b2.isDead) continue;

          const dx = b2.x - b1.x;
          const dy = b2.y - b1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const contactDist = b1.radius + b2.radius;

          if (dist <= contactDist) {
            // Overlapping! Coordinate collision based on options
            if (options.collisionMode === "merge") {
              // Fuses smaller of the two bodies into the larger one
              const b1IsLarger = b1.mass >= b2.mass;
              const parent = b1IsLarger ? b1 : b2;
              const child = b1IsLarger ? b2 : b1;

              // Star/Fixed attractors shouldn't be absorbed easily
              if (child.isFixed && !parent.isFixed) {
                // Keep the fixed position star intact
                child.mass += parent.mass;
                child.radius = Math.max(child.radius, parent.radius) + Math.sqrt(parent.radius) * 0.15;
                parent.isDead = true;
                spawnExplosion(parent.x, parent.y, parent.color, child.color);
              } else {
                // Absorb child momentum conservatorily
                const totalMass = parent.mass + child.mass;
                if (!parent.isFixed && totalMass > 0) {
                  parent.vx = (parent.vx * parent.mass + child.vx * child.mass) / totalMass;
                  parent.vy = (parent.vy * parent.mass + child.vy * child.mass) / totalMass;
                }
                parent.mass = totalMass;
                // Represent volumetric radius increase
                parent.radius = Math.min(65, Math.max(parent.radius, child.radius) + Math.sqrt(child.radius) * 0.22);
                child.isDead = true;
                spawnExplosion(child.x, child.y, child.color, parent.color);
              }
            } else if (options.collisionMode === "bounce") {
              // Standard elastic sphere rebounding
              resolveBounces(b1, b2);
            } else if (options.collisionMode === "explode") {
              // Disintegrate both bodies or smaller body into glowing particle stars
              spawnExplosion((b1.x + b2.x) / 2, (b1.y + b2.y) / 2, b1.color, b2.color);
              if (b1.mass > b2.mass * 2.5) {
                // Heavy body survives, smaller probe explodes
                b2.isDead = true;
                b1.mass -= b2.mass * 0.1; // slight chip penalty
              } else {
                // Both die!
                b1.isDead = true;
                b2.isDead = true;
              }
            }
          }
        }
      }

      // Filter away dead bodies
      const aliveList = working.filter(b => !b.isDead);

      // 4. Trace energy plots and dispatch challenge evaluations
      if (selectedBodyId) {
        const tracked = aliveList.find(b => b.id === selectedBodyId);
        if (tracked) {
          recalculateEnergiesOfSelected(tracked, aliveList);
        }
      }

      return aliveList;
    });

    // Handle standard debris explosion particles life decay
    particlesRef.current = particlesRef.current
      .map(p => ({
        ...p,
        x: p.x + p.vx * 0.4,
        y: p.y + p.vy * 0.4,
        life: p.life - 1
      }))
      .filter(p => p.life > 0);

  }, [options, timeStep, speedMultiplier, selectedBodyId, recalculateEnergiesOfSelected]);

  // Main draw loop running at 60fps
  const renderingStep = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Reset workspace background space mapping
    ctx.fillStyle = "#030308";
    ctx.fillRect(0, 0, width, height);

    // Compute active target centering offsets
    let focusX = 400;
    let focusY = 300;

    if (options.lockCameraId) {
      const lockObj = bodies.find(b => b.id === options.lockCameraId);
      if (lockObj) {
        focusX = lockObj.x;
        focusY = lockObj.y;
        targetCamPosRef.current = { x: focusX, y: focusY };
      }
    }

    // Smooth lerping to camera target
    const camTarget = targetCamPosRef.current;
    const activePanX = -camTarget.x * zoom + width / 2 + pan.x;
    const activePanY = -camTarget.y * zoom + height / 2 + pan.y;

    // Coordinate transformation helper mapping
    const toScreen = (x: number, y: number) => {
      return {
        x: (x - camTarget.x) * zoom + width / 2 + pan.x,
        y: (y - camTarget.y) * zoom + height / 2 + pan.y
      };
    };

    // 1. Spacetime relativety coordinates grid distorting in real time
    if (options.showGrid) {
      ctx.strokeStyle = "rgba(79, 70, 229, 0.12)";
      ctx.lineWidth = 1;

      const gridSpacing = 40;
      // Coordinates ranges to span bounding canvas
      const xStart = Math.floor((camTarget.x - (width / 2 + pan.x) / zoom) / gridSpacing) * gridSpacing - gridSpacing;
      const xEnd = Math.floor((camTarget.x + (width / 2 - pan.x) / zoom) / gridSpacing) * gridSpacing + gridSpacing * 2;
      const yStart = Math.floor((camTarget.y - (height / 2 + pan.y) / zoom) / gridSpacing) * gridSpacing - gridSpacing;
      const yEnd = Math.floor((camTarget.y + (height / 2 - pan.y) / zoom) / gridSpacing) * gridSpacing + gridSpacing * 2;

      // Draw rows and cols distorted on grid intersections by general relativity potential
      const distortedPoint = (gx: number, gy: number) => {
        let dxSum = 0;
        let dySum = 0;

        bodies.forEach(b => {
          if (b.isDead || b.mass < 10) return;
          const dx = b.x - gx;
          const dy = b.y - gy;
          const r_dist = Math.sqrt(dx * dx + dy * dy);

          if (r_dist > 5) {
            // Relativity pulling effect calculation formulas:
            // pulling magnitude is proportional to mass and maps down with space curvature
            const pullFactor = Math.min(1.2, (b.mass * 0.18) / (r_dist + 24));
            dxSum += dx * pullFactor;
            dySum += dy * pullFactor;
          }
        });

        // Sum offsets
        const sx = gx + dxSum;
        const sy = gy + dySum;
        return toScreen(sx, sy);
      };

      // Draw horizontal grids
      for (let gY = yStart; gY <= yEnd; gY += gridSpacing) {
        ctx.beginPath();
        for (let gX = xStart; gX <= xEnd; gX += 15) {
          const pt = distortedPoint(gX, gY);
          if (gX === xStart) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Draw vertical grids
      for (let gX = xStart; gX <= xEnd; gX += gridSpacing) {
        ctx.beginPath();
        for (let gY = yStart; gY <= yEnd; gY += 15) {
          const pt = distortedPoint(gX, gY);
          if (gY === yStart) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
    }

    // 2. Draw active trails paths mapping backwards
    if (options.showTrails) {
      bodies.forEach(b => {
        if (b.trail.length < 2 || b.isDead) return;
        ctx.beginPath();
        ctx.lineWidth = 1.3 / zoom;
        ctx.strokeStyle = `${b.color}40`; // Semi-transparent color
        const startPt = toScreen(b.trail[0].x, b.trail[0].y);
        ctx.moveTo(startPt.x, startPt.y);

        for (let s = 1; s < b.trail.length; s++) {
          const tPt = toScreen(b.trail[s].x, b.trail[s].y);
          ctx.lineTo(tPt.x, tPt.y);
        }
        ctx.stroke();
      });
    }

    // 3. Draw standard planetary spheres and stars
    bodies.forEach(b => {
      if (b.isDead) return;
      const pt = toScreen(b.x, b.y);
      const radiusScaled = options.scaleMode === "exaggerated"
        ? Math.max(5, b.radius * zoom)
        : Math.max(1, b.radius * zoom * 0.4);

      // Core radial atmospheric glow of suns
      ctx.save();
      const glowGrad = ctx.createRadialGradient(pt.x, pt.y, radiusScaled * 0.2, pt.x, pt.y, radiusScaled * 2.8);
      glowGrad.addColorStop(0, b.color);
      glowGrad.addColorStop(0.3, b.glowColor);
      glowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radiusScaled * 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Sharp stellar sphere core surface
      ctx.save();
      const sphereGrad = ctx.createRadialGradient(
        pt.x - radiusScaled * 0.3,
        pt.y - radiusScaled * 0.3,
        radiusScaled * 0.05,
        pt.x,
        pt.y,
        radiusScaled
      );
      sphereGrad.addColorStop(0, "#ffffff");
      sphereGrad.addColorStop(0.5, b.color);
      sphereGrad.addColorStop(1, "#030308");

      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radiusScaled, 0, Math.PI * 2);
      ctx.fill();

      // If locked/selected, draw nice orbital indicators HUD
      if (b.id === selectedBodyId) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.7)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radiusScaled + 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();

      // Simple hovering text tag (stellar names)
      ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(b.name, pt.x, pt.y - radiusScaled - 10);
    });

    // 4. Draw interactive Drag vector launch indicators
    if (dragStart && dragCurrent) {
      const ptStart = {
        x: (dragStart.x - camTarget.x) * zoom + width / 2 + pan.x,
        y: (dragStart.y - camTarget.y) * zoom + height / 2 + pan.y
      };
      const ptCurrent = {
        x: (dragCurrent.x - camTarget.x) * zoom + width / 2 + pan.x,
        y: (dragCurrent.y - camTarget.y) * zoom + height / 2 + pan.y
      };

      // Vector Line
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(ptStart.x, ptStart.y);
      ctx.lineTo(ptCurrent.x, ptCurrent.y);
      ctx.stroke();

      // Outer targeting retro ring
      ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ptStart.x, ptStart.y, 45, 0, Math.PI * 2);
      ctx.stroke();

      // Speed indicator feedback text
      const dx = dragCurrent.x - dragStart.x;
      const dy = dragCurrent.y - dragStart.y;
      const plannedSpeed = (Math.sqrt(dx * dx + dy * dy) * 0.08).toFixed(1);

      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "left";
      ctx.fillText(`Launch Vector v0: ~ ${plannedSpeed} km/s`, ptStart.x + 15, ptStart.y - 15);
    }

    // 5. Render standard debris particles
    particlesRef.current.forEach(p => {
      const pt = toScreen(p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, p.radius * Math.min(1, p.life / p.maxLife), 0, Math.PI * 2);
      ctx.fill();
    });

    // 6. Draw Challenge destination beacon marker specifically
    if (challengeMode?.id === "slingshot") {
      const targetObj = bodies.find(b => b.id === "target-destination");
      if (targetObj) {
        const pt = toScreen(targetObj.x, targetObj.y);
        ctx.strokeStyle = "#f43f5e";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 3]);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 25, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

  }, [bodies, options, zoom, pan, selectedBodyId, dragStart, dragCurrent, challengeMode]);

  // Combined loop scheduler (Ticks physics + Draws canvas)
  const loop = useCallback(() => {
    if (isPlaying) {
      runPhysicsStep();
    }
    renderingStep();

    // Check challenge statuses in real-time
    if (challengeMode) {
      const result = challengeMode.checkStatus(bodies, timeElapsed);
      if (result === "success") {
        setIsPlaying(false);
        if (onChallengeSuccess) onChallengeSuccess();
      } else if (result === "failure") {
        setIsPlaying(false);
        if (onChallengeFailure) onChallengeFailure();
      }
    }

    if (isPlaying) {
      setTimeElapsed(prev => prev + 0.0163); // ~ 60fps tick mapping
    }

    requestRef.current = requestAnimationFrame(loop);
  }, [isPlaying, runPhysicsStep, renderingStep, challengeMode, bodies, timeElapsed, onChallengeSuccess, onChallengeFailure]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(loop);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [loop]);

  // Click additions of planet / vectors
  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Standard coordinate de-transformation back to physics universe space grid
    const targetCam = targetCamPosRef.current;
    const universeX = (mouseX - canvas.width / 2 - pan.x) / zoom + targetCam.x;
    const universeY = (mouseY - canvas.height / 2 - pan.y) / zoom + targetCam.y;

    // Check if clicked exactly on an existing planet
    let clickedOnBody: CelestialBody | null = null;
    bodies.forEach(b => {
      const dx = b.x - universeX;
      const dy = b.y - universeY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < b.radius + 6) {
        clickedOnBody = b;
      }
    });

    if (e.button === 0) {
      // LEFT CLICK: Select / Lock, OR Impart Drag Launch
      if (clickedOnBody) {
        const bodyObj = clickedOnBody as CelestialBody;
        setSelectedBodyId(bodyObj.id);
        // Start Drag launch sequence on planet
        setDragStart({ x: bodyObj.x, y: bodyObj.y });
        setDragCurrent({ x: bodyObj.x, y: bodyObj.y });
      } else {
        // Space Panning begin
        setIsPanning(true);
        setPanPrevMouse({ x: e.clientX, y: e.clientY });
      }
    } else if (e.button === 2) {
      // RIGHT CLICK: Quick select
      e.preventDefault();
      if (clickedOnBody) {
        const bodyObj = clickedOnBody as CelestialBody;
        setSelectedBodyId(bodyObj.id);
        setOptions(o => ({ ...o, lockCameraId: bodyObj.id }));
      }
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isPanning) {
      const dx = e.clientX - panPrevMouse.x;
      const dy = e.clientY - panPrevMouse.y;
      setPanPrevMouse({ x: e.clientX, y: e.clientY });
      setPan(p => ({ x: p.x + dx, y: p.y + dy }));
    } else if (dragStart) {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const targetCam = targetCamPosRef.current;
      const universeX = (mouseX - canvas.width / 2 - pan.x) / zoom + targetCam.x;
      const universeY = (mouseY - canvas.height / 2 - pan.y) / zoom + targetCam.y;

      setDragCurrent({ x: universeX, y: universeY });
    }
  };

  const handleCanvasMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isPanning) {
      setIsPanning(false);
    } else if (dragStart && dragCurrent) {
      const dx = dragCurrent.x - dragStart.x;
      const dy = dragCurrent.y - dragStart.y;
      const speedScale = 0.08; // scale dragged vectors to realistic orbital velocities

      // Find if we are creating a new planet, or dragging an existing one
      let targetBody = bodies.find(b => b.x === dragStart.x && b.y === dragStart.y);

      if (targetBody) {
        // Just impart velocity directly on existing selected explorer
        const vxSet = dx * speedScale;
        const vySet = dy * speedScale;
        setBodies(old => old.map(b => b.id === targetBody.id ? { ...b, vx: vxSet, vy: vySet, trail: [] } : b));
      } else {
        // Create new celestial body
        const rect = canvasRef.current!.getBoundingClientRect();
        const plannedName = `${creationClass} Probe #${bodies.length + 1}`;
        const finalColor =
          creationClass === "Sun" ? "#fbbf24" :
          creationClass === "Jovian" ? "#fb923c" :
          creationClass === "Spacecraft" ? "#22c55e" : "#51e2f5";

        const newPlanet: CelestialBody = {
          id: `created-${Date.now()}`,
          name: plannedName,
          x: dragStart.x,
          y: dragStart.y,
          vx: dx * speedScale,
          vy: dy * speedScale,
          mass: creationClass === "Sun" ? 30000 : creationClass === "Jovian" ? 3000 : 150,
          radius: creationClass === "Sun" ? 22 : creationClass === "Jovian" ? 15 : 9,
          color: finalColor,
          glowColor: `${finalColor}44`,
          classification: creationClass,
          trail: []
        };
        setBodies(old => [...old, newPlanet]);
        setSelectedBodyId(newPlanet.id);
      }

      setDragStart(null);
      setDragCurrent(null);
    }
  };

  // Add click to introduce body directly at center if no drag
  const handleAddNewBodyDirectly = () => {
    const rx = 350 + Math.random() * 100;
    const ry = 250 + Math.random() * 100;
    const newId = `planet-${Date.now()}`;
    const newPlanet: CelestialBody = {
      id: newId,
      name: `Colony-${bodies.length + 1}`,
      x: rx,
      y: ry,
      vx: -1.5 + Math.random() * 3,
      vy: -1.5 + Math.random() * 3,
      mass: 250,
      radius: 10,
      color: "#e879f9",
      glowColor: "rgba(232, 121, 249, 0.3)",
      classification: "Terrestrial",
      trail: []
    };
    setBodies(old => [...old, newPlanet]);
    setSelectedBodyId(newId);
  };

  // Delete focused body
  const handleDeleteFocused = () => {
    if (selectedBodyId) {
      setBodies(old => old.filter(b => b.id !== selectedBodyId));
      setSelectedBodyId(null);
    }
  };

  // Saved States: Export JSON file
  const handleExportJSON = () => {
    const data = {
      version: "1.0",
      G: options.G,
      collisionMode: options.collisionMode,
      scaleMode: options.scaleMode,
      bodies
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cosmo-system-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Saved States: Import JSON upload file
  const handleJSONUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const payload = JSON.parse(event.target?.result as string);
        if (payload && Array.isArray(payload.bodies)) {
          setBodies(payload.bodies);
          setOptions(o => ({
            ...o,
            G: payload.G ?? o.G,
            collisionMode: payload.collisionMode ?? o.collisionMode,
            scaleMode: payload.scaleMode ?? o.scaleMode
          }));
          setTimeElapsed(0);
          setEnergyHistory([]);
          if (payload.bodies.length > 0) setSelectedBodyId(payload.bodies[0].id);
        }
      } catch (err) {
        alert("Failed to parse JSON system layout state.");
      }
    };
    reader.readAsText(file);
  };

  // Share system state in deep linked hash / URL parameter
  const handleCopyShareLink = () => {
    const payload = {
      G: options.G,
      collisionMode: options.collisionMode,
      scaleMode: options.scaleMode,
      bodies
    };
    const b64 = btoa(JSON.stringify(payload));
    const finalUrl = `${window.location.origin}${window.location.pathname}?sandboxState=${encodeURIComponent(b64)}`;

    navigator.clipboard.writeText(finalUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Real-time Energy Chart points generation calculations
  const energySvgDetails = useMemo(() => {
    if (energyHistory.length < 2) return null;

    // Determine range dynamically
    let maxVal = -Infinity;
    let minVal = Infinity;

    energyHistory.forEach(h => {
      if (h.ek > maxVal) maxVal = h.ek;
      if (h.et > maxVal) maxVal = h.et;
      if (h.ep > maxVal) maxVal = h.ep;

      if (h.ek < minVal) minVal = h.ek;
      if (h.et < minVal) minVal = h.et;
      if (h.ep < minVal) minVal = h.ep;
    });

    // Padding safety ranges
    const range = Math.max(1, maxVal - minVal);
    const dMax = maxVal + range * 0.1;
    const dMin = minVal - range * 0.1;

    const graphW = 260;
    const graphH = 110;

    // Coordinates converter mapper
    const toPercent = (val: number) => {
      const percentage = (val - dMin) / (dMax - dMin || 1);
      return graphH - percentage * graphH;
    };

    const ekPoints: string[] = [];
    const epPoints: string[] = [];
    const etPoints: string[] = [];

    energyHistory.forEach((h, idx) => {
      const xCoord = (idx / (energyHistory.length - 1)) * graphW;
      ekPoints.push(`${xCoord},${toPercent(h.ek)}`);
      epPoints.push(`${xCoord},${toPercent(h.ep)}`);
      etPoints.push(`${xCoord},${toPercent(h.et)}`);
    });

    return {
      ekPath: `M ${ekPoints.join(" L ")}`,
      epPath: `M ${epPoints.join(" L ")}`,
      etPath: `M ${etPoints.join(" L ")}`,
      yZero: toPercent(0)
    };
  }, [energyHistory]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950/40 border border-white/5 backdrop-blur-2xl rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden">
      
      {/* LEFT COLUMN: God Mode Dash & Science HUD */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        
        {/* Presets and Scenarios selector */}
        {!challengeMode ? (
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4">
            <h3 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Cosmic Preset Systems</span>
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => resetToPreset("solarSystem")}
                className="px-2 py-2 text-[10px] sm:text-xs font-bold font-mono rounded-lg border border-indigo-500/20 bg-indigo-505/10 hover:bg-indigo-600/20 text-indigo-200 text-center transition-all"
              >
                Solar System
              </button>
              <button
                onClick={() => resetToPreset("binaryStar")}
                className="px-2 py-2 text-[10px] sm:text-xs font-bold font-mono rounded-lg border border-purple-500/20 bg-purple-505/10 hover:bg-purple-600/20 text-purple-200 text-center transition-all"
              >
                Binary Star
              </button>
              <button
                onClick={() => resetToPreset("chaosLagrange")}
                className="px-2 py-2 text-[10px] sm:text-xs font-bold font-mono rounded-lg border border-rose-500/20 bg-rose-505/10 hover:bg-rose-600/20 text-rose-200 text-center transition-all"
              >
                Chaos Core
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-indigo-950/30 border border-indigo-500/30 rounded-2xl p-4 text-left">
            <h3 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest mb-1">
              Active Challenge Objective 🎯
            </h3>
            <p className="text-sm font-bold text-slate-100 mb-1">{challengeMode.title}</p>
            <p className="text-xs text-indigo-200 leading-relaxed bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-400/15">
              {instructions}
            </p>
            <span className="text-[10px] font-mono text-indigo-400 italic block mt-2">
              {challengeMode.hint}
            </span>
          </div>
        )}

        {/* Kepler analytical feedback HUD */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-blue-400" />
              Kepler Law Analyzer
            </span>
            {activeSelectedBody && (
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                computedKeplerMetrics?.orbitType === "Circular" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                computedKeplerMetrics?.orbitType === "Elliptical" ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" :
                "bg-amber-500/10 text-amber-400 border border-amber-500/20"
              }`}>
                {computedKeplerMetrics?.orbitType || "Linear"} Trajectory
              </span>
            )}
          </div>

          {activeSelectedBody ? (
            <div className="space-y-2 text-left font-mono">
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] text-slate-500">Tracking Object:</span>
                <span className="text-xs font-extrabold text-blue-400">
                  {activeSelectedBody.name}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] text-slate-500">Eccentricity ($e$):</span>
                <span className="text-xs font-extrabold text-slate-100">
                  {computedKeplerMetrics ? computedKeplerMetrics.eccentricity.toFixed(4) : "—"}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] text-slate-500">Periapsis Int:</span>
                <span className="text-xs font-extrabold text-pink-400">
                  {computedKeplerMetrics && computedKeplerMetrics.periapsis !== Infinity
                    ? `${computedKeplerMetrics.periapsis.toFixed(1)} Mm`
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] text-slate-500">Apoapsis Peak:</span>
                <span className="text-xs font-extrabold text-indigo-400">
                  {computedKeplerMetrics && computedKeplerMetrics.apoapsis !== Infinity
                    ? `${computedKeplerMetrics.apoapsis.toFixed(1)} Mm`
                    : "Escape (Infinity)"}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4 bg-slate-950/40 rounded-xl">
              <span className="text-xs text-slate-500 font-mono italic">
                Left-Click a planet or probe to detect Kepler orbit characteristics.
              </span>
            </div>
          )}
        </div>

        {/* Effective Energy Graph Plot */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 flex flex-col gap-2 relative">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-pink-400" />
              Effective Energy Plot
            </span>
            <span className="text-[9px] font-mono text-slate-500 italic">
              Conservation of Energy
            </span>
          </div>

          {energySvgDetails && energyHistory.length >= 2 ? (
            <div className="mt-1 flex flex-col gap-2">
              {/* Dynamic SVG Plotting Screen */}
              <div className="bg-slate-950 border border-white/5 rounded-xl p-1.5 relative overflow-hidden h-[125px]">
                <svg width="100%" height="110" viewBox="0 0 260 110" className="opacity-90">
                  {/* Grid lines */}
                  <line x1="0" y1={energySvgDetails.yZero} x2="260" y2={energySvgDetails.yZero} stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3,3" />
                  
                  {/* Kepler Potential Energy Ep curve */}
                  <path d={energySvgDetails.epPath} fill="none" stroke="#f43f5e" strokeWidth="1.8" className="drop-shadow-[0_0_2px_#f43f5e]" />
                  
                  {/* Kinetic Energy Ek curve */}
                  <path d={energySvgDetails.ekPath} fill="none" stroke="#22c55e" strokeWidth="1.8" className="drop-shadow-[0_0_2px_#22c55e]" />
                  
                  {/* Total Energy Et curve */}
                  <path d={energySvgDetails.etPath} fill="none" stroke="#eab308" strokeWidth="2.2" className="drop-shadow-[0_0_3px_#eab308]" />
                </svg>
              </div>

              {/* Legends */}
              <div className="grid grid-cols-3 gap-1.5 text-[9px] font-mono font-bold pt-1 text-center">
                <span className="text-emerald-400 flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
                  Kinetic ($E_k$)
                </span>
                <span className="text-rose-400 flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 inline-block"></span>
                  Potential ($E_p$)
                </span>
                <span className="text-yellow-400 flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block"></span>
                  Total ($E_T$)
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 bg-slate-950/40 rounded-xl my-1">
              <span className="text-xs text-slate-500 font-mono italic">
                Awaiting orbital speed data...
              </span>
            </div>
          )}
        </div>

        {/* Physics engine constants: God Mode Controls */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 text-left flex flex-col gap-3.5">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" />
            STARS Sandbox God Mode
          </span>

          {/* Gravitational Constant modification slider */}
          <div>
            <div className="flex justify-between items-baseline mb-1 font-mono text-[11px]">
              <span className="text-slate-400">Gravitational Constant ($G$):</span>
              <span className="text-indigo-400 font-bold">{options.G.toFixed(3)}</span>
            </div>
            <input
              type="range"
              min="0.01"
              max="1.2"
              step="0.01"
              value={options.G}
              onChange={e => setOptions(o => ({ ...o, G: parseFloat(e.target.value) }))}
              className="w-full bg-slate-950 accent-indigo-500 h-1.5 rounded-full appearance-none cursor-pointer"
            />
          </div>

          {/* Collision behaviour select */}
          <div>
            <span className="text-[11px] font-mono text-slate-400 block mb-1.5">
              Intersection Collision Handler:
            </span>
            <div className="flex bg-slate-950 p-1 border border-white/5 rounded-xl gap-1">
              {(["merge", "bounce", "explode"] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setOptions(o => ({ ...o, collisionMode: mode }))}
                  className={`flex-1 font-mono text-[10px] font-bold py-1.5 rounded-lg uppercase tracking-wider transition-all ${
                    options.collisionMode === mode
                      ? "bg-indigo-600/90 text-white shadow-md shadow-indigo-600/20"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Options Toggles */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => setOptions(o => ({ ...o, showGrid: !o.showGrid }))}
              className={`flex items-center justify-center gap-2 py-2 px-3 border rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
                options.showGrid
                  ? "bg-indigo-650/10 border-indigo-500/40 text-indigo-200"
                  : "bg-slate-950 border-white/5 text-slate-500"
              }`}
            >
              <span>Spacetime Grid</span>
            </button>
            <button
              onClick={() => setOptions(o => ({ ...o, showTrails: !o.showTrails }))}
              className={`flex items-center justify-center gap-2 py-2 px-3 border rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
                options.showTrails
                  ? "bg-indigo-650/10 border-indigo-500/40 text-indigo-200"
                  : "bg-slate-950 border-white/5 text-slate-500"
              }`}
            >
              <span>Orbital Trails</span>
            </button>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Interactive space visualizer canvas */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        
        {/* Navigation & view control switches */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
          
          {/* Main simulator play controllers */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-xl transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center"
              title={isPlaying ? "Click to Pause Space Physics Simulation" : "Click to Resume Simulation"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                // Instantly steps one delta-t frame of physics calculations manually
                runPhysicsStep();
                renderingStep();
              }}
              disabled={isPlaying}
              className={`px-3 py-2 rounded-xl text-xs font-bold font-mono transition-all border ${
                isPlaying
                  ? "opacity-30 border-white/5 text-slate-500 cursor-not-allowed"
                  : "border-white/10 hover:bg-white/5 text-slate-300"
              }`}
              title="Next Physics Frame"
            >
              Step Frame
            </button>
            <button
              onClick={() => {
                // Pause and clear everything in sandbox
                setIsPlaying(false);
                setBodies([]);
                setEnergyHistory([]);
                particlesRef.current = [];
              }}
              className="p-2.5 bg-slate-950 border border-white/10 hover:bg-red-500/15 hover:text-red-400 rounded-xl transition-all"
              title="Empty Sandbox Universe"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Speed settings controllers */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 border border-white/5 rounded-xl">
            {([1, 2, 4] as const).map(spd => (
              <button
                key={spd}
                onClick={() => setSpeedMultiplier(spd)}
                className={`px-3 py-1 text-[10px] sm:text-xs font-bold font-mono rounded-lg transition-all ${
                  speedMultiplier === spd
                    ? "bg-slate-900 text-indigo-400 border border-indigo-500/20 shadow-inner"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {spd}x Acceleration
              </button>
            ))}
          </div>

          {/* Scale switches exaggerated size vs true scale */}
          <button
            onClick={() => setOptions(o => ({
              ...o,
              scaleMode: o.scaleMode === "exaggerated" ? "true" : "exaggerated"
            }))}
            className={`px-3 py-1.5 rounded-xl border text-[10px] font-mono font-bold uppercase transition-all ${
              options.scaleMode === "true"
                ? "bg-pink-950/20 border-pink-500/40 text-pink-300"
                : "bg-slate-950 border-white/5 text-slate-400 hover:text-slate-200"
            }`}
          >
            {options.scaleMode === "exaggerated" ? "🌌 Exaggerated Sizes" : "📐 True Scale coordinates"}
          </button>
        </div>

        {/* The interactive space Canvas itself */}
        <div className="relative bg-slate-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl group flex flex-col">
          
          {/* Dynamic Floating HUD overlays */}
          <div className="absolute top-4 left-4 z-10 flex gap-2 flex-wrap max-w-full">
            <span className="px-3 py-1 bg-slate-900/80 border border-white/10 backdrop-blur-md rounded-full text-[10px] font-mono text-slate-300 flex items-center gap-1.5 shadow-md">
              <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></span>
              Real-time Simulation Node: {bodies.filter(b => !b.isDead).length} celestial bodies active
            </span>

            {/* Scale mode label overlay */}
            <span className="px-3 py-1 bg-slate-900/80 border border-white/10 backdrop-blur-md rounded-full text-[10px] font-mono text-slate-300 flex items-center gap-1.5 shadow-md">
              G: {options.G.toFixed(2)}
            </span>
          </div>

          {/* Floating Right HUD controls (Zoom in / Zoom out, focus control) */}
          <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-1.5">
            <div className="flex bg-slate-900/90 border border-white/10 backdrop-blur-md rounded-xl p-1 shadow-md gap-1">
              <button
                onClick={() => setZoom(z => Math.max(0.3, z - 0.15))}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 font-bold font-mono text-slate-300"
                title="Zoom Out Track View"
              >
                -
              </button>
              <button
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                className="w-12 h-8 text-[10px] font-mono uppercase font-bold flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-300"
                title="Reset Camera Center"
              >
                Reset
              </button>
              <button
                onClick={() => setZoom(z => Math.min(4, z + 0.15))}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 font-bold font-mono text-slate-300"
                title="Zoom In"
              >
                +
              </button>
            </div>

            {/* Focus camera locks toggle */}
            {selectedBodyId && (
              <button
                onClick={() => setOptions(o => ({
                  ...o,
                  lockCameraId: o.lockCameraId === selectedBodyId ? null : selectedBodyId
                }))}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-900/90 border border-white/10 backdrop-blur-md rounded-xl text-[10px] font-mono font-bold uppercase text-slate-300 shadow-md hover:bg-white/5"
              >
                {options.lockCameraId === selectedBodyId ? <Lock className="w-3.5 h-3.5 text-indigo-400" /> : <Unlock className="w-3.5 h-3.5 text-slate-500" />}
                <span>{options.lockCameraId === selectedBodyId ? "Kamera Locked" : "Lock Focus Camer"}</span>
              </button>
            )}
          </div>

          {/* Floating instructions explaining Drag Velocity launch */}
          <div className="absolute bottom-4 left-4 z-10 bg-slate-900/80 border border-white/10 backdrop-blur-md px-3 py-2 rounded-xl text-[10px] font-mono text-slate-400 pointer-events-none max-w-xs leading-relaxed">
            🚀 Click and drag from any planet to set an initial velocity vector, then release! Double click is panning. Focus with Right click!
          </div>

          {/* Main Space HTML5 Canvas */}
          <canvas
            ref={canvasRef}
            width={800}
            height={500}
            className="w-full h-[500px] cursor-crosshair"
            onMouseDown={handleCanvasMouseDown}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            onContextMenu={e => e.preventDefault()}
          />
        </div>

        {/* BOTTOM UTILITY PANELS: Saved state export-import, shares, creator tools */}
        <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          
          {/* Creator adding utility body tools */}
          {!challengeMode ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400">Spawn Type:</span>
              <div className="flex bg-slate-950 p-0.5 border border-white/5 rounded-xl gap-0.5">
                {(["Sun", "Terrestrial", "Jovian", "Spacecraft"] as const).map(cls => (
                  <button
                    key={cls}
                    onClick={() => setCreationClass(cls)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all uppercase ${
                      creationClass === cls ? "bg-slate-900 text-indigo-400 border border-indigo-500/20 font-bold" : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
              <button
                onClick={handleAddNewBodyDirectly}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-650/20 hover:bg-indigo-600/30 border border-indigo-500/20 text-indigo-300 rounded-xl font-bold font-mono text-xs transition-all hover:scale-105"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Insta-Spawn</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 font-mono text-xs text-indigo-300">
              <Compass className="w-4 h-4 animate-spin text-indigo-400" />
              <span>Challenge status: Orbiting system active</span>
            </div>
          )}

          {/* Save & share tools */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-slate-300 transition-all font-mono uppercase"
              title="Export complete solar sandbox setup to JSON file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export State</span>
            </button>
            
            <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-slate-300 transition-all cursor-pointer font-mono uppercase">
              <Upload className="w-3.5 h-3.5" />
              <span>Import State</span>
              <input
                type="file"
                accept=".json"
                onChange={handleJSONUpload}
                className="hidden"
              />
            </label>

            <button
              onClick={handleCopyShareLink}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 border rounded-xl text-xs font-bold transition-all font-mono uppercase ${
                copiedLink
                  ? "bg-emerald-600/20 border-emerald-500 text-emerald-300"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/15"
              }`}
              title="Encode current sandbox arrangement into shareable URL link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? "Link Copied!" : "Share Link"}</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
