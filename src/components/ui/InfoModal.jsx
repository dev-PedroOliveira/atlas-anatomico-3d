import { ExternalLink, MessageSquare, Monitor, Scale, Smartphone, X } from 'lucide-react';
import { LAB_SPECIMENS } from '../../data/labSpecimens';
import { translations } from '../../i18n/translations';

const FEEDBACK_URL = import.meta.env.VITE_FEEDBACK_URL || 'https://tally.so/r/Ge1VXL';

const LICENSE_LINKS = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-NC 4.0': 'https://creativecommons.org/licenses/by-nc/4.0/',
  'CC BY-NC-SA 4.0': 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
};

export function InfoModal({ open, uiLanguage = 'pt', onClose }) {
  const t = translations[uiLanguage] ?? translations.pt;
  const controlItems = t.controlsItems ?? translations.pt.controlsItems;

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 transition-opacity duration-200 ease-out ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      onClick={open ? onClose : undefined}
    >
      <div
        className={`flex max-h-[86dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/98 shadow-2xl transition-all duration-200 ease-out ${
          open ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-[0.97] opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-zinc-400" />
            <h2 className="text-sm font-semibold text-zinc-100">{t.infoModalTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.clearSelection}
            className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="custom-scrollbar space-y-4 overflow-y-auto px-5 py-4 text-xs text-zinc-300">
          {/* Bloco de Feedback */}
          {FEEDBACK_URL && (
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                {t.infoFeedbackSection}
              </h3>
              <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <div className="flex min-w-0 items-start gap-2.5">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p className="leading-relaxed text-zinc-300">{t.infoFeedbackDesc}</p>
                </div>
                <a
                  href={FEEDBACK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  <span>{t.infoFeedbackButton}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          )}

          {/* Projeto e Licença do Código */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t.infoSourceCodeSection}
            </h3>
            <div className="mt-2 space-y-2 rounded-xl border border-white/8 bg-zinc-950/60 p-3 leading-relaxed text-zinc-400">
              <p>
                <strong className="text-zinc-100">{t.appTitle}</strong> — Copyright © 2026{' '}
                <span className="text-zinc-200">Pedro Oliveira</span>.
              </p>
              <p>
                {t.infoOpenSourcePrefix}{' '}
                <a
                  href="https://www.gnu.org/licenses/agpl-3.0.html"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-200 underline decoration-white/30 hover:text-white"
                >
                  GNU AGPL-3.0
                </a>
                {t.infoOpenSourceSuffix}
              </p>
              <a
                href="https://github.com/dev-PedroOliveira/morfos-3d"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-300 underline decoration-white/25 transition hover:text-white"
              >
                <span>{t.infoGithubRepo}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Créditos dos Modelos 3D */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t.creditsSectionTitle} ({t.infoModelsSuffix})
            </h3>
            <div className="mt-2 space-y-2 rounded-xl border border-white/8 bg-zinc-950/60 p-3 leading-relaxed text-zinc-400">
              <p>
                <strong className="text-zinc-200">Z-Anatomy</strong> ({t.infoWholeBodyLayers}) —{' '}
                {t.infoLicensedUnder}{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-200 underline decoration-white/30 hover:text-white"
                >
                  CC BY-SA 4.0
                </a>
                .
              </p>
              <p>
                <strong className="text-zinc-200">BodyParts3D</strong>, © DBCLS —{' '}
                {t.infoBodyPartsBase}{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-200 underline decoration-white/30 hover:text-white"
                >
                  CC BY-SA 2.1 JP
                </a>
                .
              </p>
              {LAB_SPECIMENS.map((specimen) => {
                const credit = specimen.credits;
                if (!credit) return null;
                const licenseUrl = LICENSE_LINKS[credit.license];
                return (
                  <p key={specimen.id}>
                    {credit.url ? (
                      <a
                        href={credit.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-zinc-200 underline decoration-white/25 hover:text-white"
                      >
                        {credit.title}
                      </a>
                    ) : (
                      <strong className="text-zinc-200">{credit.title}</strong>
                    )}{' '}
                    ({credit.author} · {credit.source}) —{' '}
                    {licenseUrl ? (
                      <a
                        href={licenseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-200 underline decoration-white/30 hover:text-white"
                      >
                        {credit.license}
                      </a>
                    ) : (
                      <span className="text-zinc-200">{credit.license}</span>
                    )}
                    .
                  </p>
                );
              })}
            </div>
          </div>

          {/* Controles 3D */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t.controlsSectionTitle}
            </h3>
            <div className="mt-2 space-y-2.5 rounded-xl border border-white/8 bg-zinc-950/60 p-3">
              <div className="flex items-start gap-2.5">
                <Monitor className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" />
                <ul className="space-y-1 leading-relaxed">
                  {controlItems.map((item) => (
                    <li key={item.label}>
                      <strong className="text-zinc-100">{item.label}:</strong> {item.desc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-start gap-2.5 border-t border-white/8 pt-2">
                <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" />
                <p className="leading-relaxed">{t.controlsHintMobile}</p>
              </div>
            </div>
          </div>

          <p className="border-t border-white/8 pt-3 text-[10px] leading-relaxed text-zinc-500">
            {t.infoEducationalDisclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
