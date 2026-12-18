import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyCalibrationOverrides,
  buildCalibrationExport,
  canCaptureCalibration,
  hasValidatedPin,
  isLabCalibrationEnabled,
  resolveCalibrationNumber,
  toCanonicalPinCoords,
} from '../src/utils/labCalibration.js';

const ITEMS = [
  { id: 'a', number: 1, pin2d: [-0.14, 1.09] },
  { id: 'b', number: null, pin2d: null },
  { id: 'c', number: 2, pin2d: [-0.15, 1.01] },
  { id: 'd', number: null, pin2d: null },
];

test('calibrador só ativa em DEV com ?calibrate=1', () => {
  assert.equal(isLabCalibrationEnabled(true, '?calibrate=1'), true);
  assert.equal(isLabCalibrationEnabled(true, '?grid=x&calibrate=1'), true);
  assert.equal(isLabCalibrationEnabled(false, '?calibrate=1'), false);
  assert.equal(isLabCalibrationEnabled(true, ''), false);
  assert.equal(isLabCalibrationEnabled(true, '?calibrate=0'), false);
});

test('captura converte para pin2d canônico com 3 casas decimais', () => {
  assert.deepEqual(toCanonicalPinCoords({ x: -0.123456, y: 1.0987, z: 0.3 }), {
    pin2d: [-0.123, 1.099],
  });
});

test('numeração temporária preserva números existentes e incrementa para pins sem número', () => {
  assert.equal(resolveCalibrationNumber(ITEMS, {}, 'a'), 1);
  assert.equal(resolveCalibrationNumber(ITEMS, {}, 'b'), 3);
  const overrides = { b: { number: 3, pin2d: [0, 1] } };
  assert.equal(resolveCalibrationNumber(ITEMS, overrides, 'b'), 3);
  assert.equal(resolveCalibrationNumber(ITEMS, overrides, 'd'), 4);
});

test('preview aplica capturas sem mutar itens canônicos e exporta no formato de labSpecimens.js', () => {
  const snapshot = structuredClone(ITEMS);
  const overrides = { b: { number: 3, pin2d: [-0.1, 1.2] }, a: { number: 1, pin2d: [-0.13, 1.08] } };
  const preview = applyCalibrationOverrides(ITEMS, overrides);
  assert.deepEqual(ITEMS, snapshot);
  assert.deepEqual(preview[1].pin2d, [-0.1, 1.2]);
  assert.equal(preview[1].number, 3);
  assert.equal(preview[2], ITEMS[2]);
  assert.equal(applyCalibrationOverrides(ITEMS, {}), ITEMS);

  const canonical = [
    { id: 'b', groupId: 'g1', system: 'organs', number: null, names: { pt: 'B', en: 'B', la: 'B' } },
    { id: 'a', groupId: 'g1', system: 'skeletal', number: 1, pin2d: [-0.14, 1.09], names: { pt: 'A' } },
  ];
  const exported = buildCalibrationExport(
    { head_sagittal: overrides, brain_midsagittal: {} },
    (id) => (id === 'head_sagittal' ? canonical : []),
  );
  assert.deepEqual(exported, {
    head_sagittal: [
      { id: 'b', groupId: 'g1', system: 'organs', number: 3, pin2d: [-0.1, 1.2], names: { pt: 'B', en: 'B', la: 'B' } },
      { id: 'a', groupId: 'g1', system: 'skeletal', number: 1, pin2d: [-0.13, 1.08], names: { pt: 'A' } },
    ],
  });
  assert.deepEqual(Object.keys(exported.head_sagittal[0]), ['id', 'groupId', 'system', 'number', 'pin2d', 'names']);
  assert.equal(canonical[1].pin2d[0], -0.14);
});

test('pins validados exigem Shift + Alt; pins sem coordenada aceitam Alt simples', () => {
  assert.equal(hasValidatedPin(ITEMS[0]), true);
  assert.equal(hasValidatedPin(ITEMS[1]), false);
  assert.equal(canCaptureCalibration(ITEMS[0], { altKey: true }), false);
  assert.equal(canCaptureCalibration(ITEMS[0], { altKey: true, shiftKey: true }), true);
  assert.equal(canCaptureCalibration(ITEMS[1], { altKey: true }), true);
  assert.equal(canCaptureCalibration(ITEMS[1], { shiftKey: true }), false);
});
