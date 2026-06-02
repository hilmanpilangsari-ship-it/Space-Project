export interface CelestialBody {
  id: string;
  name: string;
  x: number; // orbital coordinate X
  y: number; // orbital coordinate Y
  vx: number; // velocity coordinate X
  vy: number; // velocity coordinate Y
  mass: number; // physical mass
  radius: number; // visual scale radius
  color: string; // hex or CSS color
  glowColor: string; // glowing visual effect
  isFixed?: boolean; // central stars/attractors that do not move
  classification: "Sun" | "Terrestrial" | "Jovian" | "Satellite" | "Spacecraft" | "White Dwarf";
  trail: { x: number; y: number }[]; // coordinates history for paths
  isDead?: boolean; // tracking flag for collision cleanup
}

export type CollisionMode = "merge" | "bounce" | "explode";
export type ScaleMode = "exaggerated" | "true";

export interface SimulatorOptions {
  G: number; // Gravitational Constant
  collisionMode: CollisionMode;
  scaleMode: ScaleMode;
  showGrid: boolean;
  showTrails: boolean;
  lockCameraId: string | null; // ID of celestial object camera is locked onto
  cinematicMode: boolean; // slowly rotates camera
}

export interface KeplerMetrics {
  semiMajorAxis: number; // a
  eccentricity: number; // e
  orbitType: "Circular" | "Elliptical" | "Parabolic" | "Hyperbolic" | "Unknown";
  apoapsis: number;
  periapsis: number;
}

export interface EnergyMetrics {
  kinetic: number; // Ek
  potential: number; // Ep
  total: number; // Et
}

export interface DebrisParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  radius: number;
  life: number; // alpha opacity countdown
  maxLife: number;
}

export interface Challenge {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  hint: string;
  type: "stabilize" | "slingshot";
  targetScore: number;
  setup: (canvasWidth: number, canvasHeight: number) => {
    bodies: CelestialBody[];
    instruction: string;
  };
  checkStatus: (bodies: CelestialBody[], timeElapsed: number) => "success" | "failure" | "running";
}
