// Calibrador de pins do Laboratório — estritamente dev-only (`import.meta.env.DEV` + `?calibrate=1`).
// Os pins canônicos usam `pin2d: [x, y]` no espaço local do wrapper normalizado de SectionPieceScene
// (reprojetados na superfície por raycast ao longo de -Z). As capturas seguem exatamente esse formato.

const round3 = (value) => Number(value.toFixed(3));

export function isLabCalibrationEnabled(isDev, search) {
  if (!isDev) return false;
  try {
    return new URLSearchParams(search ?? '').get('calibrate') === '1';
  } catch {
    return false;
  }
}

/** Converte um ponto local do wrapper normalizado no campo de coordenada canônico. */
export function toCanonicalPinCoords(localPoint) {
  return { pin2d: [round3(localPoint.x), round3(localPoint.y)] };
}

/**
 * Número do pin para a captura: mantém o número existente ou atribui um temporário
 * (maior número entre itens e capturas anteriores + 1).
 */
export function resolveCalibrationNumber(items, overrides, id) {
  const item = (items ?? []).find((entry) => entry.id === id);
  if (typeof item?.number === 'number') return item.number;
  if (typeof overrides?.[id]?.number === 'number') return overrides[id].number;
  const numbers = [
    ...(items ?? []).map((entry) => entry.number),
    ...Object.values(overrides ?? {}).map((capture) => capture.number),
  ].filter((value) => typeof value === 'number');
  return (numbers.length > 0 ? Math.max(...numbers) : 0) + 1;
}

/** Aplica as capturas da sessão aos itens do roteiro (somente preview em memória). */
export function applyCalibrationOverrides(items, overrides) {
  const list = items ?? [];
  if (!overrides || Object.keys(overrides).length === 0) return list;
  return list.map((item) => {
    const capture = overrides[item.id];
    if (!capture) return item;
    return { ...item, ...capture, hasPin: true };
  });
}

/** Pin já validado no dado canônico (pin2d, pin 3D ou position). */
export function hasValidatedPin(item) {
  if (!item) return false;
  return (
    (Array.isArray(item.pin2d) && item.pin2d.length === 2) ||
    (Array.isArray(item.pin) && item.pin.length === 3) ||
    Array.isArray(item.position)
  );
}

/** Alterações exigem Shift + Alt quando a estrutura já tem pin validado; Alt simples nas demais. */
export function canCaptureCalibration(item, { altKey = false, shiftKey = false } = {}) {
  if (!altKey) return false;
  return hasValidatedPin(item) ? shiftKey : true;
}

/**
 * Exporta `{ [specimenId]: [pin] }` no formato exato de `src/data/labSpecimens.js`
 * (`{ id, groupId, system, number, pin2d, names }`), somente com os pontos calibrados na sessão.
 */
export function buildCalibrationExport(capturesBySpecimen, getCanonicalPins = () => []) {
  const result = {};
  for (const [specimenId, overrides] of Object.entries(capturesBySpecimen ?? {})) {
    const entries = Object.entries(overrides ?? {});
    if (entries.length === 0) continue;
    const canonical = getCanonicalPins(specimenId) ?? [];
    result[specimenId] = entries.map(([id, capture]) => {
      const base = canonical.find((pin) => pin.id === id) ?? {};
      const pin = { id };
      if (base.groupId !== undefined) pin.groupId = base.groupId;
      if (base.system !== undefined) pin.system = base.system;
      pin.number = capture.number;
      pin.pin2d = capture.pin2d;
      if (base.names !== undefined) pin.names = base.names;
      return pin;
    });
  }
  return result;
}
