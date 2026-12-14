export type SimulationPageId =
  | 'vectors'
  | 'projectiles'
  | 'inclines'
  | 'systems'
  | 'circular'
  | 'energy'
  | 'curves'
  | 'momentum'
  | 'rotation'
  | 'inertia';

export type ScopeMode = 'system' | 'bodyA' | 'bodyB';
export type SolutionApproach = 'forces' | 'energy' | 'momentum';
export type CoordinateType = 'cartesian' | 'polar';

export interface CoordinateConfig {
  type: CoordinateType;
  rotationDeg: number; // Axis rotation CCW in degrees (e.g. align with incline)
  flipX: boolean;      // true => +X points left
  flipY: boolean;      // true => +Y points down
  showComponents: boolean; // Decompose FBD force vectors along rotated axes
}

export interface ForceToggles {
  gravity: boolean;
  normal: boolean;
  friction: boolean;
  applied: boolean;
  tension: boolean;
  drag: boolean;
}

export interface Vector2D {
  x: number;
  y: number;
}

export interface ForceVector {
  id: string;
  label: string;
  fx: number; // World X (N)
  fy: number; // World Y (N)
  color: string;
  origin?: Vector2D; // World coordinates where force acts
  category: keyof ForceToggles;
}

export interface EnergySnapshot {
  K_initial: number;
  K: number;
  K_rot?: number;
  U_g: number;
  U_s: number;
  E_mech: number;
  W_applied: number;
  W_nc: number; // Work by non-conservative forces (e.g. friction, drag)
}

export interface FrictionStatus {
  active: boolean;
  regime: 'none' | 'static-held' | 'static-rolling' | 'kinetic-sliding';
  f_s_max: number;
  f_actual: number;
  normal: number;
  note: string;
}

export interface VariableReadout {
  label: string;
  value: string;
  unit?: string;
  highlight?: boolean;
}

export interface SceneBody3D {
  id: string;
  shape: 'box' | 'sphere' | 'cylinder' | 'bar' | 'ramp' | 'spring' | 'loop' | 'ground' | 'wall';
  x: number;
  y: number;
  z?: number;
  w?: number;
  h?: number;
  d?: number;
  radius?: number;
  rotationZ?: number;
  color: string;
  label?: string;
}

export interface SimulationState {
  t: number;
  tMax: number;
  forces: ForceVector[];
  energy: EnergySnapshot;
  friction: FrictionStatus;
  readouts: VariableReadout[];
  stepsTrace: string[]; // Dynamic live 6-step physics trace
  /** Primary body world position (m) for FBD anchoring & trails */
  bodyPos: Vector2D;
  bodyVel: Vector2D;
  bodyAcc: Vector2D;
  trail?: Vector2D[];
  /** Optional secondary body (for connected systems, collisions, moving targets) */
  body2Pos?: Vector2D;
  /** Scene-specific geometry payload for 2D Sketch Canvas & 3D Three.js View */
  sceneData: Record<string, unknown>;
  bodies3D: SceneBody3D[];
}

export interface ParameterDef {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface ProblemPreset {
  id: string;
  title: string;
  source: string; // e.g., "A2 · P7" or "Lab #2" or "Custom"
  description: string;
  params: Record<string, number>;
  defaultCoords?: Partial<CoordinateConfig>;
  defaultForces?: Partial<ForceToggles>;
  defaultScope?: ScopeMode;
  defaultApproach?: SolutionApproach;
  isCustom?: boolean;
}

export interface SimulationModule {
  id: SimulationPageId;
  navLabel: string;
  subtitle: string;
  supportsBodyToggle: boolean;
  supportsApproaches: SolutionApproach[];
  parameters: ParameterDef[];
  presets: ProblemPreset[];
  evaluate: (
    t: number,
    params: Record<string, number>,
    forces: ForceToggles,
    coords: CoordinateConfig,
    scope: ScopeMode,
    approach: SolutionApproach
  ) => SimulationState;
}
