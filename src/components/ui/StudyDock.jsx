import { BookOpen, ChevronDown, ChevronUp, Focus, Layers, RotateCcw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { translations } from '../../i18n/translations';

const DEFAULT_EXPANDED_VH = 44;
const MIN_DRAG_VH = 10;
const MAX_DRAG_VH = 78;
const PEEK_SNAP_THRESHOLD_VH = 16;

export function StudyDock({
  open = true,
  uiLanguage = 'pt',
  selectedKey = null,
  selectedTitle,
  hasSelection = false,
  isIsolated = false,
  isDetached = false,
  onToggleIsolate,
  onDetach,
  onRestoreDetached,
  onMobileCoverageChange,
  cameraBar,
  onClose,
  structureContent,
}) {
  const t = translations[uiLanguage] ?? translations.pt;

  // No celular/tablet (< xl): inicia sempre em modo 'peek' compacto; arraste livre define heightVh exato
  const [sheetState, setSheetState] = useState({
    mode: 'peek',
    heightVh: DEFAULT_EXPANDED_VH,
    isDragging: false,
  });

  const [prevTrack, setPrevTrack] = useState({ open, selectedKey });
  if (prevTrack.open !== open || prevTrack.selectedKey !== selectedKey) {
    setPrevTrack({ open, selectedKey });
    if (open) {
      setSheetState((prev) =>
        prev.mode === 'peek' && !prev.isDragging
          ? prev
          : { mode: 'peek', heightVh: DEFAULT_EXPANDED_VH, isDragging: false },
      );
    }
  }

  const dragRef = useRef({
    active: false,
    pointerId: null,
    startY: 0,
    moved: false,
    lastVh: DEFAULT_EXPANDED_VH,
  });

  const isPeek = sheetState.mode === 'peek';
  const activeVh = sheetState.heightVh;
  const reportedCoverage =
    !open || (isPeek && !sheetState.isDragging)
      ? 0
      : Math.min(0.75, Math.max(0, activeVh / 100));

  useEffect(() => {
    onMobileCoverageChange?.(reportedCoverage);
  }, [onMobileCoverageChange, reportedCoverage]);

  useEffect(() => {
    return () => {
      onMobileCoverageChange?.(0);
    };
  }, [onMobileCoverageChange]);

  const handleDragPointerDown = (e) => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1280) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      moved: false,
      lastVh: isPeek ? 12 : activeVh,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleDragPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    const deltaY = e.clientY - drag.startY;
    if (!drag.moved && Math.abs(deltaY) < 6) return;
    drag.moved = true;
    const viewportH = Math.max(window.innerHeight || 1, 1);
    const nextVh = Math.min(
      MAX_DRAG_VH,
      Math.max(MIN_DRAG_VH, ((viewportH - e.clientY) / viewportH) * 100),
    );
    drag.lastVh = nextVh;
    setSheetState({ mode: 'custom', heightVh: nextVh, isDragging: true });
  };

  const handleDragEnd = (e) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignora se o ponteiro já foi liberado
    }

    if (!drag.moved) {
      // Toque curto alterna peek <-> 44dvh
      setSheetState((prev) =>
        prev.mode === 'peek'
          ? { mode: 'custom', heightVh: DEFAULT_EXPANDED_VH, isDragging: false }
          : { mode: 'peek', heightVh: DEFAULT_EXPANDED_VH, isDragging: false },
      );
      return;
    }

    if (drag.lastVh < PEEK_SNAP_THRESHOLD_VH) {
      setSheetState({ mode: 'peek', heightVh: DEFAULT_EXPANDED_VH, isDragging: false });
    } else {
      setSheetState({
        mode: 'custom',
        heightVh: Math.round(drag.lastVh * 10) / 10,
        isDragging: false,
      });
    }
  };

  const handleExpandToDefault = () => {
    setSheetState({ mode: 'custom', heightVh: DEFAULT_EXPANDED_VH, isDragging: false });
  };

  const handleCollapseToPeek = () => {
    setSheetState({ mode: 'peek', heightVh: DEFAULT_EXPANDED_VH, isDragging: false });
  };

  const isExpandedNearFull = !isPeek && activeVh >= 68;
  const sheetHeightClass =
    isPeek && !sheetState.isDragging
      ? 'max-h-[4.5rem]'
      : 'h-[var(--sheet-h)] max-h-[78dvh]';

  return (
    <aside
      aria-hidden={!open}
      className={`pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex flex-col transition-all duration-200 ease-out md:inset-x-auto md:bottom-3 md:left-1/2 md:w-[min(680px,calc(100vw-2rem))] md:-translate-x-1/2 xl:bottom-16 xl:left-auto xl:right-4 xl:top-28 xl:w-[352px] xl:translate-x-0 2xl:w-[364px] ${
        open
          ? 'translate-y-0 opacity-100 xl:translate-x-0'
          : 'translate-y-4 opacity-0 xl:translate-y-0 xl:translate-x-4'
      }`}
    >
      {/* Barra de câmera inline apenas em tablet (md..lg), removida no celular (< md) */}
      {open && !isExpandedNearFull && cameraBar && (
        <div className="hidden md:block xl:hidden">{cameraBar}</div>
      )}

      <section
        style={{ '--sheet-h': `${activeVh}dvh` }}
        className={`flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-zinc-900/98 shadow-2xl shadow-black/70 xl:h-full xl:max-h-none ${
          sheetState.isDragging ? 'transition-none' : 'transition-[height,max-height] duration-200 ease-out'
        } ${open ? 'pointer-events-auto' : 'pointer-events-none'} ${sheetHeightClass}`}
      >
        {/* Alça superior com arraste vertical livre real (celular e tablet) */}
        <div
          role="slider"
          tabIndex={open ? 0 : -1}
          aria-label={t.studyResizeAria}
          aria-orientation="vertical"
          aria-valuemin={MIN_DRAG_VH}
          aria-valuemax={MAX_DRAG_VH}
          aria-valuenow={isPeek ? MIN_DRAG_VH : Math.round(activeVh)}
          onPointerDown={handleDragPointerDown}
          onPointerMove={handleDragPointerMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (isPeek) handleExpandToDefault();
              else handleCollapseToPeek();
            }
          }}
          className="flex w-full shrink-0 cursor-ns-resize touch-none select-none items-center justify-center pt-2 pb-1 xl:hidden"
        >
          <span className="h-1 w-10 rounded-full bg-white/30" />
        </div>

        {/* Cabeçalho compacto de 1 linha no modo peek (< xl) */}
        {isPeek && !sheetState.isDragging && (
          <div className="flex items-center justify-between gap-1.5 px-3 pb-2.5 pt-0.5 xl:hidden">
            <button
              type="button"
              onClick={handleExpandToDefault}
              className="min-w-0 flex-1 truncate text-left text-xs font-semibold text-zinc-100"
            >
              {selectedTitle || t.studyStructureTab}
            </button>

            <div className="flex shrink-0 items-center gap-1">
              {hasSelection && onToggleIsolate && (
                <button
                  type="button"
                  onClick={onToggleIsolate}
                  title={isIsolated ? t.exitIsolateButton : t.isolateButton}
                  className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-medium transition ${
                    isIsolated
                      ? 'border-white/25 bg-white/15 text-white'
                      : 'border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Focus className="h-3 w-3 shrink-0" />
                  <span>{isIsolated ? t.contextShort : t.isolateShort}</span>
                </button>
              )}

              {hasSelection && (onDetach || onRestoreDetached) && (
                <button
                  type="button"
                  onClick={isDetached ? onRestoreDetached : onDetach}
                  title={isDetached ? t.returnToBodyTooltip : t.detachTooltip}
                  className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-medium transition ${
                    isDetached
                      ? 'border-white/25 bg-white/15 text-white'
                      : 'border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {isDetached ? (
                    <RotateCcw className="h-3 w-3 shrink-0" />
                  ) : (
                    <Layers className="h-3 w-3 shrink-0" />
                  )}
                  <span>{isDetached ? t.returnShort : t.detachShort}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleExpandToDefault}
                aria-label={t.studyExpandAria}
                title={t.studyExpandAria}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                <ChevronUp className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.studyClose}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Cabeçalho completo (sempre no Desktop xl:, e quando expandido/arrastando no < xl) */}
        <div
          className={`${
            isPeek && !sheetState.isDragging ? 'hidden xl:flex' : 'flex'
          } shrink-0 items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-zinc-300" />
            <h2 className="shrink-0 text-xs font-semibold text-zinc-100">
              {t.studyStructureTab}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={handleCollapseToPeek}
              aria-label={t.studyMinimizeAria}
              title={t.studyMinimizeTooltip}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/10 hover:text-white xl:hidden"
            >
              <ChevronDown className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.studyClose}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Conteúdo rolável da ficha técnica */}
        <div
          className={`custom-scrollbar min-h-0 flex-1 overflow-y-auto ${
            isPeek && !sheetState.isDragging ? 'hidden xl:block' : 'block'
          }`}
        >
          {structureContent}
        </div>
      </section>
    </aside>
  );
}
