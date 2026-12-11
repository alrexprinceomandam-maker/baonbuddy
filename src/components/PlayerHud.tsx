import React, { useState } from 'react';
import { User } from 'lucide-react';
import {
  AdvisorMood,
  CharacterId,
  formatPeso,
  getCharacterById,
} from '../data/sampleBudget';

interface PlayerHudProps {
  characterId?: CharacterId;
  mood: AdvisorMood;
  remaining: number;
  budget: number;
  onClick?: () => void;
}

export const PlayerHud: React.FC<PlayerHudProps> = ({
  characterId,
  mood,
  remaining,
  budget,
  onClick,
}) => {
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const character = getCharacterById(characterId);
  const rawPercent = budget > 0 ? Math.round((remaining / budget) * 100) : 0;
  const hpPercent = Math.max(0, Math.min(100, rawPercent));

  const fillColorClass =
    mood === 'dizzy'
      ? 'bg-red-700'
      : mood === 'worried'
        ? 'bg-amber-700'
        : 'bg-emerald-700';

  const avatarBorderClass =
    mood === 'dizzy'
      ? 'border-red-600'
      : mood === 'worried'
        ? 'border-amber-600'
        : 'border-emerald-600';

  const src = character.portraits[mood];
  const imgKey = `${character.id}-${mood}`;
  const hasError = imgFailed[imgKey];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${character.name} HP HUD: ${formatPeso(remaining)} remaining out of ${formatPeso(budget)} (${hpPercent}%)`}
      title={`${character.name} HP: ${formatPeso(remaining)} / ${formatPeso(budget)} (${hpPercent}%)`}
      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-2xl border border-slate-200 bg-white px-1.5 sm:px-2 py-1 shadow-sm hover:border-slate-400 active:scale-[0.98] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
    >
      {/* Small Character Icon */}
      <span
        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border-2 ${avatarBorderClass} bg-white overflow-hidden flex items-center justify-center shrink-0`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={`${character.name} character icon`}
            referrerPolicy="no-referrer"
            onError={() =>
              setImgFailed((prev) => ({ ...prev, [imgKey]: true }))
            }
            className={`w-full h-full object-cover ${
              mood === 'dizzy' ? 'animate-advisor-dizzy' : ''
            }`}
          />
        ) : (
          <User className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" aria-hidden="true" />
        )}
      </span>

      {/* Floating HP Bar with Cash Amount Inside */}
      <span
        role="meter"
        aria-valuemin={0}
        aria-valuemax={budget}
        aria-valuenow={Math.max(0, remaining)}
        className="relative w-[72px] sm:w-40 h-7 sm:h-8 rounded-lg sm:rounded-xl bg-slate-800 border border-slate-900/20 overflow-hidden inline-flex items-center justify-center shadow-inner"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 origin-left transition-transform duration-300 ease-out ${fillColorClass}`}
          style={{ transform: `scaleX(${hpPercent / 100})` }}
        />
        <span className="relative z-10 px-1.5 sm:px-2 font-mono text-xs sm:text-sm font-bold tabular-nums text-white whitespace-nowrap truncate">
          {formatPeso(remaining)}
          <span className="hidden sm:inline text-white/85 font-semibold">
            {' '}
            / {formatPeso(budget)}
          </span>
        </span>
      </span>
    </button>
  );
};
