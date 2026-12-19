import { BookOpen, Bot, Target } from 'lucide-react';
import { translations } from '../../i18n/translations';

export function StudyActions({
  uiLanguage = 'pt',
  studyDockOpen,
  tutorOpen,
  quizActive,
  showQuiz = true,
  onOpenStudyDock,
  onToggleTutor,
  onToggleQuiz,
}) {
  const t = translations[uiLanguage] ?? translations.pt;
  const hideOnMobile = studyDockOpen || tutorOpen;

  return (
    <div
      className={`pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 items-center justify-between gap-2 sm:inset-x-4 lg:bottom-4 ${
        hideOnMobile ? 'hidden xl:flex' : 'hidden md:flex'
      }`}
    >
      {/* Canto inferior esquerdo: Quiz + Tutor IA */}
      <div className="flex items-center gap-2">
        {showQuiz && (
          <button
            type="button"
            onClick={onToggleQuiz}
            className={`pointer-events-auto flex min-h-[42px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-xl transition ${
              quizActive
                ? 'border-white/25 bg-white/12 text-white'
                : 'border-white/12 bg-zinc-900/95 text-zinc-100 hover:border-white/25 hover:text-white'
            }`}
          >
            <Target className="h-4 w-4 shrink-0" />
            <span>{t.quizButton}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleTutor}
          className={`pointer-events-auto flex min-h-[42px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-xl transition ${
            tutorOpen
              ? 'border-white/25 bg-white/12 text-white'
              : 'border-white/12 bg-zinc-900/95 text-zinc-100 hover:border-white/25 hover:text-white'
          }`}
        >
          <Bot className="h-4 w-4 shrink-0" />
          <span>{t.aiTutorButton}</span>
        </button>
      </div>

      {/* Canto inferior direito: Estrutura */}
      <button
        type="button"
        onClick={onOpenStudyDock}
        className={`pointer-events-auto flex min-h-[42px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-xl transition ${
          studyDockOpen
            ? 'border-white/25 bg-white/12 text-white'
            : 'border-white/12 bg-zinc-900/95 text-zinc-100 hover:border-white/25 hover:text-white'
        }`}
      >
        <BookOpen className="h-4 w-4 shrink-0" />
        <span>{t.studyStructureTab}</span>
      </button>
    </div>
  );
}
