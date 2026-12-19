import { Download } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { translations } from '../../i18n/translations';
import {
  canPromptInstall,
  getInstallPlatform,
  isStandalone,
  promptInstall,
  subscribeInstall,
  wasInstalled,
} from '../../utils/pwa';

/** Instala com um clique quando o navegador permite; senão, mostra o passo a passo do aparelho. */
export function InstallButton({ language = 'pt' }) {
  const t = translations[language] ?? translations.pt;
  const canPrompt = useSyncExternalStore(subscribeInstall, canPromptInstall);
  const installed = useSyncExternalStore(subscribeInstall, wasInstalled);
  const [helpOpen, setHelpOpen] = useState(false);
  const rootRef = useRef(null);
  const showHelp = helpOpen && !canPrompt;

  useEffect(() => {
    if (!showHelp) return undefined;
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setHelpOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setHelpOpen(false);
    };
    // Captura: o canvas 3D pode interromper a propagação
    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showHelp]);

  if (installed || isStandalone()) return null;

  return (
    <div ref={rootRef} className="relative hidden sm:block">
      <button
        type="button"
        onClick={canPrompt ? promptInstall : () => setHelpOpen((open) => !open)}
        aria-expanded={canPrompt ? undefined : helpOpen}
        aria-label={t.installApp}
        title={t.installApp}
        className="flex h-9 w-9 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-zinc-900/95 text-xs font-medium text-zinc-300 shadow-lg transition hover:border-white/25 hover:text-white xl:w-auto xl:px-3"
      >
        <Download className="h-4 w-4" />
        <span className="hidden xl:inline">{t.installApp}</span>
      </button>
      {showHelp && (
        <p
          role="status"
          className="fixed inset-x-3 top-28 z-40 mx-auto max-w-xs rounded-2xl border border-white/12 bg-zinc-900/98 p-3 text-xs leading-relaxed text-zinc-200 shadow-2xl"
        >
          {t.installHelp[getInstallPlatform()]}
        </p>
      )}
    </div>
  );
}
