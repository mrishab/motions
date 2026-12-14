import { SimulationModule, SimulationPageId } from '../types/physics';
import { vectorsModule } from './vectors';
import { projectilesModule } from './projectiles';
import { inclinesModule } from './inclines';
import { systemsModule } from './systems';
import { circularModule } from './circular';
import { energyModule } from './energy';
import { curvesModule } from './curves';
import { momentumModule } from './momentum';
import { rotationModule } from './rotation';
import { inertiaModule } from './inertia';

export const SIMULATION_MODULES: SimulationModule[] = [
  vectorsModule,
  projectilesModule,
  inclinesModule,
  systemsModule,
  circularModule,
  energyModule,
  curvesModule,
  momentumModule,
  rotationModule,
  inertiaModule,
];

export const MODULE_MAP: Record<SimulationPageId, SimulationModule> = {
  vectors: vectorsModule,
  projectiles: projectilesModule,
  inclines: inclinesModule,
  systems: systemsModule,
  circular: circularModule,
  energy: energyModule,
  curves: curvesModule,
  momentum: momentumModule,
  rotation: rotationModule,
  inertia: inertiaModule,
};
