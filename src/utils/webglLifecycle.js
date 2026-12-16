const TEXTURE_SLOTS = [
  'map',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'aoMap',
  'emissiveMap',
  'bumpMap',
  'displacementMap',
  'alphaMap',
  'envMap',
  'lightMap',
  'clearcoatMap',
  'clearcoatNormalMap',
  'clearcoatRoughnessMap',
];

export const DEFAULT_GLTF_EVICT_DELAY_MS = 1500;

/**
 * Descarta todos os materiais criados localmente no pool do GlbScene.
 * No Three.js, material.dispose() não descarta texturas compartilhadas (normalMap/aoMap).
 */
export function disposeMaterialPool(materialPool) {
  if (!materialPool || typeof materialPool.values !== 'function') return 0;
  let disposedCount = 0;
  for (const mat of materialPool.values()) {
    if (mat && typeof mat.dispose === 'function') {
      mat.dispose();
      disposedCount += 1;
    }
  }
  return disposedCount;
}

/**
 * Descarta geometrias, materiais e texturas de um Object3D de forma deduplicada,
 * garantindo que recursos compartilhados entre malhas sejam descartados no máximo uma vez.
 * Deve ser chamado apenas quando o dono exclusivo do cache estiver sendo removido (refCount === 0).
 */
export function disposeObject3DResources(root) {
  const stats = { geometries: 0, materials: 0, textures: 0 };
  if (!root || typeof root.traverse !== 'function') return stats;

  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  root.traverse((obj) => {
    if (obj?.geometry && typeof obj.geometry.dispose === 'function') {
      geometries.add(obj.geometry);
    }
    const matProp = obj?.material;
    if (!matProp) return;
    const matList = Array.isArray(matProp) ? matProp : [matProp];
    for (const mat of matList) {
      if (!mat) continue;
      if (typeof mat.dispose === 'function') {
        materials.add(mat);
      }
      for (const slot of TEXTURE_SLOTS) {
        const tex = mat[slot];
        if (tex && typeof tex.dispose === 'function') {
          textures.add(tex);
        }
      }
    }
  });

  for (const geo of geometries) {
    geo.dispose();
    stats.geometries += 1;
  }
  for (const tex of textures) {
    tex.dispose();
    stats.textures += 1;
  }
  for (const mat of materials) {
    mat.dispose();
    stats.materials += 1;
  }

  return stats;
}

/**
 * Gerenciador de ciclo de vida com contagem de referências para assets carregados via useGLTF.
 * - Nunca descarta nem limpa o cache enquanto houver qualquer consumidor ativo (refCount > 0).
 * - Usa janela de carência (evictDelayMs) para evitar descarte prematuro no React StrictMode
 *   ou em trocas rápidas de visualização.
 */
export function createGltfCacheManager({
  clearCache = () => {},
  disposeScene = disposeObject3DResources,
  schedule = (fn, delay) => setTimeout(fn, delay),
  cancelSchedule = (handle) => clearTimeout(handle),
  defaultEvictDelayMs = DEFAULT_GLTF_EVICT_DELAY_MS,
} = {}) {
  const entries = new Map();

  const evictNow = (url, entry) => {
    if (!entry || entry.refCount > 0) return false;
    entries.delete(url);
    if (entry.disposeOnEvict && entry.scene) {
      disposeScene(entry.scene);
    }
    clearCache(url);
    return true;
  };

  return {
    acquire(url, scene = null, { disposeOnEvict = false } = {}) {
      if (!url) return 0;
      let entry = entries.get(url);
      if (!entry) {
        entry = {
          refCount: 0,
          scene,
          disposeOnEvict: Boolean(disposeOnEvict),
          timer: null,
        };
        entries.set(url, entry);
      } else {
        if (entry.timer !== null) {
          cancelSchedule(entry.timer);
          entry.timer = null;
        }
        if (scene) entry.scene = scene;
        if (disposeOnEvict) entry.disposeOnEvict = true;
      }
      entry.refCount += 1;
      return entry.refCount;
    },

    release(url, { evictDelayMs = defaultEvictDelayMs } = {}) {
      if (!url) return 0;
      const entry = entries.get(url);
      if (!entry) return 0;

      entry.refCount = Math.max(0, entry.refCount - 1);
      if (entry.refCount > 0) return entry.refCount;

      if (evictDelayMs <= 0) {
        evictNow(url, entry);
        return 0;
      }

      entry.timer = schedule(() => {
        entry.timer = null;
        evictNow(url, entry);
      }, evictDelayMs);

      return 0;
    },

    getRefCount(url) {
      return entries.get(url)?.refCount ?? 0;
    },

    hasPendingEviction(url) {
      return entries.get(url)?.timer !== null && entries.get(url)?.timer !== undefined;
    },

    getActiveUrls() {
      const active = [];
      for (const [url, entry] of entries.entries()) {
        if (entry.refCount > 0) active.push(url);
      }
      return active;
    },
  };
}
