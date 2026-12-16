import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clearAnatomyDataCache,
  getCachedAtlasDetail,
  loadAtlasDetail,
  loadLabGuide,
  mergeAtlasDetail,
} from '../src/services/anatomyDataLoader.js';

function createMockFetch(routes) {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    if (Object.prototype.hasOwnProperty.call(routes, url)) {
      const payload = routes[url];
      return {
        ok: true,
        json: async () => payload,
      };
    }
    return {
      ok: false,
      status: 404,
      json: async () => ({}),
    };
  };
  return { fetchImpl, calls };
}

test('loadAtlasDetail carrega módulo sob demanda, faz match ignorando .l/.r e mantém cache em memória', async () => {
  clearAnatomyDataCache();
  const { fetchImpl, calls } = createMockFetch({
    '/data/atlas/manifest.json': {
      version: 1,
      modules: {
        'muscles-lower-limb': {
          file: '/data/atlas/muscles-lower-limb.json',
          system: 'muscular',
          regions: ['lower_limb'],
        },
      },
    },
    '/data/atlas/muscles-lower-limb.json': {
      'Gluteus maximus muscle': {
        pt: 'Músculo Glúteo Máximo',
        innervation: 'Nervo glúteo inferior (L5, S1, S2).',
        clinical: 'Dificuldade para subir escadas na lesão do nervo glúteo inferior.',
      },
    },
  });

  const detail1 = await loadAtlasDetail(
    'Gluteus maximus muscle.l',
    { system: 'muscular', region: 'lower_limb' },
    { fetchImpl },
  );
  assert.equal(detail1.innervation, 'Nervo glúteo inferior (L5, S1, S2).');
  assert.equal(getCachedAtlasDetail('Gluteus maximus muscle.l'), detail1);
  assert.equal(calls.length, 2);

  // Segunda chamada para o mesmo ID vem do cache sem novo fetch
  const detail2 = await loadAtlasDetail(
    'Gluteus maximus muscle.l',
    { system: 'muscular', region: 'lower_limb' },
    { fetchImpl },
  );
  assert.equal(detail2, detail1);
  assert.equal(calls.length, 2);

  // Lado oposto (.r) reutiliza o JSON do módulo já em cache (sem novo fetch de rede!)
  const detailRight = await loadAtlasDetail(
    'Gluteus maximus muscle.r',
    { system: 'muscular', region: 'lower_limb' },
    { fetchImpl },
  );
  assert.equal(detailRight.innervation, detail1.innervation);
  assert.equal(calls.length, 2);
});

test('loadAtlasDetail retorna null silenciosamente quando módulo ou estrutura não existe', async () => {
  clearAnatomyDataCache();
  const { fetchImpl } = createMockFetch({
    '/data/atlas/manifest.json': {
      version: 1,
      modules: {
        'muscles-head-neck': {
          file: '/data/atlas/muscles-head-neck.json',
          system: 'muscular',
          regions: ['head'],
        },
      },
    },
  });

  const missing = await loadAtlasDetail(
    'Nonexistent muscle.l',
    { system: 'muscular', region: 'head' },
    { fetchImpl },
  );
  assert.equal(missing, null);
});

test('mergeAtlasDetail preserva dados base da estrutura e mescla campos enriquecidos', () => {
  const base = {
    id: 'Gluteus maximus muscle.l',
    system: 'muscular',
    region: 'lower_limb',
    names: { pt: 'Músculo Glúteo Máximo Esquerdo', en: 'Left Gluteus maximus muscle', la: 'Musculus gluteus maximus sinister' },
    summary: { pt: 'Resumo base.' },
  };
  const merged = mergeAtlasDetail(base, {
    proximalInsertion: 'Ílio e sacro.',
    distalInsertion: 'Trato iliotibial.',
    innervation: 'Nervo glúteo inferior.',
    substructures: ['Fibras superficiais'],
  });
  assert.equal(merged.id, base.id);
  assert.equal(merged.names.pt, base.names.pt);
  assert.equal(merged.proximalInsertion, 'Ílio e sacro.');
  assert.deepEqual(merged.substructures, ['Fibras superficiais']);
});

test('loadLabGuide carrega roteiro JSON sob demanda e faz fallback automático para labSpecimens.js se ausente', async () => {
  clearAnatomyDataCache();
  const { fetchImpl, calls } = createMockFetch({
    '/data/lab/head_sagittal.json': {
      specimenId: 'head_sagittal',
      version: 1,
      groups: [
        {
          id: 'cavidade-nasal',
          title: { pt: 'Cavidade Nasal', en: 'Nasal Cavity', la: 'Cavitas nasi' },
          items: [
            {
              id: 'item-com-pin',
              pt: 'Concha Nasal Média',
              pin: [0.1, 1.0, 0.05],
              summary: 'Resumo.',
            },
            {
              id: 'item-sem-pin',
              pt: 'Hiato Semilunar',
              pin: null,
              summary: 'Referência teórica.',
            },
          ],
        },
      ],
    },
  });

  const guide = await loadLabGuide('head_sagittal', null, { fetchImpl });
  assert.equal(guide.isFallback, false);
  assert.equal(guide.groups.length, 1);
  assert.equal(guide.groups[0].items[0].hasPin, true);
  assert.equal(guide.groups[0].items[0].number, 1);
  assert.equal(guide.groups[0].items[1].hasPin, false);
  assert.equal(calls.length, 1);

  // Peça sem arquivo JSON em public/data/lab/ faz fallback automático para specimen.pins
  const fallbackSpecimen = {
    id: 'brain_midsagittal',
    pins: [
      {
        id: 'sec:brain:fornix',
        number: 3,
        pin2d: [0.02, 1.0],
        names: { pt: 'Fórnice', en: 'Fornix', la: 'Fornix' },
        summary: 'Feixe de fibras.',
      },
    ],
  };
  const fallbackGuide = await loadLabGuide('brain_midsagittal', fallbackSpecimen, { fetchImpl });
  assert.equal(fallbackGuide.isFallback, true);
  assert.equal(fallbackGuide.groups[0].items.length, 1);
  assert.equal(fallbackGuide.groups[0].items[0].id, 'sec:brain:fornix');
});
