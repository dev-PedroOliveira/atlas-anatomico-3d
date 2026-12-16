/**
 * Entity Linking anatômico leve no frontend (IA → 3D).
 * Cruza texto gerado pelo Tutor IA com acidentes ósseos, pins do laboratório
 * e estruturas do catálogo 3D usando lookup de n-grams (O(N * maxWords), sem regex pesada).
 */

const MIN_TERM_LENGTH = 4;
const MAX_NGRAM_WORDS = 6;

const AMBIGUOUS_SINGLE_TERMS = new Set([
  // PT
  'osso',
  'ossos',
  'musculo',
  'musculos',
  'nervo',
  'nervos',
  'arteria',
  'arterias',
  'veia',
  'veias',
  'vaso',
  'vasos',
  'orgao',
  'orgaos',
  'ligamento',
  'ligamentos',
  'tendao',
  'tendoes',
  'cartilagem',
  'cartilagens',
  'articulacao',
  'articulacoes',
  'pele',
  'cabeca',
  'corpo',
  'colo',
  'ramo',
  'ramos',
  'arco',
  'face',
  'faces',
  'borda',
  'bordas',
  'margem',
  'sulco',
  'crista',
  'fossa',
  'forame',
  'canal',
  'base',
  'apice',
  'lado',
  'parte',
  'regiao',
  'sistema',
  'tecido',
  'parede',
  'camada',
  'fascia',
  'bursa',
  'bolsa',
  'seio',
  'lobo',
  'corno',
  'raiz',
  'tronco',
  'plexo',
  'ganglio',
  'processo',
  'tuberculo',
  'espinha',
  'linha',
  'incisura',
  // EN
  'bone',
  'bones',
  'muscle',
  'muscles',
  'nerve',
  'nerves',
  'artery',
  'arteries',
  'vein',
  'veins',
  'vessel',
  'vessels',
  'organ',
  'organs',
  'ligament',
  'ligaments',
  'tendon',
  'tendons',
  'cartilage',
  'joint',
  'joints',
  'skin',
  'head',
  'body',
  'neck',
  'branch',
  'branches',
  'arch',
  'surface',
  'border',
  'margin',
  'groove',
  'crest',
  'foramen',
  'canal',
  'apex',
  'side',
  'part',
  'region',
  'system',
  'tissue',
  'wall',
  'layer',
  'sinus',
  'lobe',
  'horn',
  'root',
  'trunk',
  'plexus',
  'ganglion',
  'process',
  'tubercle',
  'spine',
  'line',
  'notch',
  // LA
  'os',
  'ossa',
  'musculus',
  'musculi',
  'nervus',
  'nervi',
  'arteriae',
  'vena',
  'venae',
  'vas',
  'vasa',
  'organum',
  'ligamentum',
  'tendo',
  'cartilago',
  'articulatio',
  'caput',
  'collum',
  'corpus',
  'ramus',
  'arcus',
  'facies',
  'margo',
  'sulcus',
  'crista',
  'canalis',
  'basis',
  'pars',
  'regio',
]);

const SIDE_TOKENS_LEFT = new Set([
  'esquerdo',
  'esquerda',
  'esquerdos',
  'esquerdas',
  'left',
  'sinister',
  'sinistra',
  'sinistrum',
]);
const SIDE_TOKENS_RIGHT = new Set([
  'direito',
  'direita',
  'direitos',
  'direitas',
  'right',
  'dexter',
  'dextra',
  'dextrum',
]);

const GENERIC_PREFIX_TOKENS = new Set([
  'musculo',
  'musculos',
  'musculus',
  'musculi',
  'muscle',
  'muscles',
  'osso',
  'ossos',
  'os',
  'bone',
]);

const CATEGORY_PREFIX_TO_SYSTEM = {
  osso: 'skeletal',
  ossos: 'skeletal',
  os: 'skeletal',
  bone: 'skeletal',
  bones: 'skeletal',
  musculo: 'muscular',
  musculos: 'muscular',
  musculus: 'muscular',
  musculi: 'muscular',
  muscle: 'muscular',
  muscles: 'muscular',
  arteria: 'vascular',
  arterias: 'vascular',
  arteriae: 'vascular',
  artery: 'vascular',
  arteries: 'vascular',
  veia: 'vascular',
  veias: 'vascular',
  vena: 'vascular',
  venae: 'vascular',
  vein: 'vascular',
  veins: 'vascular',
  vaso: 'vascular',
  vasos: 'vascular',
  vessel: 'vascular',
  vessels: 'vascular',
  nervo: 'nervous',
  nervos: 'nervous',
  nervus: 'nervous',
  nervi: 'nervous',
  nerve: 'nervous',
  nerves: 'nervous',
  plexo: 'nervous',
  plexus: 'nervous',
  orgao: 'organs',
  orgaos: 'organs',
  organ: 'organs',
  organs: 'organs',
  organum: 'organs',
  glandula: 'organs',
  gland: 'organs',
};

const EXTRA_STRUCTURE_ALIASES = [
  {
    system: 'skeletal',
    match: /hip bone|osso do quadril|os coxae/i,
    aliases: ['osso iliaco', 'osso coxal', 'os coxae', 'ilio', 'ilium'],
  },
];

export function normalizeAnatomyText(value) {
  if (typeof value !== 'string') return '';
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function detectStructureSide(structure) {
  if (!structure) return null;
  const id = String(structure.id || '').toLowerCase();
  if (id.endsWith('.l') || id.endsWith('_l') || id.includes('.l_')) return 'left';
  if (id.endsWith('.r') || id.endsWith('_r') || id.includes('.r_')) return 'right';

  const names = [structure.names?.pt, structure.names?.en, structure.names?.la]
    .filter(Boolean)
    .map(normalizeAnatomyText);

  for (const name of names) {
    const tokens = name.split(' ');
    if (tokens.some((tok) => SIDE_TOKENS_LEFT.has(tok))) return 'left';
    if (tokens.some((tok) => SIDE_TOKENS_RIGHT.has(tok))) return 'right';
  }
  return null;
}

function stripSideTokens(normalized) {
  if (!normalized) return '';
  const tokens = normalized.split(' ').filter(
    (tok) => !SIDE_TOKENS_LEFT.has(tok) && !SIDE_TOKENS_RIGHT.has(tok),
  );
  return tokens.join(' ').trim();
}

function getDisplayLabel(names, language) {
  if (!names) return '';
  return names[language] ?? names.pt ?? names.en ?? names.la ?? '';
}

function expandLandmarkVariants(normalized) {
  const variants = new Set([normalized]);
  const words = normalized.split(' ');

  // Variação simples singular/plural na primeira palavra (ex.: condilo <-> condilos, trocanter <-> trocanteres)
  if (words.length >= 2) {
    const first = words[0];
    const rest = words.slice(1).join(' ');
    if (first.endsWith('s') && first.length > 4) {
      variants.add(`${first.slice(0, -1)} ${rest}`);
    } else if (first.endsWith('r') && first.length >= 5) {
      variants.add(`${first}es ${rest}`);
    } else if (!first.endsWith('s')) {
      variants.add(`${first}s ${rest}`);
    }
  }
  return [...variants];
}

function isTermValid(normalized, { allowShortLandmark = false } = {}) {
  if (!normalized || normalized.length < MIN_TERM_LENGTH) return false;
  const words = normalized.split(' ');
  if (words.length > MAX_NGRAM_WORDS) return false;
  if (words.length === 1 && AMBIGUOUS_SINGLE_TERMS.has(normalized)) {
    return false;
  }
  if (!allowShortLandmark && words.every((w) => AMBIGUOUS_SINGLE_TERMS.has(w))) {
    return false;
  }
  return true;
}

function stripGenericPrefix(normalized) {
  if (!normalized) return '';
  const words = normalized.split(' ');
  if (words.length >= 2 && GENERIC_PREFIX_TOKENS.has(words[0])) {
    return words.slice(1).join(' ').trim();
  }
  return '';
}

/**
 * Constrói o índice de termos anatômicos clicáveis para a conversa atual.
 */
export function buildAnatomyLinkIndex({
  catalog = [],
  selectedStructure = null,
  landmarks = [],
  labSpecimen = null,
  labGuideItems = null,
  labExamMode = false,
  revealedLabPinIds = null,
  anatomyLanguage,
  language = 'pt',
} = {}) {
  const displayLanguage = anatomyLanguage ?? language;
  const termMap = new Map();
  let maxWords = 1;

  const selectedId = selectedStructure?.id ?? null;
  const selectedSide = detectStructureSide(selectedStructure);

  // Termos da própria estrutura selecionada não devem virar link de estrutura
  const selfExcludedTerms = new Set();
  if (selectedStructure?.names) {
    for (const raw of [
      selectedStructure.names.pt,
      selectedStructure.names.en,
      selectedStructure.names.la,
    ]) {
      const norm = normalizeAnatomyText(raw);
      if (norm) {
        selfExcludedTerms.add(norm);
        const base = stripSideTokens(norm);
        if (base) selfExcludedTerms.add(base);
      }
    }
  }

  const registerTerm = (normalized, entry, { allowOverride = false } = {}) => {
    const existing = termMap.get(normalized);
    if (existing) {
      if (entry.priority > existing.priority) {
        termMap.set(normalized, entry);
      } else if (entry.priority === existing.priority && allowOverride) {
        termMap.set(normalized, entry);
      }
      return;
    }
    termMap.set(normalized, entry);
    const wordCount = normalized.split(' ').length;
    if (wordCount > maxWords) maxWords = wordCount;
  };

  // 1. Acidentes anatômicos da estrutura dona da resposta (prioridade máxima = 30)
  if (Array.isArray(landmarks)) {
    for (const landmark of landmarks) {
      if (!landmark?.id || !landmark.names) continue;
      const label = getDisplayLabel(landmark.names, displayLanguage);
      const entry = {
        kind: 'landmark',
        id: landmark.id,
        label,
        landmark,
        ownerStructure: selectedStructure ?? null,
        priority: 30,
      };
      for (const raw of [landmark.names.pt, landmark.names.en, landmark.names.la]) {
        const norm = normalizeAnatomyText(raw);
        if (!isTermValid(norm, { allowShortLandmark: true })) continue;
        for (const variant of expandLandmarkVariants(norm)) {
          if (isTermValid(variant, { allowShortLandmark: true })) {
            registerTerm(variant, entry);
          }
        }
      }
    }
  }

  // 2. Modo Laboratório: itens do roteiro canônico (ou fallback para specimen.pins)
  if (labSpecimen) {
    const pins =
      Array.isArray(labGuideItems) && labGuideItems.length > 0
        ? labGuideItems
        : Array.isArray(labSpecimen.pins)
          ? labSpecimen.pins
          : [];
    for (const pin of pins) {
      if (!pin?.id || pin.id === selectedId) continue;
      if (labExamMode && !revealedLabPinIds?.has(pin.id)) continue;

      const label = getDisplayLabel(pin.names, displayLanguage);
      const entry = {
        kind: 'labPin',
        id: pin.id,
        label,
        pin,
        priority: 20,
      };
      for (const raw of [pin.names?.pt, pin.names?.en, pin.names?.la]) {
        const norm = normalizeAnatomyText(raw);
        if (!isTermValid(norm)) continue;
        if (selfExcludedTerms.has(norm)) continue;
        registerTerm(norm, entry);
      }
    }
    return { termMap, maxWords };
  }

  // 3. Modo Atlas: estruturas do catálogo 3D (com lateralidade inteligente)
  if (Array.isArray(catalog)) {
    for (const structure of catalog) {
      if (!structure?.id || structure.id === selectedId || !structure.names) continue;

      const itemSide = detectStructureSide(structure);
      const sideMatchesSelected = Boolean(selectedSide && itemSide && itemSide === selectedSide);
      const label = getDisplayLabel(structure.names, displayLanguage);

      const exactEntry = {
        kind: 'structure',
        id: structure.id,
        label,
        structure,
        priority: 15,
      };

      const baseEntry = {
        kind: 'structure',
        id: structure.id,
        label,
        structure,
        // Prefere o mesmo lado da estrutura selecionada ao resolver termos sem lateralidade
        priority: sideMatchesSelected ? 12 : itemSide === 'right' ? 10 : 9,
      };

      for (const raw of [structure.names.pt, structure.names.en, structure.names.la]) {
        const norm = normalizeAnatomyText(raw);
        if (isTermValid(norm) && !selfExcludedTerms.has(norm)) {
          registerTerm(norm, exactEntry);
        }

        const base = stripSideTokens(norm);
        if (base && base !== norm && isTermValid(base) && !selfExcludedTerms.has(base)) {
          registerTerm(base, baseEntry);
        }

        // Nome específico sem prefixo genérico (ex.: "musculo piriforme" -> "piriforme")
        const withoutPrefix = stripGenericPrefix(base || norm);
        if (
          withoutPrefix &&
          withoutPrefix.length >= 5 &&
          isTermValid(withoutPrefix) &&
          !selfExcludedTerms.has(withoutPrefix)
        ) {
          registerTerm(withoutPrefix, baseEntry);
        }
      }

      // Sinônimos anatômicos consagrados (ex.: "osso ilíaco" / "ílio" -> Osso do Quadril)
      const combinedNames = `${structure.names.pt || ''} ${structure.names.en || ''} ${structure.names.la || ''}`;
      for (const aliasDef of EXTRA_STRUCTURE_ALIASES) {
        if (structure.system === aliasDef.system && aliasDef.match.test(combinedNames)) {
          for (const alias of aliasDef.aliases) {
            if (isTermValid(alias) && !selfExcludedTerms.has(alias)) {
              registerTerm(alias, baseEntry);
            }
          }
        }
      }
    }
  }

  return { termMap, maxWords };
}

/**
 * Tokeniza o texto preservando offsets exatos [start, end] no texto original.
 */
function tokenizeWithOffsets(text) {
  const tokens = [];
  const wordRegex = /[\p{L}\p{N}]+/gu;
  for (const match of text.matchAll(wordRegex)) {
    const raw = match[0];
    const start = match.index ?? 0;
    const end = start + raw.length;
    const norm = raw
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    if (norm) {
      tokens.push({ norm, start, end });
    }
  }
  return tokens;
}

/**
 * Divide um texto plano em segmentos [{ type: 'text', value } | { type: 'entity', value, entry }].
 */
export function linkAnatomyEntities(text, index) {
  if (!text || !index || !index.termMap || index.termMap.size === 0) {
    return [{ type: 'text', value: text }];
  }

  const tokens = tokenizeWithOffsets(text);
  if (tokens.length === 0) {
    return [{ type: 'text', value: text }];
  }

  const { termMap, maxWords } = index;
  const segments = [];
  let cursor = 0;
  let i = 0;

  while (i < tokens.length) {
    const maxLen = Math.min(maxWords, tokens.length - i);
    let matchedEntry = null;
    let matchedLen = 0;

    for (let len = maxLen; len >= 1; len -= 1) {
      // Garante que palavras do n-gram não atravessem pontuação forte (.,;:!?()\n)
      if (len > 1) {
        let crossesPunctuation = false;
        for (let k = i; k < i + len - 1; k += 1) {
          const between = text.slice(tokens[k].end, tokens[k + 1].start);
          if (!/^[\s-]+$/.test(between)) {
            crossesPunctuation = true;
            break;
          }
        }
        if (crossesPunctuation) continue;
      }

      const candidate = tokens
        .slice(i, i + len)
        .map((t) => t.norm)
        .join(' ');
      if (len === 1 && AMBIGUOUS_SINGLE_TERMS.has(candidate)) {
        continue;
      }
      const entry = termMap.get(candidate);
      if (entry) {
        // Restrição obrigatória por prefixo de categoria (ex.: "osso ilíaco" nunca pode linkar para Músculo Ilíaco)
        if (entry.kind === 'structure' && entry.structure?.system) {
          const ownPrefixSystem = CATEGORY_PREFIX_TO_SYSTEM[tokens[i].norm] ?? null;
          let prevPrefixSystem = null;
          if (!ownPrefixSystem && i > 0) {
            const gapBefore = text.slice(tokens[i - 1].end, tokens[i].start);
            if (/^[\s-]+$/.test(gapBefore)) {
              prevPrefixSystem = CATEGORY_PREFIX_TO_SYSTEM[tokens[i - 1].norm] ?? null;
            }
          }
          const requiredSystem = ownPrefixSystem ?? prevPrefixSystem;
          if (requiredSystem && entry.structure.system !== requiredSystem) {
            continue;
          }
        }
        matchedEntry = entry;
        matchedLen = len;
        break;
      }
    }

    if (matchedEntry) {
      const start = tokens[i].start;
      const end = tokens[i + matchedLen - 1].end;
      if (start > cursor) {
        segments.push({ type: 'text', value: text.slice(cursor, start) });
      }
      segments.push({
        type: 'entity',
        value: text.slice(start, end),
        entry: matchedEntry,
      });
      cursor = end;
      i += matchedLen;
    } else {
      i += 1;
    }
  }

  if (cursor < text.length) {
    segments.push({ type: 'text', value: text.slice(cursor) });
  }

  return segments;
}
