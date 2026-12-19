import { Check, Layers, ListChecks, RotateCcw, Scissors } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { translations } from '../../i18n/translations';

const VIEW_PRESETS = ['front', 'back', 'right', 'left'];

export function CameraBar({
  uiLanguage = 'pt',
  studyDockOpen,
  currentSystem,
  explodeMode,
  explodeIntensity = 0.5,
  cutActive = false,
  cutPanelOpen = false,
  multiSelectMode = false,
  selectedCount = 0,
  detachedCount = 0,
  inline = false,
  onPreset,
  onExplodeSystem,
  onRestoreExploded,
  onChangeExplodeIntensity,
  onToggleCutPanel,
  onToggleMultiSelect,
  onReturnAllDetached,
}) {
  const t = translations[uiLanguage] ?? translations.pt;
  const [viewMenuOpen, setViewMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState('front');
  const viewMenuRef = useRef(null);

  useEffect(() => {
    if (!viewMenuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (viewMenuRef.current && !viewMenuRef.current.contains(event.target)) {
        setViewMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setViewMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [viewMenuOpen]);

  const isExploded = explodeMode === 'all' || explodeMode === 'layers';
  const hasTools = Boolean(
    currentSystem || isExploded || onToggleCutPanel || onToggleMultiSelect || detachedCount > 0,
  );
  const intensityPercent = Math.round(explodeIntensity * 100);

  const explodeSlider = onChangeExplodeIntensity ? (
    <div
      aria-hidden={!isExploded}
      className={`mb-2 flex justify-center transition-all duration-200 ease-out ${
        isExploded
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-1.5 scale-95 opacity-0'
      }`}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-white/12 bg-zinc-900/95 px-3 py-1.5 shadow-xl">
        <span className="text-[11px] font-medium text-zinc-400 select-none">
          {explodeMode === 'layers' ? t.layersCombineLabel : t.separationLabel}
        </span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={explodeIntensity}
          tabIndex={isExploded ? 0 : -1}
          aria-label={t.separationIntensityAria}
          onChange={(e) => onChangeExplodeIntensity(parseFloat(e.target.value))}
          className="h-1 w-28 cursor-pointer appearance-none rounded-full bg-zinc-700 accent-white sm:w-32"
        />
        <span className="w-8 text-right font-mono text-[11px] tabular-nums text-zinc-200">
          {intensityPercent}%
        </span>
      </div>
    </div>
  ) : null;

  const pillBar = (
    <div className="pointer-events-auto relative flex max-w-full items-center gap-0.5 rounded-full border border-white/12 bg-zinc-900/95 p-1 shadow-xl">
      {(currentSystem || isExploded) && (
        <button
          type="button"
          onClick={isExploded ? onRestoreExploded : onExplodeSystem}
          title={isExploded ? t.restoreSystemLabel : t.explodeSystemLabel}
          className={`flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
            isExploded
              ? 'border-white/15 bg-white/12 text-white'
              : 'border-transparent text-zinc-300 hover:bg-white/8 hover:text-white'
          }`}
        >
          {isExploded ? (
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <Layers className="h-3.5 w-3.5 shrink-0" />
          )}
          <span className="sm:hidden">
            {isExploded ? t.restoreExplodedLabel : t.separateShort}
          </span>
          <span className="hidden sm:inline">
            {isExploded ? t.restoreSystemLabel : t.explodeSystemLabel}
          </span>
        </button>
      )}
      {onToggleMultiSelect && (
        <button
          type="button"
          onClick={onToggleMultiSelect}
          aria-pressed={multiSelectMode}
          title={
            multiSelectMode
              ? t.multiSelectDisableTooltip
              : t.multiSelectEnableTooltip
          }
          className={`flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
            multiSelectMode
              ? 'border-white/25 bg-white/15 text-white'
              : 'border-transparent text-zinc-300 hover:bg-white/8 hover:text-white'
          }`}
        >
          <ListChecks className="h-3.5 w-3.5 shrink-0" />
          <span>{t.multiSelectShort}</span>
          {selectedCount >= 2 && (
            <span className="rounded-full bg-white/15 px-1.5 py-0.2 text-[10px] font-semibold tabular-nums text-white">
              {selectedCount}
            </span>
          )}
        </button>
      )}
      {detachedCount > 0 && onReturnAllDetached && (
        <button
          type="button"
          onClick={onReturnAllDetached}
          title={t.returnAllDetachedTooltip}
          className="flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 sm:px-3"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          <span className="sm:hidden">{t.returnAllDetachedShort}</span>
          <span className="hidden sm:inline">{t.returnAllDetachedLabel}</span>
        </button>
      )}
      {onToggleCutPanel && (
        <button
          type="button"
          onClick={onToggleCutPanel}
          title={t.cutPanelTitle}
          className={`flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
            cutActive || cutPanelOpen
              ? 'border-white/15 bg-white/12 text-white'
              : 'border-transparent text-zinc-300 hover:bg-white/8 hover:text-white'
          }`}
        >
          <Scissors className="h-3.5 w-3.5 shrink-0" />
          <span>{t.cutButton}</span>
        </button>
      )}

      {hasTools && (
        <span className="mx-1 h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />
      )}

      {/* Botão Vista ▾ com popover suave acima do dock */}
      <div ref={viewMenuRef} className="relative">
        <button
          type="button"
          onClick={() => setViewMenuOpen((prev) => !prev)}
          aria-expanded={viewMenuOpen}
          aria-haspopup="menu"
          className={`flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
            viewMenuOpen
              ? 'border-white/15 bg-white/12 text-white'
              : 'border-transparent text-zinc-300 hover:bg-white/8 hover:text-white'
          }`}
        >
          <span>{t.cameraViewButton}</span>
          <span aria-hidden="true" className="text-[10px] leading-none text-zinc-400">
            ▾
          </span>
        </button>

        <div
          role="menu"
          aria-hidden={!viewMenuOpen}
          className={`absolute bottom-full right-0 z-30 mb-2 min-w-[132px] origin-bottom rounded-2xl border border-white/12 bg-zinc-900/98 p-1 shadow-2xl transition-all duration-150 ease-out sm:left-1/2 sm:right-auto sm:-translate-x-1/2 ${
            viewMenuOpen
              ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-1.5 scale-95 opacity-0'
          }`}
        >
          {VIEW_PRESETS.map((preset) => {
            const isSelected = activeView === preset;
            return (
              <button
                key={preset}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                tabIndex={viewMenuOpen ? 0 : -1}
                onClick={() => {
                  setActiveView(preset);
                  onPreset(preset);
                  setViewMenuOpen(false);
                }}
                className={`flex min-h-[34px] w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium transition ${
                  isSelected
                    ? 'border-white/15 bg-white/12 text-white'
                    : 'border-transparent text-zinc-300 hover:bg-white/6 hover:text-white'
                }`}
              >
                <span>{t.cameraPresets[preset]}</span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-zinc-200" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resetar câmera (apenas ícone com tooltip) */}
      <button
        type="button"
        onClick={() => {
          setActiveView('front');
          setViewMenuOpen(false);
          onPreset('reset');
        }}
        aria-label={t.resetCameraTooltip}
        title={t.resetCameraTooltip}
        className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full text-zinc-300 transition hover:bg-white/10 hover:text-white"
      >
        <RotateCcw className="h-3.5 w-3.5 shrink-0" />
      </button>
    </div>
  );

  if (inline) {
    return (
      <div className="pointer-events-none mb-2 flex flex-col items-center px-3 xl:hidden">
        {explodeSlider}
        {pillBar}
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 z-10 flex-col items-center px-3 transition-all duration-200 ease-out ${
        studyDockOpen
          ? 'hidden xl:bottom-4 xl:flex'
          : 'hidden md:bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:flex lg:bottom-4'
      }`}
    >
      {explodeSlider}
      {pillBar}
    </div>
  );
}
