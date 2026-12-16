import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {
  createGltfCacheManager,
  disposeMaterialPool,
  disposeObject3DResources,
} from '../src/utils/webglLifecycle.js';

function createFakeScheduler() {
  let nextId = 1;
  const tasks = new Map();
  return {
    schedule(fn, delay) {
      const id = nextId++;
      tasks.set(id, { fn, delay });
      return id;
    },
    cancelSchedule(id) {
      tasks.delete(id);
    },
    flushAll() {
      const pending = Array.from(tasks.entries());
      tasks.clear();
      for (const [, task] of pending) {
        task.fn();
      }
    },
    pendingCount() {
      return tasks.size;
    },
  };
}

test('disposeMaterialPool descarta todos os materiais do pool sem descartar texturas compartilhadas', () => {
  const sharedNormalMap = new THREE.Texture();
  let normalDisposed = 0;
  const origTexDispose = sharedNormalMap.dispose.bind(sharedNormalMap);
  sharedNormalMap.dispose = () => {
    normalDisposed += 1;
    origTexDispose();
  };

  const matA = new THREE.MeshStandardMaterial({ color: '#ffffff', normalMap: sharedNormalMap });
  const matB = new THREE.MeshPhysicalMaterial({ color: '#cc3333', clearcoat: 0.1 });

  let matADisposed = 0;
  let matBDisposed = 0;
  matA.addEventListener('dispose', () => {
    matADisposed += 1;
  });
  matB.addEventListener('dispose', () => {
    matBDisposed += 1;
  });

  const pool = new Map([
    ['a', matA],
    ['b', matB],
  ]);

  const count = disposeMaterialPool(pool);
  assert.equal(count, 2);
  assert.equal(matADisposed, 1);
  assert.equal(matBDisposed, 1);
  assert.equal(normalDisposed, 0, 'Texturas compartilhadas do GLTF não devem ser descartadas pelo pool');
  assert.equal(disposeMaterialPool(null), 0);
});

test('disposeObject3DResources deduplica geometrias, materiais e texturas compartilhados', () => {
  const sharedGeo = new THREE.BoxGeometry(1, 1, 1);
  const sharedTex = new THREE.Texture();
  const sharedMat = new THREE.MeshStandardMaterial({ map: sharedTex });
  const extraMat = new THREE.MeshBasicMaterial();

  let geoDisposes = 0;
  let texDisposes = 0;
  let sharedMatDisposes = 0;
  let extraMatDisposes = 0;

  sharedGeo.addEventListener('dispose', () => {
    geoDisposes += 1;
  });
  sharedTex.addEventListener('dispose', () => {
    texDisposes += 1;
  });
  sharedMat.addEventListener('dispose', () => {
    sharedMatDisposes += 1;
  });
  extraMat.addEventListener('dispose', () => {
    extraMatDisposes += 1;
  });

  const root = new THREE.Group();
  const mesh1 = new THREE.Mesh(sharedGeo, sharedMat);
  const mesh2 = new THREE.Mesh(sharedGeo, [sharedMat, extraMat]);
  root.add(mesh1, mesh2);

  const stats = disposeObject3DResources(root);
  assert.deepEqual(stats, { geometries: 1, materials: 2, textures: 1 });
  assert.equal(geoDisposes, 1);
  assert.equal(texDisposes, 1);
  assert.equal(sharedMatDisposes, 1);
  assert.equal(extraMatDisposes, 1);
});

test('createGltfCacheManager protege recursos enquanto refCount > 0 e cancela evicção em re-acquire (StrictMode)', () => {
  const scheduler = createFakeScheduler();
  const cleared = [];
  const disposedScenes = [];
  const cache = createGltfCacheManager({
    clearCache: (url) => cleared.push(url),
    disposeScene: (scene) => disposedScenes.push(scene),
    schedule: scheduler.schedule,
    cancelSchedule: scheduler.cancelSchedule,
    defaultEvictDelayMs: 1500,
  });

  const specimenScene = new THREE.Group();
  const url = '/models/lab/head_sagittal.glb';

  // Montagem inicial + segundo consumidor concorrente
  assert.equal(cache.acquire(url, specimenScene, { disposeOnEvict: true }), 1);
  assert.equal(cache.acquire(url, specimenScene, { disposeOnEvict: true }), 2);
  assert.deepEqual(cache.getActiveUrls(), [url]);

  // Primeiro release não agenda evicção enquanto houver outro consumidor
  assert.equal(cache.release(url), 1);
  assert.equal(cache.hasPendingEviction(url), false);
  assert.equal(scheduler.pendingCount(), 0);
  assert.equal(cleared.length, 0);

  // Segundo release zera refCount e agenda evicção com carência
  assert.equal(cache.release(url), 0);
  assert.equal(cache.hasPendingEviction(url), true);
  assert.equal(cleared.length, 0);
  assert.equal(disposedScenes.length, 0);

  // Re-acquire antes do timeout (ex.: StrictMode ou reabertura imediata) cancela evicção
  assert.equal(cache.acquire(url, specimenScene, { disposeOnEvict: true }), 1);
  assert.equal(cache.hasPendingEviction(url), false);
  assert.equal(scheduler.pendingCount(), 0);
  scheduler.flushAll();
  assert.equal(cleared.length, 0);
  assert.equal(disposedScenes.length, 0);

  // Release final + expiração da janela descarta cena e limpa cache useGLTF
  assert.equal(cache.release(url), 0);
  assert.equal(cache.hasPendingEviction(url), true);
  scheduler.flushAll();
  assert.deepEqual(cleared, [url]);
  assert.deepEqual(disposedScenes, [specimenScene]);
  assert.equal(cache.getRefCount(url), 0);
  assert.deepEqual(cache.getActiveUrls(), []);
});

test('createGltfCacheManager preserva Atlas ativo enquanto peça de Laboratório é descartada ao sair', () => {
  const scheduler = createFakeScheduler();
  const cleared = [];
  const disposed = [];
  const cache = createGltfCacheManager({
    clearCache: (url) => cleared.push(url),
    disposeScene: (scene) => disposed.push(scene),
    schedule: scheduler.schedule,
    cancelSchedule: scheduler.cancelSchedule,
  });

  const skeletonScene = new THREE.Group();
  const brainLabScene = new THREE.Group();
  const atlasUrl = '/models/skeleton.glb';
  const labUrl = '/models/lab/brain_midsagittal.glb';

  // Atlas permanece montado (oculto) ao entrar no Lab
  cache.acquire(atlasUrl, skeletonScene, { disposeOnEvict: true });
  cache.acquire(labUrl, brainLabScene, { disposeOnEvict: true });

  // Usuário volta ao catálogo do Lab -> apenas a peça do Lab é liberada
  cache.release(labUrl);
  scheduler.flushAll();

  assert.deepEqual(cleared, [labUrl]);
  assert.deepEqual(disposed, [brainLabScene]);
  assert.equal(cache.getRefCount(atlasUrl), 1);
  assert.deepEqual(cache.getActiveUrls(), [atlasUrl]);
});
