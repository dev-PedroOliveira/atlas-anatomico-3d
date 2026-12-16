import { BookOpen, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';
import { translations } from '../../i18n/translations';

export function StudyDock({
  open = true,
  uiLanguage = 'pt',
  selectedTitle,
  cameraBar,
  onClose,
  structureContent,
}) {
  const t = translations[uiLanguage] ?? translations.pt;
  // Estados de altura no celular e tablet: 'peek' (mínimo), 'half' (padrão), 'full' (expandido)
  const [sheetSize, setSheetSize] = useState('half');

  const cycleSize = () => {
    setSheetSize((prev) => (prev === 'half' ? 'full' : prev === 'full' ? 'peek' : 'half'));
  };

  const toggleExpand = () => {
    setSheetSize((prev) => (prev === 'full' ? 'half' : 'full'));
  };

  const togglePeek = () => {
    setSheetSize((prev) => (prev === 'peek' ? 'half' : 'peek'));
  };

  const heightClass =
    sheetSize === 'peek'
      ? 'max-h-[4.75rem]'
      : sheetSize === 'full'
        ? 'max-h-[78dvh]'
        : 'max-h-[45dvh] md:max-h-[42dvh]';

  return (
    <aside
      aria-hidden={!open}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 flex flex-col transition-all duration-200 ease-out md:inset-x-auto md:bottom-3 md:left-1/2 md:w-[min(680px,calc(100vw-2rem))] md:-translate-x-1/2 xl:bottom-16 xl:left-auto xl:right-4 xl:top-28 xl:w-[352px] xl:translate-x-0 2xl:w-[364px] ${
        open
          ? 'translate-y-0 opacity-100 xl:translate-x-0'
          : 'translate-y-4 opacity-0 xl:translate-y-0 xl:translate-x-4'
      }`}
    >
      {open && sheetSize !== 'full' && cameraBar}
      <section
        className={`flex flex-col overflow-hidden rounded-t-3xl border border-b-0 border-white/12 bg-zinc-900/98 pb-[env(safe-area-inset-bottom)] shadow-2xl shadow-black/70 transition-[max-height] duration-200 ease-out md:rounded-2xl md:border-b md:pb-0 xl:h-full xl:max-h-none ${
          open ? 'pointer-events-auto' : 'pointer-events-none'
        } ${heightClass}`}
      >
        {/* Alça superior tocável (apenas celular e tablet) */}
        <button
          type="button"
          onClick={cycleSize}
          aria-label={t.studyResizeAria}
          className="flex w-full items-center justify-center pt-2.5 pb-1 xl:hidden"
        >
          <span className="h-1 w-10 rounded-full bg-white/25" />
        </button>

        {/* Cabeçalho exclusivo de Estrutura */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-zinc-300" />
            <h2 className="shrink-0 text-xs font-semibold text-zinc-100">
              {t.studyStructureTab}
            </h2>
            {sheetSize === 'peek' && selectedTitle && (
              <span className="truncate text-xs text-zinc-400 xl:hidden">
                · {selectedTitle}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={sheetSize === 'peek' ? togglePeek : toggleExpand}
              aria-label={sheetSize === 'full' ? t.studyCollapseAria : t.studyExpandAria}
              title={sheetSize === 'full' ? t.studyCollapseAria : t.studyExpandAria}
              className="flex h-8 w-8 items-center justify-center rounded-xl text-zinc-400 transition hover:bg-white/10 hover:text-white xl:hidden"
            >
              {sheetSize === 'full' ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronUp className="h-4 w-4" />
              )}
            </button>

            {sheetSize !== 'peek' && (
              <button
                type="button"
                onClick={togglePeek}
                aria-label={t.studyMinimizeAria}
                title={t.studyMinimizeTooltip}
                className="flex h-8 items-center justify-center rounded-xl px-2 text-[11px] font-medium text-zinc-400 transition hover:bg-white/10 hover:text-white xl:hidden"
              >
                {t.studyView3dShort}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={t.studyClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Conteúdo rolável da ficha técnica */}
        <div
          className={`custom-scrollbar min-h-0 flex-1 overflow-y-auto ${
            sheetSize === 'peek' ? 'hidden xl:block' : 'block'
          }`}
        >
          {structureContent}
        </div>
      </section>
    </aside>
  );
}
