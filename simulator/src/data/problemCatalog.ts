import { SimulationPageId } from '../types/physics';

export interface CatalogProblem {
  id: string;
  group: 'Chapter Problems' | 'Assignments & Lab';
  source: string;
  title: string;
  pageId: SimulationPageId;
  mode: number;
  presetId?: string;
}

export const PROBLEM_CATALOG: CatalogProblem[] = [
  {
    "id": "chapter-01-units-vectors-1",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.1 — Minutes to Seconds (`Ch 1, p. 5`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-2",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.2 — Walking Speed Conversion (`Ch 1, p. 6`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-3",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.3 — Gravity in Imperial Units (`Ch 1, p. 6`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-4",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.4 — Scientific Notation (`Ch 1, p. 25`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-5",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.5 — Mass Loss Rate Conversion (`Ch 1, p. 26`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-6",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.6 — Dimensions of $A, B, C$ (`Ch 1, p. 7`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-7",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.7 — Dimensions of $3, 4,$ and $A$ (`Ch 1, pp. 8–9`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-8",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.8 — Speed vs. Velocity Traffic Scenarios (`Ch 1, pp. 11–12`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-9",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.9 — Writing Vectors in Component Notation (`Ch 1, p. 22`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-10",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.10 — Linear Combinations of $\\vec{C}, \\vec{D}, \\vec{E}, \\vec{F}$ (`Ch 1, p. 23`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-11",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.11 — Two-Leg Walk Displacement Direction (`Ch 1, p. 27`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-12",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.12 — Components from Angle CW of $-y$ (`Ch 1, p. 28`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-13",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.13 — CCW Angle from Components (`Ch 1, p. 29`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-14",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.14 — Sum of Three Vectors (`Ch 1, p. 30`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-15",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.15 — Finding Unknown Vector $\\vec{C}$ (`Ch 1, p. 31`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-16",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.16 — 3D Unit Vector Magnitude (`Ch 1, p. 32`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-01-units-vectors-17",
    "group": "Chapter Problems",
    "source": "Chapter 01 Units Vectors",
    "title": "Q1.17 — 2D Linear Combination Magnitude & Angle (`Ch 1, p. 33`)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-1",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.1 — Average Velocity vs. Average Speed (`Ch 2-3, p. 41` / `Worked p. 2–4`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-2",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.2 — Average Speed & Velocity from $x(t)$ Graph (`Ch 2-3, p. 42` / `Worked p. 5`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-3",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.3 — Maximum Dinner Stop Time (`Ch 2-3, p. 43` / `Worked p. 6`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-4",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.4 — Displacement & Distance from $v(t)$ Graph (`Ch 2-3, p. 44` / `Worked p. 7`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-5",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.5 — Calculus Kinematics (`Ch 2-3, p. 45` / `Worked p. 8–9`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-6",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.6 — Quarter-Mile Dragster (`Ch 2-3, pp. 23, 46` / `Worked p. 11`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-7",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.7 — Second-Second Displacement (`Ch 2-3, p. 47` / `Worked p. 13–14`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-8",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.8 — Reaction Time + Braking to Stop Sign (`Ch 2-3, pp. 24, 48` / `Worked p. 15`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-9",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.9 — Foul Ball Straight Up (`Ch 2-3, pp. 25, 49` / `Worked p. 16`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-10",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.10 — Flagpole Height by Timing (`Ch 2-3, p. 50` / `Worked p. 17–18`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-11",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.11 — Distance Between Two Moving Objects (`Ch 2-3, p. 51` / `Worked p. 19`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-12",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.12 — 2D Acceleration Magnitude from $\\vec{r}(t)$ (`Ch 2-3, p. 52` / `Worked p. 20`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-13",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.13 — TV Tube Electron Deflector (`Ch 2-3, p. 53` / `Worked p. 21`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-14",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.14 — Hockey Puck Off Table (`Ch 2-3, pp. 29, 54` / `Worked p. 23–25`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-15",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.15 — Rock Time to Max Height (`Ch 2-3, p. 55` / `Worked p. 26`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-16",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.16 — Hobby Rocket Launch Angle from $H$ and $R$ (`Ch 2-3, p. 56` / `Worked p. 27–28`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-17",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.17 — Ball Thrown from $2.00\\text{ m}$ Height (`Ch 2-3, pp. 30, 57` / `Worked p. 29`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-18",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.18 — Airplane Package Drop (`Ch 2-3, p. 58` / `Worked p. 30–31`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-19",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.19 — Stone Thrown Downward from Cliff (`Ch 2-3, p. 59` / `Worked p. 32–33`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-20",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.20 — Whirling Ball on Cable (`Ch 2-3, pp. 39, 60` / `Worked p. 34`)",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-21",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.21 — Earth-Orbiting Satellite (`Ch 2-3, pp. 38, 61` / `Worked p. 35`)",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "chapter-02-03-kinematics-projectiles-ucm-22",
    "group": "Chapter Problems",
    "source": "Chapter 02 03 Kinematics Projectiles Ucm",
    "title": "Q2.22 — Wind Turbine Blade Tip Fragment (`Ch 2-3, p. 62` / `Worked p. 36–38`)",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-1",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.1 — Extricating an SUV with Three Ropes (`Ch 4-5, p. 17`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-2",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.2 — Porsche vs. VW Beetle at Constant Speed (`Ch 4-5, p. 19`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-3",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.3 — 2D Forces & Displacement (`Ch 4-5, p. 22`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-4",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.4 — Two Ropes Carrying Newton's Painting (`Ch 4-5, p. 26`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-5",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.5 — Rubber-Band $a$-vs-$F$ Graph (`Ch 4-5, pp. 46, 50`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-6",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.6 — Opposing Horizontal Forces on Block (`Ch 4-5, p. 49`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-7",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.7 — Four Cardinal Forces (`Ch 4-5, p. 51`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-8",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.8 — Astronaut Pushing Off ISS (`Ch 4-5, p. 52`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-9",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.9 — Tow-Truck Towing Bus (`Ch 4-5, p. 53`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-10",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.10 — Bullet Reversing Block Velocity (`Ch 4-5, p. 54`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-11",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.11 — Rocket Liftoff Thrust (`Ch 4-5, p. 55`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-12",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.12 — Two Forces on $55\\text{ kg}$ Object (`Ch 4-5, p. 56`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-13",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.13 — Net Force from $a_x(t)$ Graph (`Ch 4-5, p. 58`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-14",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.14 — Box of Bananas Static vs. Kinetic Friction (`Ch 4-5, pp. 27–29`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-15",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.15 — Student on Bathroom Scale in Elevator (`Ch 4-5, p. 34`)",
    "pageId": "systems",
    "mode": 2
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-16",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.16 — Elevator Scale Reading $400\\text{ N}$ (`Ch 4-5, p. 57`)",
    "pageId": "systems",
    "mode": 2
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-17",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.17 — Box Riding in Accelerating Wagon (`Ch 4-5, p. 61`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-18",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.18 — Optimal Pulling Angle for Max Acceleration (`Ch 4-5, p. 62`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-19",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.19 — Three Boxes in Contact (`Ch 4-5, p. 43`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-20",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.20 — Three-Mass Pulley with Measured Tension (`Ch 4-5, p. 44`)",
    "pageId": "systems",
    "mode": 1
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-21",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.21 — Two Blocks on $30^\\circ$ Incline + Hanging $9.0\\text{ kg}$ (`Ch 4-5, p. 45`)",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-22",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.22 — Atwood Machine Falling $1.0\\text{ m}$ in $0.90\\text{ s}$ (`Ch 4-5, p. 59`)",
    "pageId": "systems",
    "mode": 1
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-23",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.23 — Child on Frictionless $15^\\circ$ Slope (`Ch 4-5, p. 60`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-24",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.24 — Stacked Blocks with Wall Rope & Pulley (`Ch 4-5, p. 63`)",
    "pageId": "systems",
    "mode": 3
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-25",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.25 — Block Pressed Against Rough Vertical Wall (`Ch 4-5, p. 64`)",
    "pageId": "systems",
    "mode": 3
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-26",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.26 — Vertical Loop Apparent Weight & Black Hole Orbit (`Ch 4-5, pp. 36–39`)",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-27",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.27 — Sphere on Two Rotating Wires (`Ch 4-5, pp. 47, 65`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-28",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.28 — Terminal Speed with Linear + Quadratic Drag (`Ch 4-5, p. 42`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-29",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.29 — Linear Drag Force Below Terminal Speed (`Ch 4-5, p. 66`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-04-05-newtons-laws-friction-drag-30",
    "group": "Chapter Problems",
    "source": "Chapter 04 05 Newtons Laws Friction Drag",
    "title": "Q4.30 — Two Tugboats Pulling Ship at Constant Velocity (`Ch 4-5, p. 67`)",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "chapter-06-07-work-energy-power-1",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.1 — Work from a Force vs. Position Graph (`Chapter_6-7 p.9`, `Worked p.3`)",
    "pageId": "curves",
    "mode": 1,
    "presetId": "ch6-q1"
  },
  {
    "id": "chapter-06-07-work-energy-power-2",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.2 — Steve Pushing Stalled Cars (`Chapter_6-7 p.10`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-3",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.3 — Tractor Pulling a Sled (`Chapter_6-7 p.12`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-4",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.4 — Pile Driver Hammerhead (`Chapter_6-7 p.17`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-5",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.5 — Bathroom Scale Spring (`Chapter_6-7 p.20`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-6",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.6 — Air-Track Glider Attached to a Spring (`Chapter_6-7 p.21`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-7",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.7 — Airbus A380 Jet Engines (`Chapter_6-7 p.24`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-8",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.8 — Runner Climbing Willis Tower (`Chapter_6-7 p.25`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-9",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.9 — Throwing a Baseball Straight Up (`Chapter_6-7 p.31`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-10",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.10 — Throckmorton on a Quarter-Circle Skate Ramp (`Chapter_6-7 p.32`)",
    "pageId": "circular",
    "mode": 3,
    "presetId": "ch6-q10"
  },
  {
    "id": "chapter-06-07-work-energy-power-11",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.11 — Crate Sliding Up and Back Down a Rough Ramp (`Chapter_6-7 p.33`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-12",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.12 — Falling Elevator Cushioning Spring (`Chapter_6-7 p.34`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-13",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.13 — Force from a 2D Potential Energy Function (`Chapter_6-7 p.36`)",
    "pageId": "curves",
    "mode": 0,
    "presetId": "ch6-q36"
  },
  {
    "id": "chapter-06-07-work-energy-power-14",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.14 — Three Forces on a Frictionless Incline (`Chapter_6-7 p.38`, `Worked p.2`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-15",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.15 — Work by Gravity on a 700-kg Crate (`Worked p.4`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-16",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.16 — Dot Product Work (`Worked p.5`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-17",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.17 — Spring Pulling an Accelerating Mass (`Chapter_6-7 p.39`, `Worked p.6`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-18",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.18 — Two Blocks & Two Springs in Uniform Circular Motion (`Chapter_6-7 p.40`, `Worked p.7–8`)",
    "pageId": "circular",
    "mode": 4,
    "presetId": "ch6-q18"
  },
  {
    "id": "chapter-06-07-work-energy-power-19",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.19 — Tiring Person Variable Force (`Chapter_6-7 p.41`, `Worked p.9`)",
    "pageId": "curves",
    "mode": 1,
    "presetId": "ch6-q1"
  },
  {
    "id": "chapter-06-07-work-energy-power-20",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.20 — Work to Stretch a Spring (`Chapter_6-7 p.42`, `Worked p.10`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-21",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.21 — Cube Between Two Pre-Stretched Springs (`Chapter_6-7 p.43`, `Worked p.11`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-22",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.22 — Coefficient of Restitution & KE Loss (`Chapter_6-7 p.44`, `Worked p.12`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-23",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.23 — Sliding Box Coming to Rest (`Chapter_6-7 p.45`, `Worked p.15`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-24",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.24 — Connected Equal Masses on a Rough Incline (`Chapter_6-7 p.46`, `Worked p.29–30`)",
    "pageId": "systems",
    "mode": 4,
    "presetId": "ch6-q24"
  },
  {
    "id": "chapter-06-07-work-energy-power-25",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.25 — Vertical Spring Pulled Below Equilibrium (`Chapter_6-7 p.47`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-26",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.26 — Work by Friction on a 900-kg Crate (`Worked p.14`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-27",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.27 — Power Running Up a Hillside (`Chapter_6-7 p.48`, `Worked p.16`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-28",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.28 — Stereo Electricity Cost (`Chapter_6-7 p.49`, `Worked p.17`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-29",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.29 — Instantaneous Power from $W(t)$ (`Chapter_6-7 p.50`, `Worked p.18`)",
    "pageId": "curves",
    "mode": 2,
    "presetId": "ch6-q29"
  },
  {
    "id": "chapter-06-07-work-energy-power-30",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.30 — Pulling Sister on a Swing (`Chapter_6-7 p.51`, `Worked p.13`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-31",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.31 — Athlete Stretching a Spring (`Chapter_6-7 p.52`, `Worked p.21`)",
    "pageId": "curves",
    "mode": 0
  },
  {
    "id": "chapter-06-07-work-energy-power-32",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.32 — Roller Coaster A–B–C (`Chapter_6-7 p.53`, `Worked p.19`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-33",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.33 — Reading a Potential Energy Curve (`Chapter_6-7 p.54`, `Worked p.20`)",
    "pageId": "curves",
    "mode": 0,
    "presetId": "ch6-q36"
  },
  {
    "id": "chapter-06-07-work-energy-power-34",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.34 — Swinging Rod & Ball Tension at Bottom (`Chapter_6-7 p.55`, `Worked p.22`)",
    "pageId": "circular",
    "mode": 1,
    "presetId": "ch6-q34"
  },
  {
    "id": "chapter-06-07-work-energy-power-35",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.35 — Toy Car Leaving a Vertical Loop (`Chapter_6-7 p.56`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-36",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.36 — Equilibrium Points of Cubic $U(x)$ (`Chapter_6-7 p.57`, `Worked p.23`)",
    "pageId": "curves",
    "mode": 0,
    "presetId": "ch6-q36"
  },
  {
    "id": "chapter-06-07-work-energy-power-37",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.37 — Equilibrium Points of Polynomial $U(x)$ (`Chapter_6-7 p.58`, `Worked p.24`)",
    "pageId": "curves",
    "mode": 0,
    "presetId": "ch6-q36"
  },
  {
    "id": "chapter-06-07-work-energy-power-38",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.38 — Box Sliding on Rough Floor into a Spring (`Chapter_6-7 p.59`, `Worked p.25`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-39",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.39 — Spring + Frictionless Ramp (`Chapter_6-7 p.60`, `Worked p.26`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-40",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.40 — Stunt Car Side Wall Force in a Loop (`Chapter_6-7 p.61`, `Worked p.27`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-06-07-work-energy-power-41",
    "group": "Chapter Problems",
    "source": "Chapter 06 07 Work Energy Power",
    "title": "Q6.41 — Skier Down a $20^\\circ$ Hill with Friction (`Chapter_6-7 p.62`, `Worked p.28`)",
    "pageId": "curves",
    "mode": 2
  },
  {
    "id": "chapter-08-momentum-collisions-com-1",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.1 — Time-Varying Impulse on a Stationary Mass (`p.2`)",
    "pageId": "curves",
    "mode": 2,
    "presetId": "ch8-q1"
  },
  {
    "id": "chapter-08-momentum-collisions-com-2",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.2 — 2D Elastic Cue Ball Collision (`p.3–4`)",
    "pageId": "momentum",
    "mode": 4,
    "presetId": "ch8-q2"
  },
  {
    "id": "chapter-08-momentum-collisions-com-3",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.3 — 2D Completely Inelastic Intersection Collision (`p.5–6`)",
    "pageId": "momentum",
    "mode": 3,
    "presetId": "ch8-q3"
  },
  {
    "id": "chapter-08-momentum-collisions-com-4",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.4 — Ballistic Spring Collision (`p.7`)",
    "pageId": "momentum",
    "mode": 6,
    "presetId": "ch8-q4"
  },
  {
    "id": "chapter-08-momentum-collisions-com-5",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.5 — 2D Explosion of a Moving Toy Bomb (`p.8–9`)",
    "pageId": "momentum",
    "mode": 5,
    "presetId": "ch8-q5"
  },
  {
    "id": "chapter-08-momentum-collisions-com-6",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.6 — Center of Mass of a Right-Triangle Wire (`p.10`)",
    "pageId": "inertia",
    "mode": 0,
    "presetId": "ch8-q6"
  },
  {
    "id": "chapter-08-momentum-collisions-com-7",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.7 — Center of Mass of Four Point Masses (`p.11`)",
    "pageId": "inertia",
    "mode": 0,
    "presetId": "ch8-q6"
  },
  {
    "id": "chapter-08-momentum-collisions-com-8",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.8 — Impulse of a Rebounding Ball (`p.12`)",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "chapter-08-momentum-collisions-com-9",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.9 — Equal-Mass Car & Truck Intersection Crash (`p.13`)",
    "pageId": "momentum",
    "mode": 3,
    "presetId": "ch8-q3"
  },
  {
    "id": "chapter-08-momentum-collisions-com-10",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.10 — Impossible Collision Consistency Check (`p.14`)",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "chapter-08-momentum-collisions-com-11",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.11 — Bent Uniform Wire Center of Mass (`p.15–16`)",
    "pageId": "inertia",
    "mode": 0,
    "presetId": "ch8-q6"
  },
  {
    "id": "chapter-08-momentum-collisions-com-12",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.12 — Center-of-Mass Velocity of Two Gliders (`p.17`)",
    "pageId": "inertia",
    "mode": 0,
    "presetId": "ch8-q6"
  },
  {
    "id": "chapter-08-momentum-collisions-com-13",
    "group": "Chapter Problems",
    "source": "Chapter 08 Momentum Collisions Com",
    "title": "Q8.13 — Elastic Collision into a Hanging Pendulum (`p.18`, Ex 8.83)",
    "pageId": "momentum",
    "mode": 7,
    "presetId": "ch8-q13"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-1",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.1 — Ultracentrifuge Spin-Up (`Ch 9 p.2`)",
    "pageId": "rotation",
    "mode": 3,
    "presetId": "ch9-q10"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-2",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.2 — Rolling Ball Second Revolution Time (`Ch 9 p.3`)",
    "pageId": "rotation",
    "mode": 4
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-3",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.3 — Equilateral Triangle Wire Moment of Inertia (`Ch 9 p.4`)",
    "pageId": "inertia",
    "mode": 1,
    "presetId": "ch9-q3"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-4",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.4 — Barbell Moment of Inertia (`Ch 9 p.5`)",
    "pageId": "inertia",
    "mode": 1,
    "presetId": "ch9-q3"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-5",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.5 — Flywheel-Powered Car (`Ch 9 p.6`)",
    "pageId": "rotation",
    "mode": 3,
    "presetId": "ch9-q10"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-6",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.6 — Grinding Wheel Deceleration (`Ch 9 p.7`)",
    "pageId": "rotation",
    "mode": 3,
    "presetId": "ch9-q10"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-7",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.7 — Time for One Revolution (`Ch 9 p.8`)",
    "pageId": "rotation",
    "mode": 4
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-8",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.8 — Meter Stick Shifted Pivot Ratio (`Ch 9 p.9`)",
    "pageId": "inertia",
    "mode": 1,
    "presetId": "ch9-q3"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-9",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.9 — Two-Mass Light Rod Rotating (`Ch 9 p.10`)",
    "pageId": "inertia",
    "mode": 1,
    "presetId": "ch9-q3"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-10",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q9.10 — Flywheel Disk Mass from Work Done (`Ch 9 p.11`)",
    "pageId": "rotation",
    "mode": 3,
    "presetId": "ch9-q10"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-11",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.1 — Net Torque on a Triangular Plate (`Ch 10 p.2`)",
    "pageId": "rotation",
    "mode": 5,
    "presetId": "ch10-q1"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-12",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.2 — Friction Torque Stopping an Apparatus (`Ch 10 p.3`)",
    "pageId": "rotation",
    "mode": 4
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-13",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.3 — Falling Hinged Uniform Rod (`Ch 10 p.4`)",
    "pageId": "rotation",
    "mode": 1,
    "presetId": "ch10-q3"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-14",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.4 — Torque Stopping a Spinning Solid Sphere (`Ch 10 p.5`)",
    "pageId": "rotation",
    "mode": 3,
    "presetId": "ch9-q10"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-15",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.5 — Solid Sphere Rolling Down a Ramp (`Ch 10 p.6–8`)",
    "pageId": "rotation",
    "mode": 0,
    "presetId": "ch10-q5"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-16",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.6 — Clay Dropped onto a Potter's Wheel (`Ch 10 p.9–10`)",
    "pageId": "rotation",
    "mode": 4,
    "presetId": "ch10-q6"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-17",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.7 — Hollow Cylinder Dropped onto a Spinning Disk (`Ch 10 p.11–12`)",
    "pageId": "rotation",
    "mode": 4,
    "presetId": "ch10-q6"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-18",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.8 — 3D Torque Cross Product (`Ch 10 p.13`)",
    "pageId": "rotation",
    "mode": 4
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-19",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.9 — Solid Sphere Rolling Up a Ramp (`Ch 10 p.14`)",
    "pageId": "rotation",
    "mode": 4
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-20",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.10 — Solid Disk Rolling Down a Ramp (`Ch 10 p.15`)",
    "pageId": "rotation",
    "mode": 0,
    "presetId": "ch10-q5"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-21",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.11 — Bicycle Wheel Angular Momentum Direction (`Ch 10 p.16`)",
    "pageId": "rotation",
    "mode": 3,
    "presetId": "ch9-q10"
  },
  {
    "id": "chapter-09-10-rotation-torque-angular-momentum-22",
    "group": "Chapter Problems",
    "source": "Chapter 09 10 Rotation Torque Angular Momentum",
    "title": "Q10.12 — People Stepping onto a Merry-Go-Round (`Ch 10 p.17`)",
    "pageId": "rotation",
    "mode": 4,
    "presetId": "ch10-q6"
  },
  {
    "id": "assignment-1-vectors-units-density-1",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Shared Figure & Constraints",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-2",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 1 — P1(a): Magnitude of $\\vec{A} + \\vec{B}$",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-3",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 2 — P1(b): Direction of $\\vec{A} + \\vec{B}$",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-4",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 3 — P1(c): Magnitude of $\\vec{A} - \\vec{B}$",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-5",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 4 — P1(d): Direction of $\\vec{A} - \\vec{B}$",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-6",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 5 — P1(e): Magnitude of $-\\vec{A} - \\vec{B}$",
    "pageId": "vectors",
    "mode": 2
  },
  {
    "id": "assignment-1-vectors-units-density-7",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 6 — Neptunium-237 Sphere Radius",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-8",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 7 — P3(a): Annual Air Volume Breathed",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-9",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 8 — P3(b): Diameter of Spherical Space Station",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-10",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Reference Constants (Standard Textbook Values)",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-11",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 9 — P4(a): Average Density of Earth",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-12",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 10 — P4(b): White Dwarf Density",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-13",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 11 — P4(c): Neutron Star Density",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-1-vectors-units-density-14",
    "group": "Assignments & Lab",
    "source": "Assignment 1 Vectors Units Density",
    "title": "Question 12 — Magnitude of Equal Traction Pulls",
    "pageId": "vectors",
    "mode": 1
  },
  {
    "id": "assignment-2-kinematics-projectiles-1",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 1 — Hope to Vancouver Highway Trip",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-2",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Shared Constraints",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-3",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 2 — Initial Launch Speed",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-4",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 3 — Maximum Height Above Original Point",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-5",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Shared Constraints",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-6",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 4 — Position at $t = 0.365\\text{ s}$",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-7",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 5 — Magnitude of Velocity at $t = 0.365\\text{ s}$",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-8",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 6 — Gazelle Total Displacement ($0$ to $12.0\\text{ s}$)",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-2-kinematics-projectiles-9",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 7 — Required Distance $D$ from Dock",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-10",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 8 — Horizontal Impact Distance of Snowball",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-2-kinematics-projectiles-11",
    "group": "Assignments & Lab",
    "source": "Assignment 2 Kinematics Projectiles",
    "title": "Question 9 — Minimum Takeoff Speed to Clear River",
    "pageId": "projectiles",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-1",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 1 — Tractor-Trailer Action-Reaction Pair",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-2",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 2 — Slope of Weight vs. Mass Graph",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-3",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 3 — Block Pushed Against a Vertical Wall",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-4",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 4 — Tension Between Two Connected Horizontal Blocks",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-5",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 5 — Pushing a Lawn Mower at Constant Speed",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-6",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 6 — Weight Suspended from Symmetric V-Shaped String",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-7",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 7 — Net Force on a Projectile in Flight",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-8",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 8 — Comparing Atwood Machine Accelerations",
    "pageId": "systems",
    "mode": 1
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-9",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 9 — Horizontal Circular Motion Tension",
    "pageId": "circular",
    "mode": 0
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-10",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 10 — Spring Balance Readings in an Upward-Moving Elevator",
    "pageId": "systems",
    "mode": 2
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-11",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 11 — Weightlessness on Hilly Terrain",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-12",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 12 — Skydiver at Terminal Velocity (Before vs. After Parachute)",
    "pageId": "vectors",
    "mode": 2
  },
  {
    "id": "assignment-3a-newtons-laws-conceptual-13",
    "group": "Assignments & Lab",
    "source": "Assignment 3A Newtons Laws Conceptual",
    "title": "Question 13 — Acceleration from a Linear Force–Time Graph",
    "pageId": "systems",
    "mode": 0
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-1",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 1 — Scale Reading in an Accelerating Elevator",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-2",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 2 — String Tension Holding a Package in the Elevator",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-3",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 3 — Uniform Deceleration on Rough Ice",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-4",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Shared Constraints",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-5",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 4 — Maximum Net Force on the Cat",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-6",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 5 — Net Force at $t = 8.5\\text{ s}$",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-7",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 6 — Force of Box A on Box B",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-8",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Shared Constraints",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-9",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 7 — Acceleration at $t = 4.00\\text{ s}$",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-10",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 8 — Thrust Force at $t = 4.00\\text{ s}$",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-11",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Shared Constraints",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-12",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 9 — Normal Force at Bottom (Point A)",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-13",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 10 — Normal Force at Top (Point B)",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-14",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 11 — Tension in Vertical Cable B",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-15",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Shared Geometry & Constraints",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-16",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 12 — Tension in the Lower Cord ($T_2$)",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-3b-dynamics-circular-motion-17",
    "group": "Assignments & Lab",
    "source": "Assignment 3B Dynamics Circular Motion",
    "title": "Question 13 — Rotational Speed in Revolutions per Minute (rpm)",
    "pageId": "circular",
    "mode": 2
  },
  {
    "id": "assignment-4a-work-energy-springs-1",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Shared Graph & Constraints",
    "pageId": "curves",
    "mode": 1
  },
  {
    "id": "assignment-4a-work-energy-springs-2",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 1 — Work from $x = 0$ to $x = 3.0\\text{ m}$",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-3",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 2 — Work from $x = 3.0\\text{ m}$ to $x = 4.0\\text{ m}$",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-4",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 3 — Work from $x = 4.0\\text{ m}$ to $x = 7.0\\text{ m}$",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-5",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 4 — Work from $x = 0$ to $x = 7.0\\text{ m}$",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-6",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 5 — Work from $x = 7.0\\text{ m}$ to $x = 2.0\\text{ m}$ (Reverse Direction)",
    "pageId": "curves",
    "mode": 1
  },
  {
    "id": "assignment-4a-work-energy-springs-7",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Shared Constraints",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-8",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 6 — Work Done by Friction",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-9",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 7 — Work Done by Gravity",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-10",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 8 — Work Done by the Normal Force",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-11",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 9 — Total Work Done on the Package",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-12",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 10 — Final Speed at Bottom of Ramp",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-13",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 11 — Total Stopping Distance",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-14",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Shared Constraints",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-15",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 12 — Maximum Compression for $v_0 = 6.00\\text{ m/s}$",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4a-work-energy-springs-16",
    "group": "Assignments & Lab",
    "source": "Assignment 4A Work Energy Springs",
    "title": "Question 13 — Maximum Speed $v_0$ for $x_{\\max} \\le 0.500\\text{ m}$",
    "pageId": "energy",
    "mode": 0
  },
  {
    "id": "assignment-4b-conservation-of-energy-1",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Shared Constraints & Geometry",
    "pageId": "energy",
    "mode": 2
  },
  {
    "id": "assignment-4b-conservation-of-energy-2",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Question 1 — Speed at Point B",
    "pageId": "energy",
    "mode": 1
  },
  {
    "id": "assignment-4b-conservation-of-energy-3",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Question 2 — Normal Force Pressed Against Track at Point B",
    "pageId": "energy",
    "mode": 2
  },
  {
    "id": "assignment-4b-conservation-of-energy-4",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Question 3 — Force Between Two Hydrogen Atoms",
    "pageId": "curves",
    "mode": 0
  },
  {
    "id": "assignment-4b-conservation-of-energy-5",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Question 4 — Starting Distance Along Ramp",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "assignment-4b-conservation-of-energy-6",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Shared Constraints",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "assignment-4b-conservation-of-energy-7",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Question 5 — Q4(a): Coefficient of Kinetic Friction on Horizontal Surface",
    "pageId": "inclines",
    "mode": 0
  },
  {
    "id": "assignment-4b-conservation-of-energy-8",
    "group": "Assignments & Lab",
    "source": "Assignment 4B Conservation Of Energy",
    "title": "Question 6 — Work Done by Friction Along Circular Arc A to B",
    "pageId": "circular",
    "mode": 1
  },
  {
    "id": "assignment-5-impulse-momentum-1",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Shared Constraints",
    "pageId": "momentum",
    "mode": 1
  },
  {
    "id": "assignment-5-impulse-momentum-2",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 1 — $x$-Component of Average Force",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-3",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 2 — $y$-Component of Average Force",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-4",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Shared Constraints",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-5",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 3 — Initial Kinetic Energy of Bullet",
    "pageId": "momentum",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-6",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 4 — Kinetic Energy Immediately After Embedding",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-7",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 5 — Vertical Height Risen by Pendulum",
    "pageId": "momentum",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-8",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Shared Constraints",
    "pageId": "momentum",
    "mode": 1
  },
  {
    "id": "assignment-5-impulse-momentum-9",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 6 — $x$-Component of Impulse",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-10",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 7 — $y$-Component of Impulse",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-11",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 8 — $x$-Component of Final Velocity",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-12",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 9 — $y$-Component of Final Velocity",
    "pageId": "inertia",
    "mode": 0
  },
  {
    "id": "assignment-5-impulse-momentum-13",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Shared Constraints",
    "pageId": "momentum",
    "mode": 1
  },
  {
    "id": "assignment-5-impulse-momentum-14",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 10 — Impulse Applied from $t = 0$ to $4.50\\text{ s}$",
    "pageId": "momentum",
    "mode": 1
  },
  {
    "id": "assignment-5-impulse-momentum-15",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 11 — Speed of Car at $t = 4.50\\text{ s}$",
    "pageId": "momentum",
    "mode": 3
  },
  {
    "id": "assignment-5-impulse-momentum-16",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 12 — Braking Time to Stop (Constraint: Use Kinematics)",
    "pageId": "momentum",
    "mode": 1
  },
  {
    "id": "assignment-5-impulse-momentum-17",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 13 — Work Done by Braking Force (Constraint: Use Energy)",
    "pageId": "momentum",
    "mode": 1
  },
  {
    "id": "assignment-5-impulse-momentum-18",
    "group": "Assignments & Lab",
    "source": "Assignment 5 Impulse Momentum",
    "title": "Question 14 — Stopping Distance (Constraint: Use Energy or Kinematics)",
    "pageId": "momentum",
    "mode": 1
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-1",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Shared Constraints",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-2",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 1 — Angular Speed When Power Returns",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-3",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 2 — Total Time to Stop (If Power Stayed Off)",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-4",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 3 — Total Revolutions Until Stop",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-5",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 4 — Required Radius of Centrifuge",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-6",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Shared Constraints",
    "pageId": "rotation",
    "mode": 1
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-7",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 5 — Rotational Kinetic Energy",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-8",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 6 — New Angular Speed at 75% Mass (Same Size & KE)",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-9",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Shared Constraints",
    "pageId": "rotation",
    "mode": 4
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-10",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 7 — Change in Gravitational Potential Energy",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-11",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 8 — Angular Speed at Vertical Position",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-6-rotational-kinematics-energy-12",
    "group": "Assignments & Lab",
    "source": "Assignment 6 Rotational Kinematics Energy",
    "title": "Question 9 — Linear Speed of the Opposite End",
    "pageId": "rotation",
    "mode": 3
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-1",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Question 1 — Net Torque About Center $O$",
    "pageId": "rotation",
    "mode": 5
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-2",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Question 2 — Required Constant Torque",
    "pageId": "rotation",
    "mode": 0
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-3",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Shared Constraints",
    "pageId": "rotation",
    "mode": 0
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-4",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Question 3 — Acceleration of Center of Mass",
    "pageId": "rotation",
    "mode": 0
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-5",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Question 4 — Minimum Coefficient of Static Friction to Prevent Slipping",
    "pageId": "rotation",
    "mode": 0
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-6",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Question 5 — Torque Developed by Motor",
    "pageId": "rotation",
    "mode": 0
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-7",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Shared Constraints",
    "pageId": "inertia",
    "mode": 1
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-8",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Question 6 — Initial Angular Acceleration Magnitude",
    "pageId": "rotation",
    "mode": 0
  },
  {
    "id": "assignment-7-torque-rolling-rotational-dynamics-9",
    "group": "Assignments & Lab",
    "source": "Assignment 7 Torque Rolling Rotational Dynamics",
    "title": "Question 7 — Angular Velocity Swinging Through Vertical",
    "pageId": "rotation",
    "mode": 0
  }
];
