import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { resolveDynamicAnatomyEntry } from '../src/utils/zAnatomyCatalog.js';

function meshNames(file) {
  const glb = readFileSync(new URL(`../public/models/${file}`, import.meta.url));
  const { nodes } = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)));
  return nodes
    .filter((node) => node.mesh !== undefined && !/\.[jtg]$/.test(node.name))
    .map((node) => node.name);
}

const resolveBone = (name) => resolveDynamicAnatomyEntry(name, 'skeletal');

test('toda malha de skeleton.glb (277) resolve com nomes válidos em PT, EN e Latim', () => {
  const names = meshNames('skeleton.glb');
  assert.equal(names.length, 277);

  const invalid = [];
  for (const name of names) {
    const entry = resolveBone(name);
    if (
      !entry ||
      !entry.names?.pt?.trim() ||
      !entry.names?.en?.trim() ||
      !entry.names?.la?.trim()
    ) {
      invalid.push(name);
    }
  }
  assert.deepEqual(invalid, []);
});

test('nenhum nome esquelético em português sobra com palavras em inglês', () => {
  const english =
    /\b(bone|cartilage|rib|vertebra|phalanx|metacarpal|metatarsal|left|right)\b/i;
  const mixed = meshNames('skeleton.glb')
    .map((name) => ({ name, pt: resolveBone(name)?.names?.pt ?? '' }))
    .filter(({ pt }) => english.test(pt));
  assert.deepEqual(mixed, []);
});

test('concordância de gênero, número e latim em estruturas-chave do esqueleto', () => {
  const femur = resolveBone('Femur.l');
  assert.equal(femur.names.pt, 'Fêmur Esquerdo');
  assert.equal(femur.names.la, 'Femur sinistrum');
  assert.equal(femur.region, 'lower_limb');

  const clavicle = resolveBone('Clavicle.r');
  assert.equal(clavicle.names.pt, 'Clavícula Direita');
  assert.equal(clavicle.region, 'upper_limb');
});
