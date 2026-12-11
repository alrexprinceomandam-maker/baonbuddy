import React from 'react';
import {
  SAMPLE_CALENDAR_BEFORE_TODAY,
  SAMPLE_CALENDAR_WEEKEND,
  TIPID_MOVES,
  formatPeso,
} from '../data/sampleBudget';

interface WeeklyForecastProps {
  budget: number;
  todaySpent: number;
  pastDaysCleared?: boolean;
}

export const WeeklyForecastCard: React.FC<WeeklyForecastProps> = ({
  budget,
  todaySpent,
  pastDaysCleared = false,
}) => {
  const weekDays = [
    ...SAMPLE_CALENDAR_BEFORE_TODAY.map((d) => ({
      day: d.dayLabel,
      spent: pastDaysCleared
        ? 0
        : d.items.reduce((sum, item) => sum + item.amount, 0),
      isToday: false,
    })),
    { day: 'Friday (Today)', spent: todaySpent, isToday: true },
    ...SAMPLE_CALENDAR_WEEKEND.map((d) => ({
      day: d.dayLabel,
      spent: pastDaysCleared
        ? 0
        : d.items.reduce((sum, item) => sum + item.amount, 0),
      isToday: false,
    })),
  ];

  const weeklyBudget = budget * 7;
  const weeklySpent = weekDays.reduce((acc, day) => acc + day.spent, 0);
  const weeklyRemaining = weeklyBudget - weeklySpent;

  return (
    <section
      aria-label="Monday to Sunday Allowance Pace"
      className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Monday–Sunday Allowance Pace
          </h2>
          <p className="text-base text-slate-800 mt-1">
            Daily spending vs. your HP limit.
          </p>
        </div>
        <span
          className={`font-mono text-xl font-bold tabular-nums ${
            weeklyRemaining < 0 ? 'text-red-700' : 'text-emerald-800'
          }`}
        >
          {weeklyRemaining >= 0
            ? `+${formatPeso(weeklyRemaining)} surplus`
            : `${formatPeso(weeklyRemaining)} short`}
        </span>
      </div>

      <ul className="divide-y divide-slate-200">
        {weekDays.map((day) => {
          const isOver = day.spent > budget;
          const barWidth = Math.min(
            100,
            Math.round((day.spent / Math.max(budget, 1)) * 100)
          );
          return (
            <li key={day.day} className="py-4">
              <div className="flex items-center justify-between text-base sm:text-lg font-bold mb-2">
                <span className={day.isToday ? 'text-blue-700' : 'text-slate-900'}>
                  {day.day}
                </span>
                <span
                  className={`font-mono tabular-nums ${
                    isOver ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {formatPeso(day.spent)} / {formatPeso(budget)}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`w-full h-full rounded-full transition-transform duration-300 origin-left ${
                    isOver ? 'bg-red-600' : day.isToday ? 'bg-blue-700' : 'bg-slate-700'
                  }`}
                  style={{ transform: `scaleX(${barWidth / 100})` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export const CampusTipsCard: React.FC = () => {
  return (
    <section
      id="saving-tips"
      aria-label="Campus Money-Saving Tips"
      className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-8"
    >
      <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
        Campus Money-Saving Tips
      </h2>
      <p className="text-base text-slate-800 mt-1 mb-5">
        Simple habits to save daily HP.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TIPID_MOVES.map((tip, idx) => (
          <article
            key={tip.title}
            className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5"
          >
            <p className="text-sm font-bold text-emerald-800">{tip.savings}</p>
            <h3 className="mt-1 text-xl font-display font-bold text-slate-900">
              0{idx + 1}. {tip.title}
            </h3>
            <p className="mt-2 text-base text-slate-700 leading-relaxed">
              {tip.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
