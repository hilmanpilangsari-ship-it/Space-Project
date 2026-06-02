import { Challenge, CelestialBody } from "../types";

export const challenges: Challenge[] = [
  {
    id: "stabilize",
    title: "Project Orbit Stabilizer 🛰️",
    subtitle: "Establish a stable, closed planetary orbit",
    description: "Launch a probe next to a major stellar attractor. If your velocity is too low, the probe is consumed. If too high, it escapes into the dark void. Find the optimal velocity vector!",
    hint: "Hint: For a circular orbit, the centripetal velocity is v = sqrt(G * M / r). Start with a velocity directed horizontally!",
    type: "stabilize",
    targetScore: 10, // seconds to survive
    setup: (w: number, h: number) => {
      const cx = w / 2;
      const cy = h / 2;
      const star: CelestialBody = {
        id: "target-sun",
        name: "Astra Prime (Star)",
        x: cx,
        y: cy,
        vx: 0,
        vy: 0,
        mass: 35000,
        radius: 28,
        color: "#f59e0b",
        glowColor: "rgba(245, 158, 11, 0.4)",
        isFixed: true,
        classification: "Sun",
        trail: [],
      };

      const explorer: CelestialBody = {
        id: "explorer-probe",
        name: "Chronos Probe",
        x: cx,
        y: cy - 140,
        vx: 0, // setup initially with zero so user must drag/configure
        vy: 0,
        mass: 10,
        radius: 10,
        color: "#38bdf8",
        glowColor: "rgba(56, 189, 248, 0.3)",
        classification: "Satellite",
        trail: [],
      };

      return {
        bodies: [star, explorer],
        instruction: "Drag the vector handle on Chronos Probe to choose initial velocity, then click Launch. Sustain orbit for 10 seconds!"
      };
    },
    checkStatus: (bodies: CelestialBody[], timeElapsed: number) => {
      const probe = bodies.find(b => b.id === "explorer-probe");
      const sun = bodies.find(b => b.id === "target-sun");

      if (!probe || !sun || probe.isDead || sun.isDead) {
        return "failure";
      }

      const dx = probe.x - sun.x;
      const dy = probe.y - sun.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Crushed into the sun
      if (dist < sun.radius + probe.radius + 2) {
        return "failure";
      }

      // Escaped standard bounding region
      if (dist > 750) {
        return "failure";
      }

      // Survived sufficient time in orbit
      if (timeElapsed >= 10) {
        return "success";
      }

      return "running";
    }
  },
  {
    id: "slingshot",
    title: "Gravity Slingshot Mastery ☄️",
    subtitle: "Navigate through two giants to reach deep space",
    description: "Launch a voyager spacecraft from base. Use the gravitational attraction of a binary massive planetary cluster to gain a substantial speed assist (slingshot) and reach the deep space destination capsule without hitting any celestial bodies!",
    hint: "Hint: Steer very close to the massive planetary bodies without colliding. Gravity will wrap your trajectory and catapult you!",
    type: "slingshot",
    targetScore: 1, // reach destination
    setup: (w: number, h: number) => {
      const cx = w / 2;
      const cy = h / 2;

      // Sun located slightly aside
      const sun: CelestialBody = {
        id: "binary-alpha",
        name: "Giant Jupiter A",
        x: cx - 120,
        y: cy - 60,
        vx: 0,
        vy: 0.1, // slowly moves or stationary
        mass: 22000,
        radius: 24,
        color: "#f97316",
        glowColor: "rgba(249, 115, 22, 0.3)",
        isFixed: true,
        classification: "Jovian",
        trail: [],
      };

      const planetB: CelestialBody = {
        id: "binary-beta",
        name: "Giant Jupiter B",
        x: cx + 120,
        y: cy + 40,
        vx: 0,
        vy: -0.1,
        mass: 26000,
        radius: 26,
        color: "#a855f7",
        glowColor: "rgba(168, 85, 247, 0.3)",
        isFixed: true,
        classification: "Jovian",
        trail: [],
      };

      const voyager: CelestialBody = {
        id: "explorer-probe",
        name: "Voyager III",
        x: cx - 220,
        y: cy + 180,
        vx: 0,
        vy: 0,
        mass: 2,
        radius: 8,
        color: "#22c55e",
        glowColor: "rgba(34, 197, 94, 0.4)",
        classification: "Spacecraft",
        trail: [],
      };

      // Destination portal marker represented as a non-gravity static body
      const targetPortal: CelestialBody = {
        id: "target-destination",
        name: "Deep Space Node (Target)",
        x: cx + 220,
        y: cy - 160,
        vx: 0,
        vy: 0,
        mass: 0, // No gravitational impact
        radius: 16,
        color: "#e11d48",
        glowColor: "rgba(225, 29, 72, 0.6)",
        isFixed: true,
        classification: "White Dwarf", // Use star style as beacon
        trail: [],
      };

      return {
        bodies: [sun, planetB, voyager, targetPortal],
        instruction: "Position the launch vector on Voyager III. Curve your trajectory close to both planets to swing directly into the red Deep Space Node!"
      };
    },
    checkStatus: (bodies: CelestialBody[]) => {
      const voyager = bodies.find(b => b.id === "explorer-probe");
      const target = bodies.find(b => b.id === "target-destination");

      if (!voyager || voyager.isDead) {
        return "failure";
      }

      if (!target) {
        return "failure";
      }

      // Check distance to target portal
      const dxSq = voyager.x - target.x;
      const dySq = voyager.y - target.y;
      const dist = Math.sqrt(dxSq * dxSq + dySq * dySq);

      if (dist < target.radius + voyager.radius + 4) {
        return "success";
      }

      // If voyager leaves constraints without reaching portal, it's a failure
      if (voyager.x < 0 || voyager.x > 800 || voyager.y < 0 || voyager.y > 600) {
        return "failure";
      }

      return "running";
    }
  }
];
