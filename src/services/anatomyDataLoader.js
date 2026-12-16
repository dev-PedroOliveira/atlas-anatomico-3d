/**
 * Camada de carregamento sob demanda (lazy loading) para dados anatômicos enriquecidos
 * (Atlas 3D e roteiros práticos do Laboratório) servidos de `public/data/`.
 *
 * - Não entra no bundle JS principal (carregado via fetch sob demanda).
 * - Cache em memória (`Map`) + deduplicação de requisições em andamento (`inflight`).
 * - Falha silenciosa / fallback seguro quando um módulo JSON ainda não existe.
 */

const ATLAS_MANIFEST_URL = '/data/atlas/manifest.json';

const jsonCache = new Map();
const inflightRequests = new Map();
const atlasDetailCache = new Map();

/**
 * Remove o sufixo de lateralidade (.l / .r) usado nas malhas Z-Anatomy.
 */
export function stripSideSuffix(id) {
  if (typeof id !== 'string') return '';
  return id.replace(/\.(l|r)$/i, '');
}

/**
 * Normaliza chave para fallback flexível entre nome de malha, nome EN/LA e slug.
 */
export function normalizeLookupKey(value) {
  if (typeof value !== 'string') return '';
  return stripSideSuffix(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[()]/g, ' ')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

/**
 * Faz fetch de um arquivo JSON com cache em memória e deduplicação de requests concorrentes.
 * Retorna `null` silenciosamente em caso de 404 ou erro de rede.
 */
async function fetchJsonCached(url, fetchImpl = globalThis.fetch) {
  if (jsonCache.has(url)) {
    return jsonCache.get(url);
  }
  if (inflightRequests.has(url)) {
    return inflightRequests.get(url);
  }
  if (typeof fetchImpl !== 'function') {
    return null;
  }

  const promise = (async () => {
    try {
      const response = await fetchImpl(url);
      if (!response?.ok) {
        jsonCache.set(url, null);
        return null;
      }
      const data = await response.json();
      jsonCache.set(url, data);
      return data;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(url);
    }
  })();

  inflightRequests.set(url, promise);
  return promise;
}

/**
 * Carrega o manifesto leve do Atlas (`/data/atlas/manifest.json`).
 */
export async function loadAtlasManifest(fetchImpl = globalThis.fetch) {
  return fetchJsonCached(ATLAS_MANIFEST_URL, fetchImpl);
}

/**
 * Seleciona os módulos candidatos no manifesto com base no `structureId` e `metadataHint`
 * (ex.: `{ system, region, names }`).
 */
export function selectCandidateModules(manifest, structureId, metadataHint = {}) {
  const modules = manifest?.modules;
  if (!modules || typeof modules !== 'object') return [];

  const system = metadataHint?.system ?? null;
  const region = metadataHint?.region ?? null;
  const baseId = stripSideSuffix(structureId);
  const scored = [];

  for (const [moduleKey, mod] of Object.entries(modules)) {
    if (!mod?.file) continue;

    // 1. Match explícito por ID ou prefixo tem prioridade máxima
    const ids = Array.isArray(mod.ids) ? mod.ids : [];
    const prefixes = Array.isArray(mod.prefixes) ? mod.prefixes : [];
    const hasExplicitMatch =
      ids.includes(structureId) ||
      ids.includes(baseId) ||
      prefixes.some((prefix) => baseId.startsWith(prefix) || structureId.startsWith(prefix));

    if (hasExplicitMatch) {
      scored.push({ key: moduleKey, file: mod.file, priority: 0 });
      continue;
    }

    // 2. Match por sistema + região
    const systemMatches = !mod.system || mod.system === 'all' || !system || mod.system === system;
    const regions = Array.isArray(mod.regions) ? mod.regions : [];
    const regionMatches = regions.length === 0 || !region || regions.includes(region);

    if (systemMatches && regionMatches) {
      const priority = mod.system === 'all' ? 2 : 1;
      scored.push({ key: moduleKey, file: mod.file, priority });
    }
  }

  scored.sort((a, b) => a.priority - b.priority);
  return scored;
}

function findEntryInModule(moduleData, structureId, metadataHint = {}) {
  if (!moduleData || typeof moduleData !== 'object') return null;

  // 1. Match exato por ID (com ou sem .l/.r)
  if (moduleData[structureId]) return moduleData[structureId];
  const baseId = stripSideSuffix(structureId);
  if (baseId && moduleData[baseId]) return moduleData[baseId];

  // 2. Match normalizado (aceita slug snake_case, nome em inglês ou latim)
  const targetKeys = new Set(
    [
      normalizeLookupKey(structureId),
      normalizeLookupKey(metadataHint?.names?.en),
      normalizeLookupKey(metadataHint?.names?.la),
    ].filter(Boolean),
  );
  if (targetKeys.size === 0) return null;

  for (const [key, value] of Object.entries(moduleData)) {
    if (targetKeys.has(normalizeLookupKey(key))) {
      return value;
    }
  }
  return null;
}

/**
 * Faz merge seguro de dados enriquecidos sobre a estrutura base sem destruir campos existentes.
 */
export function mergeAtlasDetail(baseStructure, detail) {
  if (!detail || typeof detail !== 'object') return baseStructure ?? null;
  const base = baseStructure && typeof baseStructure === 'object' ? baseStructure : {};

  return {
    ...base,
    detail,
    group: detail.group ?? base.group,
    proximalInsertion: detail.proximalInsertion ?? base.proximalInsertion,
    distalInsertion: detail.distalInsertion ?? base.distalInsertion,
    innervation: detail.innervation ?? base.innervation,
    bloodSupply: detail.bloodSupply ?? base.bloodSupply,
    actions: detail.actions ?? base.actions,
    relations: detail.relations ?? base.relations,
    clinical: detail.clinical ?? base.clinical,
    substructures:
      Array.isArray(detail.substructures) ||
      (detail.substructures && typeof detail.substructures === 'object')
        ? detail.substructures
        : base.substructures,
  };
}

/**
 * Retorna detalhe em cache sincronamente (útil para evitar flicker/skeleton na UI).
 */
export function getCachedAtlasDetail(structureId) {
  if (!structureId) return undefined;
  return atlasDetailCache.has(structureId) ? atlasDetailCache.get(structureId) : undefined;
}

/**
 * Carrega sob demanda os detalhes anatômicos enriquecidos de uma estrutura do Corpo Inteiro.
 * Retorna `null` silenciosamente se o módulo ainda não existir ou não contiver a estrutura.
 */
export async function loadAtlasDetail(
  structureId,
  metadataHint = {},
  { fetchImpl = globalThis.fetch } = {},
) {
  if (!structureId) return null;
  if (atlasDetailCache.has(structureId)) {
    return atlasDetailCache.get(structureId);
  }

  const manifest = await loadAtlasManifest(fetchImpl);
  if (!manifest) return null;

  const candidates = selectCandidateModules(manifest, structureId, metadataHint);
  let merged = null;

  for (const mod of candidates) {
    const moduleData = await fetchJsonCached(mod.file, fetchImpl);
    if (!moduleData) continue;
    const hit = findEntryInModule(moduleData, structureId, metadataHint);
    if (hit) {
      merged = merged ? { ...merged, ...hit } : { ...hit };
    }
  }

  atlasDetailCache.set(structureId, merged);
  return merged;
}

/**
 * Normaliza um item do roteiro prático do Laboratório garantindo compatibilidade
 * com `LabViewer`, `SectionPieceScene`, `StructureDetailsPanel` e `AiTutorPanel`.
 */
export function normalizeLabGuideItem(item, index, groupId) {
  const names = item.names ?? {
    pt: item.pt ?? item.en ?? item.la ?? item.id,
    en: item.en ?? item.pt ?? item.la ?? item.id,
    la: item.la ?? item.en ?? item.pt ?? item.id,
  };
  const has3dPin = Array.isArray(item.pin) && item.pin.length === 3;
  const has2dPin = Array.isArray(item.pin2d) && item.pin2d.length === 2;
  const hasPin = has3dPin || has2dPin || Array.isArray(item.position);

  return {
    ...item,
    id: item.id,
    groupId: groupId ?? item.groupId ?? null,
    system: item.system ?? null,
    number: hasPin ? (item.number ?? index + 1) : null,
    names,
    pin: has3dPin ? item.pin : null,
    pin2d: has2dPin ? item.pin2d : null,
    position: has3dPin ? item.pin : Array.isArray(item.position) ? item.position : null,
    camera: item.camera ?? null,
    hasPin,
    summary: item.summary ?? '',
    function: item.function ?? item.actions ?? '',
    relations: item.relations ?? '',
    vascularization: item.vascularization ?? item.bloodSupply ?? '',
    innervation: item.innervation ?? '',
    clinical: item.clinical ?? '',
  };
}

/**
 * Converte os `pins` legados de `labSpecimens.js` para o formato de roteiro (`groups`)
 * como fallback automático quando `public/data/lab/<specimenId>.json` não existir.
 */
export function buildFallbackLabGuide(specimen) {
  if (!specimen) return null;
  const pins = Array.isArray(specimen.pins) ? specimen.pins : [];
  return {
    specimenId: specimen.id,
    version: 0,
    isFallback: true,
    groups: [
      {
        id: 'mapped-structures',
        title: {
          pt: 'Estruturas mapeadas',
          en: 'Mapped structures',
          la: 'Structurae notatae',
        },
        items: pins.map((pin, idx) => normalizeLabGuideItem(pin, idx, 'mapped-structures')),
      },
    ],
  };
}

/**
 * Carrega sob demanda `public/data/lab/${specimenId}.json` com cache em memória
 * e fallback automático para os pins já definidos em `labSpecimens.js`.
 */
export async function loadLabGuide(
  specimenId,
  fallbackSpecimen = null,
  { fetchImpl = globalThis.fetch } = {},
) {
  if (!specimenId) return null;
  const url = `/data/lab/${encodeURIComponent(specimenId)}.json`;
  const raw = await fetchJsonCached(url, fetchImpl);

  if (raw && Array.isArray(raw.groups) && raw.groups.length > 0) {
    let runningNumber = 0;
    const normalizedGroups = raw.groups.map((group) => ({
      id: group.id,
      title:
        typeof group.title === 'string'
          ? { pt: group.title, en: group.title, la: group.title }
          : (group.title ?? { pt: group.id, en: group.id, la: group.id }),
      items: (group.items ?? []).map((item) => {
        const hasPin =
          (Array.isArray(item.pin) && item.pin.length === 3) ||
          (Array.isArray(item.pin2d) && item.pin2d.length === 2) ||
          Array.isArray(item.position);
        const num = hasPin ? ++runningNumber : null;
        return normalizeLabGuideItem(
          { ...item, number: hasPin ? (item.number ?? num) : null },
          runningNumber - 1,
          group.id,
        );
      }),
    }));
    return {
      specimenId: raw.specimenId ?? specimenId,
      version: raw.version ?? 1,
      isFallback: false,
      groups: normalizedGroups,
    };
  }

  return fallbackSpecimen ? buildFallbackLabGuide(fallbackSpecimen) : null;
}

/**
 * Limpa caches em memória (usado principalmente em testes unitários).
 */
export function clearAnatomyDataCache() {
  jsonCache.clear();
  inflightRequests.clear();
  atlasDetailCache.clear();
}
