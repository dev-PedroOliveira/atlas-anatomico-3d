import { resolveDynamicAnatomyEntry } from './zAnatomyCatalog.js';

export const ORGAN_SUBSYSTEMS = [
  { id: 'all', dot: 'bg-zinc-300' },
  { id: 'organ_respiratory', dot: 'bg-sky-400' },
  { id: 'organ_digestive', dot: 'bg-amber-400' },
  { id: 'organ_urinary', dot: 'bg-yellow-300' },
  { id: 'organ_endocrine', dot: 'bg-violet-400' },
  { id: 'organ_reproductive', dot: 'bg-pink-400' },
  { id: 'organ_lymphoid', dot: 'bg-emerald-400' },
];

const SHARED_RESPIRATORY_PARTS = new Set([
  'Nasopharynx',
  'Oropharynx',
  'Laryngopharynx',
]);

export function getOrganSubsystemId(partId) {
  if (!partId) return null;
  return resolveDynamicAnatomyEntry(partId, 'organs')?.group ?? null;
}

export function isOrganPartInSubsystem(partId, activeSubsystem) {
  if (!activeSubsystem || activeSubsystem === 'all') return true;
  if (activeSubsystem === 'organ_respiratory' && partId) {
    const baseId = partId.replace(/\.[lr]$/, '');
    if (SHARED_RESPIRATORY_PARTS.has(baseId)) return true;
  }
  return getOrganSubsystemId(partId) === activeSubsystem;
}
