import assert from 'node:assert/strict';
import test from 'node:test';
import { ORGAN_ENTRIES } from '../src/data/organNamesPt.js';
import { getOrganSubsystemCamera } from '../src/utils/camera.js';
import {
  getOrganSubsystemId,
  isOrganPartInSubsystem,
  ORGAN_SUBSYSTEMS,
} from '../src/utils/organSubsystems.js';

test('todos os 6 grupos de ORGAN_ENTRIES existem em ORGAN_SUBSYSTEMS (zero estruturas órfãs)', () => {
  const subsystemIds = new Set(ORGAN_SUBSYSTEMS.map((s) => s.id));
  const organGroups = new Set();

  for (const [partId, entry] of Object.entries(ORGAN_ENTRIES)) {
    assert.ok(entry.group, `${partId} deve ter group definido em ORGAN_ENTRIES`);
    organGroups.add(entry.group);
    assert.equal(
      subsystemIds.has(entry.group),
      true,
      `Grupo "${entry.group}" de "${partId}" ausente em ORGAN_SUBSYSTEMS`,
    );
    assert.equal(getOrganSubsystemId(partId), entry.group);
  }

  assert.equal(organGroups.size, 6);
});

test('isOrganPartInSubsystem funciona para "all" e para exemplos reais com e sem sufixo .l/.r', () => {
  const cases = [
    ['Superior lobe of right lung', 'organ_respiratory'],
    ['Stomach', 'organ_digestive'],
    ['Kidney.l', 'organ_urinary'],
    ['Kidney.r', 'organ_urinary'],
    ['Thyroid gland', 'organ_endocrine'],
    ['Spleen', 'organ_lymphoid'],
  ];

  for (const [partId, expectedGroup] of cases) {
    assert.equal(isOrganPartInSubsystem(partId, 'all'), true);
    assert.equal(isOrganPartInSubsystem(partId, null), true);
    assert.equal(isOrganPartInSubsystem(partId, expectedGroup), true);

    const otherGroup =
      expectedGroup === 'organ_respiratory' ? 'organ_digestive' : 'organ_respiratory';
    assert.equal(isOrganPartInSubsystem(partId, otherGroup), false);
  }
});

test('vias compartilhadas (faringe) pertencem tanto a organ_respiratory quanto a organ_digestive', () => {
  for (const partId of ['Nasopharynx', 'Oropharynx', 'Laryngopharynx']) {
    assert.equal(isOrganPartInSubsystem(partId, 'organ_respiratory'), true);
    assert.equal(isOrganPartInSubsystem(partId, 'organ_digestive'), true);
    assert.equal(isOrganPartInSubsystem(partId, 'organ_urinary'), false);
  }
});

test('getOrganSubsystemCamera retorna position e target válidos para todos os 7 IDs de ORGAN_SUBSYSTEMS', () => {
  for (const { id } of ORGAN_SUBSYSTEMS) {
    const cam = getOrganSubsystemCamera(id);
    assert.ok(Array.isArray(cam.position) && cam.position.length === 3, `position inválido em ${id}`);
    assert.ok(Array.isArray(cam.target) && cam.target.length === 3, `target inválido em ${id}`);
    for (const v of [...cam.position, ...cam.target]) {
      assert.equal(typeof v, 'number');
      assert.ok(Number.isFinite(v));
    }
  }
});
