import React, { useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Flame,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import {
  AdvisorMood,
  AdvisorReaction,
  CharacterId,
  formatPeso,
  getCharacterById,
} from '../data/sampleBudget';

interface AdvisorDetailsProps {
  maxBudget: number;
  carriedDebt: number;
  todaySpent: number;
  nickname?: string;
  allowanceCycle: 'weekly' | 'monthly';
  allowanceAmount: number;
  savingGoalItem: string;
  targetSavings: number;
  onEditInterview: () => void;
  onSimulateMidnightReset: () => void;
}

interface AdvisorHeroProps extends AdvisorDetailsProps {
  characterId?: CharacterId;
  reaction: AdvisorReaction;
  reactionKey: number;
  onChangeCharacter?: () => void;
}

const MOOD_BADGE_LABEL: Record<AdvisorMood, string> = {
  happy: 'Happy',
  worried: 'Worried',
  dizzy: 'Dizzy / Fainting',
};

export const AdvisorDetailsCards: React.FC<AdvisorDetailsProps> = ({
  maxBudget,
  carriedDebt,
  todaySpent,
  nickname,
  allowanceCycle,
  allowanceAmount,
  savingGoalItem,
  targetSavings,
  onEditInterview,
  onSimulateMidnightReset,
}) => {
  const remaining = maxBudget - carriedDebt - todaySpent;
  const currentDebt = remaining < 0 ? Math.abs(remaining) : 0;
  const debtRatio =
    maxBudget > 0 ? Math.min(1, currentDebt / maxBudget) : currentDebt > 0 ? 1 : 0;

  return (
    <div className="flex flex-col gap-4">
      {/* 3-Stat Crisp Numeric Strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <div className="min-w-0 bg-white border border-slate-200 rounded-2xl p-2.5 sm:p-4">
          <p className="text-xs sm:text-sm font-bold text-slate-800 truncate">
            Daily Budget
          </p>
          <p className="mt-1 font-mono text-base sm:text-3xl font-bold tabular-nums text-slate-900 truncate">
            {formatPeso(maxBudget)}
          </p>
        </div>

        <div className="min-w-0 bg-white border border-slate-200 rounded-2xl p-2.5 sm:p-4">
          <p className="text-xs sm:text-sm font-bold text-slate-800 truncate">
            Spent Today
          </p>
          <p className="mt-1 font-mono text-base sm:text-3xl font-bold tabular-nums text-slate-900 truncate">
            {formatPeso(todaySpent)}
          </p>
        </div>

        <div className="min-w-0 bg-white border border-slate-200 rounded-2xl p-2.5 sm:p-4">
          <p className="text-xs sm:text-sm font-bold text-slate-800 truncate">
            Balance
          </p>
          <p
            className={`mt-1 font-mono text-base sm:text-3xl font-bold tabular-nums truncate ${
              remaining <= 0 ? 'text-red-700' : 'text-slate-900'
            }`}
          >
            {formatPeso(remaining)}
          </p>
        </div>
      </div>

      {/* HP Debt Meter + Simulate 12:00 AM Reset */}
      <div
        className={`rounded-2xl border-2 p-4 sm:p-5 transition-colors ${
          currentDebt > 0
            ? 'bg-red-50/70 border-red-300'
            : 'bg-white lg:bg-[#F7F8FA] border-slate-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-base font-display font-bold text-slate-900">
                HP Debt Meter
              </span>
              <span
                className={`font-mono text-xl font-bold tabular-nums ${
                  currentDebt > 0 ? 'text-red-700' : 'text-slate-900'
                }`}
              >
                {currentDebt > 0
                  ? `${formatPeso(currentDebt)} Debt`
                  : '₱0 · No Debt'}
              </span>
            </div>

            <div
              role="meter"
              aria-label="HP Debt Meter"
              aria-valuemin={0}
              aria-valuemax={maxBudget}
              aria-valuenow={currentDebt}
              aria-valuetext={`${formatPeso(currentDebt)} recorded as HP Debt`}
              className="mt-2.5 w-full h-3.5 rounded-full bg-slate-200 overflow-hidden"
            >
              <div
                className="w-full h-full rounded-full bg-red-600 origin-left transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${debtRatio})` }}
              />
            </div>

            <p className="mt-2 text-sm font-medium text-slate-800">
              {currentDebt > 0
                ? `${formatPeso(currentDebt)} deducted at 12:00 AM.`
                : carriedDebt > 0
                  ? `-${formatPeso(carriedDebt)} carried over from yesterday.`
                  : 'Negative balance carries over at 12:00 AM.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onSimulateMidnightReset}
            className="w-full sm:w-auto min-h-[52px] px-5 py-3 rounded-2xl bg-slate-900 text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-[0.98] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Simulate 12:00 AM Reset</span>
          </button>
        </div>
      </div>

      {/* Saving Goal & Uploaded Allowance Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white lg:bg-[#F7F8FA] border border-slate-200 rounded-2xl px-5 py-4">
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-800">
            {nickname ? `${nickname} · ` : ''}
            {allowanceCycle === 'weekly' ? 'Weekly' : 'Monthly'} Allowance:{' '}
            <span className="font-mono font-bold text-slate-900 tabular-nums">
              {formatPeso(allowanceAmount)}
            </span>
          </p>
          <p className="mt-0.5 text-lg font-display font-bold text-slate-900 truncate">
            Saving Goal: {savingGoalItem}{' '}
            <span className="font-mono text-blue-700 tabular-nums">
              ({formatPeso(targetSavings)})
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onEditInterview}
          className="w-full sm:w-auto min-h-[52px] px-5 py-3 rounded-2xl border border-slate-300 bg-white text-base font-bold text-slate-900 hover:bg-slate-100 active:scale-[0.98] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Upload Daily Budget
        </button>
      </div>
    </div>
  );
};

export const AdvisorHero: React.FC<AdvisorHeroProps> = ({
  characterId,
  maxBudget,
  carriedDebt,
  todaySpent,
  reaction,
  reactionKey,
  nickname,
  allowanceCycle,
  allowanceAmount,
  savingGoalItem,
  targetSavings,
  onEditInterview,
  onSimulateMidnightReset,
  onChangeCharacter,
}) => {
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const character = getCharacterById(characterId);

  const remaining = maxBudget - carriedDebt - todaySpent;
  const rawPercent = maxBudget > 0 ? Math.round((remaining / maxBudget) * 100) : 0;
  const hpPercent = Math.max(0, Math.min(100, rawPercent));

  const barColorClass =
    reaction.mood === 'dizzy'
      ? 'bg-red-600'
      : reaction.mood === 'worried'
        ? 'bg-amber-500'
        : 'bg-emerald-600';

  const statusTextClass =
    reaction.mood === 'dizzy'
      ? 'text-red-700'
      : reaction.mood === 'worried'
        ? 'text-amber-800'
        : 'text-emerald-800';

  const portraitMotionClass =
    reaction.mood === 'dizzy'
      ? 'animate-advisor-dizzy'
      : reaction.mood === 'worried'
        ? 'animate-advisor-worried'
        : '';

  const actionMotionClass =
    reactionKey > 0
      ? reaction.animationKind === 'cheer'
        ? 'animate-reaction-cheer'
        : reaction.animationKind === 'recoil'
          ? 'animate-reaction-recoil'
          : 'animate-reaction-pop'
      : '';

  const actionBadgeClass =
    reaction.animationKind === 'cheer'
      ? 'bg-emerald-100 text-emerald-950 border-emerald-300'
      : reaction.animationKind === 'recoil'
        ? 'bg-amber-100 text-amber-950 border-amber-300'
        : 'bg-slate-200 text-slate-900 border-slate-300';

  const portraitBorderClass =
    reaction.mood === 'dizzy'
      ? 'border-red-300 bg-red-50/40'
      : reaction.mood === 'worried'
        ? 'border-amber-300 bg-amber-50/30'
        : 'border-slate-200 bg-white';

  const StatusIcon =
    reaction.mood === 'dizzy'
      ? Flame
      : reaction.mood === 'worried'
        ? AlertTriangle
        : ShieldCheck;

  const activeImageSrc = character.portraits[reaction.mood];
  const imgKey = `${character.id}-${reaction.mood}`;
  const hasImgError = imgFailed[imgKey];

  const altText =
    reaction.mood === 'dizzy'
      ? `${character.name} looking dizzy because your daily budget HP is at zero or in debt`
      : reaction.mood === 'worried'
        ? `${character.name} looking worried because your daily budget HP fell below 50%`
        : `${character.name} smiling because your daily budget HP is 50% or higher`;

  return (
    <section
      id="advisor"
      aria-label="BaonBuddy Advisor and Daily Budget HP"
      className="bg-white border border-slate-200 rounded-3xl p-3.5 sm:p-7 lg:p-8 shadow-xs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 lg:gap-9 items-start">
        {/* Left: Advisor Character + Vertical HP Bar */}
        <div className="lg:col-span-5 flex items-stretch justify-center gap-3 sm:gap-6 min-w-0">
          {/* Advisor Character Card */}
          <div className="flex-1 min-w-0 max-w-[175px] sm:max-w-[245px] flex flex-col items-center justify-between bg-[#F7F8FA] border border-slate-200 rounded-2xl p-2.5 sm:p-4">
            <div
              className={`w-full aspect-square rounded-xl border-2 overflow-hidden flex items-center justify-center transition-colors ${portraitBorderClass}`}
            >
              <div
                key={`portrait-${reactionKey}`}
                className={`w-full h-full flex items-center justify-center ${actionMotionClass}`}
              >
                {!hasImgError ? (
                  <img
                    src={activeImageSrc}
                    alt={altText}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [imgKey]: true }))
                    }
                    className={`w-full h-full object-contain ${portraitMotionClass}`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-slate-50 text-slate-700 p-4 text-center">
                    <User className="w-10 h-10 text-slate-600" aria-hidden="true" />
                    <span className="text-sm font-bold text-slate-900">
                      {character.name}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="w-full pt-2 sm:pt-3 text-center">
              <p className="text-base sm:text-lg font-display font-bold text-slate-900">
                {character.name}
              </p>
              <p className={`text-xs sm:text-sm font-bold ${statusTextClass}`}>
                {MOOD_BADGE_LABEL[reaction.mood]}
              </p>
              {onChangeCharacter && (
                <button
                  type="button"
                  onClick={onChangeCharacter}
                  className="mt-2 min-h-[36px] w-full px-2.5 py-1 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 inline-flex items-center justify-center gap-1 hover:bg-slate-100 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                  <span>5 Characters</span>
                </button>
              )}
            </div>
          </div>

          {/* Vertical HP Bar */}
          <div
            className="flex flex-col items-center justify-between shrink-0"
            role="meter"
            aria-label="Daily Budget HP"
            aria-valuemin={0}
            aria-valuemax={maxBudget}
            aria-valuenow={Math.max(0, remaining)}
            aria-valuetext={`${hpPercent}% remaining, ${formatPeso(remaining)} out of ${formatPeso(maxBudget)}`}
          >
            <div className="text-center mb-1 sm:mb-2">
              <span className="block text-xs sm:text-sm font-bold text-slate-700 tracking-tight">
                Daily HP
              </span>
              <span
                className={`block font-mono text-xl sm:text-3xl font-bold tabular-nums ${statusTextClass}`}
              >
                {hpPercent}%
              </span>
            </div>

            {/* Vertical Gauge Track with Floating HP Delta */}
            <div className="relative">
              {reactionKey > 0 && reaction.hpDeltaText && (
                <span
                  key={`hp-float-${reactionKey}`}
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 rounded-xl font-mono text-xs sm:text-sm font-extrabold tabular-nums shadow-md border whitespace-nowrap animate-float-hp ${
                    reaction.hpDeltaKind === 'restore'
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-red-600 text-white border-red-700'
                  }`}
                >
                  {reaction.hpDeltaText}
                </span>
              )}

              <div className="relative w-14 sm:w-20 h-36 sm:h-60 rounded-2xl bg-slate-100 border-2 border-slate-300 overflow-hidden flex items-end p-1.5">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/4 border-t border-dashed border-slate-400/60 z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-400/70 z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-3/4 border-t border-dashed border-slate-400/60 z-10 pointer-events-none"
                />

                <div
                  className={`w-full h-full rounded-xl origin-bottom transition-transform duration-300 ease-out ${barColorClass}`}
                  style={{ transform: `scaleY(${hpPercent / 100})` }}
                />
              </div>
            </div>

            <div className="mt-1.5 sm:mt-2.5 text-center">
              <span
                className={`block font-mono text-base sm:text-xl font-bold tabular-nums ${
                  remaining <= 0 ? 'text-red-700' : 'text-slate-900'
                }`}
              >
                {formatPeso(remaining)}
              </span>
              <span className="block text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                of {formatPeso(maxBudget)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Tagalog Speech Bubble + (Desktop) Stats, HP Debt Meter & Saving Goal */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Speech Bubble */}
          <div className="relative bg-[#F7F8FA] border-2 border-slate-300 rounded-2xl sm:rounded-3xl p-4 sm:p-6">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -left-3.5 top-12 w-6 h-6 bg-[#F7F8FA] border-l-2 border-b-2 border-slate-300 rotate-45"
            />
            <div
              aria-hidden="true"
              className="lg:hidden absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-[#F7F8FA] border-l-2 border-t-2 border-slate-300 rotate-45"
            />

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm sm:text-base font-semibold mb-1.5 sm:mb-2.5">
              <span className={`inline-flex items-center gap-1.5 ${statusTextClass}`}>
                <StatusIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                <span>{reaction.statusLabel}</span>
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="text-slate-700 font-bold">{character.name}</span>
              {reaction.actionBadge && (
                <span
                  key={`badge-${reactionKey}`}
                  className={`ml-auto px-2 py-0.5 rounded-lg border text-xs font-mono font-bold tabular-nums ${actionBadgeClass}`}
                >
                  {reaction.actionBadge}
                </span>
              )}
            </div>

            <p
              key={reactionKey}
              aria-live="polite"
              className="text-lg sm:text-2xl font-display font-bold text-slate-900 leading-snug text-balance"
            >
              “{reaction.message}”
            </p>

            <p className="hidden sm:block mt-4 pt-3 border-t border-slate-200 text-base font-medium text-slate-700 leading-relaxed">
              {reaction.tip}
            </p>
          </div>

          {/* Desktop Details Panel (kept below quick-tap buttons on mobile for zero-scroll above-the-fold) */}
          <div className="hidden lg:block">
            <AdvisorDetailsCards
              maxBudget={maxBudget}
              carriedDebt={carriedDebt}
              todaySpent={todaySpent}
              nickname={nickname}
              allowanceCycle={allowanceCycle}
              allowanceAmount={allowanceAmount}
              savingGoalItem={savingGoalItem}
              targetSavings={targetSavings}
              onEditInterview={onEditInterview}
              onSimulateMidnightReset={onSimulateMidnightReset}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
