import { useEffect, useState } from 'react';
import { getAnatomyName } from '../../i18n/localeHelpers';
import { buildCalibrationExport, hasValidatedPin } from '../../utils/labCalibration';

/** Barra dev-only do calibrador de pins (renderizada apenas com `import.meta.env.DEV` + `?calibrate=1`). */
export function LabCalibrationBar({
  specimenId,
  items,
  selectedId,
  anatomyLanguage = 'pt',
  captures,
  warning = null,
  onDismissWarning,
  getCanonicalPins,
  onUndo,
}) {
  const [copyStatus, setCopyStatus] = useState(null);
  const selectedItem = (items ?? []).find((item) => item.id === selectedId) ?? null;
  const capture = selectedItem ? captures?.[specimenId]?.[selectedItem.id] : null;
  const isValidated = hasValidatedPin(selectedItem);
  const exportData = buildCalibrationExport(captures, getCanonicalPins);
  const totalCaptures = Object.values(exportData).reduce((sum, list) => sum + list.length, 0);
  const displayNumber = capture?.number ?? selectedItem?.number ?? null;

  useEffect(() => {
    if (!copyStatus) return undefined;
    const timer = setTimeout(() => setCopyStatus(null), 2200);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  useEffect(() => {
    if (!warning) return undefined;
    const timer = setTimeout(() => onDismissWarning?.(), 2600);
    return () => clearTimeout(timer);
  }, [onDismissWarning, warning]);

  const handleCopy = async () => {
    const text = JSON.stringify(exportData, null, 2);
    console.info('[Morfos 3D · Pin Calibration]\n' + text);
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('Copiado!');
    } catch {
      setCopyStatus('Falhou — veja o console');
    }
  };

  return (
    <div className="pointer-events-auto fixed bottom-3 left-1/2 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 flex-wrap items-center gap-2 rounded-xl border border-fuchsia-400/40 bg-zinc-950/95 px-3 py-2 font-mono text-[11px] text-zinc-200 shadow-2xl">
      <span className="font-bold text-fuchsia-300">CALIBRAR</span>
      {selectedItem ? (
        <>
          <span className="max-w-56 truncate" title={selectedItem.id}>
            {displayNumber != null ? `#${displayNumber} ` : ''}
            {getAnatomyName(selectedItem, anatomyLanguage)}
            <span className="text-zinc-500"> ({selectedItem.id})</span>
          </span>
          <span className="text-cyan-300">
            {capture
              ? `pin2d [${capture.pin2d.map((v) => v.toFixed(3)).join(', ')}]`
              : isValidated
                ? 'Validado · Shift + Alt + Clique para recapturar'
                : 'Alt + Clique na peça'}
          </span>
        </>
      ) : (
        <span className="text-zinc-400">Selecione uma estrutura no roteiro</span>
      )}
      <button
        type="button"
        disabled={!capture}
        onClick={() => onUndo?.(selectedItem?.id)}
        className="rounded-md border border-white/15 px-2 py-0.5 transition enabled:hover:border-white/40 disabled:opacity-40"
      >
        Limpar este ponto
      </button>
      <button
        type="button"
        disabled={totalCaptures === 0}
        onClick={handleCopy}
        className="rounded-md border border-fuchsia-400/50 px-2 py-0.5 text-fuchsia-200 transition enabled:hover:bg-fuchsia-400/15 disabled:opacity-40"
      >
        Copiar JSON dos novos pins · {totalCaptures}
      </button>
      {warning && <span className="text-amber-300">{warning}</span>}
      {copyStatus && <span className="text-emerald-300">{copyStatus}</span>}
    </div>
  );
}
