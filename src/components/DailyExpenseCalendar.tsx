import React, { useMemo, useState } from 'react';
import {
  Bus,
  CalendarDays,
  CheckCircle2,
  Coffee,
  Printer,
  Utensils,
  XCircle,
} from 'lucide-react';
import {
  CalendarDayColumn,
  ExpenseCategory,
  ExpenseItem,
  SAMPLE_CALENDAR_BEFORE_TODAY,
  SAMPLE_CALENDAR_WEEKEND,
  SAMPLE_DECEMBER_EARLY_DAYS,
  formatPeso,
} from '../data/sampleBudget';

interface DailyExpenseCalendarProps {
  budget: number;
  todayExpenses: ExpenseItem[];
  pastDaysCleared?: boolean;
}

type CalendarViewMode = 'today' | 'weekly' | 'monthly';

const CATEGORY_STYLES: Record<
  ExpenseCategory,
  {
    label: string;
    Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
    legendClass: string;
    rowClass: string;
    amountClass: string;
    barClass: string;
  }
> = {
  Food: {
    label: 'Food',
    Icon: Utensils,
    legendClass: 'bg-emerald-50 border-emerald-200 text-slate-900',
    rowClass: 'bg-emerald-50/85 border-emerald-200 text-slate-900',
    amountClass: 'text-emerald-900',
    barClass: 'bg-emerald-600',
  },
  Pamasahe: {
    label: 'Pamasahe',
    Icon: Bus,
    legendClass: 'bg-blue-50 border-blue-200 text-slate-900',
    rowClass: 'bg-blue-50/85 border-blue-200 text-slate-900',
    amountClass: 'text-blue-900',
    barClass: 'bg-blue-600',
  },
  Print: {
    label: 'Print',
    Icon: Printer,
    legendClass: 'bg-amber-50 border-amber-200 text-slate-900',
    rowClass: 'bg-amber-50/85 border-amber-200 text-slate-900',
    amountClass: 'text-amber-950',
    barClass: 'bg-amber-500',
  },
  Wants: {
    label: 'Wants',
    Icon: Coffee,
    legendClass: 'bg-rose-50 border-rose-200 text-slate-900',
    rowClass: 'bg-rose-50/85 border-rose-200 text-slate-900',
    amountClass: 'text-rose-950',
    barClass: 'bg-rose-600',
  },
};

const CATEGORIES_ORDER: ExpenseCategory[] = [
  'Food',
  'Pamasahe',
  'Print',
  'Wants',
];

const WEEKDAY_HEADERS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function sumByCategory(
  items: { category: ExpenseCategory; amount: number }[]
): Record<ExpenseCategory, number> {
  const totals: Record<ExpenseCategory, number> = {
    Food: 0,
    Pamasahe: 0,
    Print: 0,
    Wants: 0,
  };
  for (const item of items) {
    totals[item.category] += item.amount;
  }
  return totals;
}

export const DailyExpenseCalendar: React.FC<DailyExpenseCalendarProps> = ({
  budget,
  todayExpenses,
  pastDaysCleared = false,
}) => {
  const [viewMode, setViewMode] = useState<CalendarViewMode>('today');

  const todayTotal = useMemo(
    () => todayExpenses.reduce((sum, item) => sum + item.amount, 0),
    [todayExpenses]
  );

  const todayCategoryTotals = useMemo(
    () => sumByCategory(todayExpenses),
    [todayExpenses]
  );

  const calendarColumns: CalendarDayColumn[] = useMemo(() => {
    const todayColumn: CalendarDayColumn = {
      id: 'fri',
      dayLabel: 'Friday',
      dateLabel: 'Dec 11 · Today',
      isToday: true,
      items: todayExpenses.map((item) => ({
        id: item.id,
        name: item.name,
        amount: item.amount,
        category: item.category,
        time: item.time,
      })),
    };

    const beforeColumns = SAMPLE_CALENDAR_BEFORE_TODAY.map((col) =>
      pastDaysCleared ? { ...col, items: [] } : col
    );
    const weekendColumns = SAMPLE_CALENDAR_WEEKEND.map((col) =>
      pastDaysCleared ? { ...col, items: [] } : col
    );

    return [...beforeColumns, todayColumn, ...weekendColumns];
  }, [todayExpenses, pastDaysCleared]);

  const weeklyCategoryTotals = useMemo(() => {
    const totals: Record<ExpenseCategory, number> = {
      Food: 0,
      Pamasahe: 0,
      Print: 0,
      Wants: 0,
    };

    for (const day of calendarColumns) {
      for (const item of day.items) {
        totals[item.category] += item.amount;
      }
    }
    return totals;
  }, [calendarColumns]);

  const weeklyGrandTotal = useMemo(
    () =>
      weeklyCategoryTotals.Food +
      weeklyCategoryTotals.Pamasahe +
      weeklyCategoryTotals.Print +
      weeklyCategoryTotals.Wants,
    [weeklyCategoryTotals]
  );

  // Today in this December 2026 calendar is Friday, Dec 11
  const TODAY_DAY_NUMBER = 11;
  const [selectedDay, setSelectedDay] = useState<number>(TODAY_DAY_NUMBER);

  // Monthly View data (December 2026: only count days with real records, never cleared or future days)
  const monthlyRecordedDays = useMemo(() => {
    const todayEntry = {
      day: TODAY_DAY_NUMBER,
      isToday: true,
      byCategory: sumByCategory(todayExpenses),
    };

    if (pastDaysCleared) {
      return [todayEntry];
    }

    const earlyDays = SAMPLE_DECEMBER_EARLY_DAYS.map((d) => ({
      day: d.day,
      isToday: false,
      byCategory: d.byCategory,
    }));

    const beforeTodayWeekDays = calendarColumns
      .filter((col, idx) => 7 + idx < TODAY_DAY_NUMBER && !col.isToday)
      .map((col, idx) => ({
        day: 7 + idx,
        isToday: false,
        byCategory: sumByCategory(col.items),
      }));

    return [...earlyDays, ...beforeTodayWeekDays, todayEntry];
  }, [calendarColumns, todayExpenses, pastDaysCleared]);

  const monthlyCategoryTotals = useMemo(() => {
    const totals: Record<ExpenseCategory, number> = {
      Food: 0,
      Pamasahe: 0,
      Print: 0,
      Wants: 0,
    };
    for (const d of monthlyRecordedDays) {
      for (const cat of CATEGORIES_ORDER) {
        totals[cat] += d.byCategory[cat];
      }
    }
    return totals;
  }, [monthlyRecordedDays]);

  const monthlyGrandTotal = useMemo(
    () =>
      monthlyCategoryTotals.Food +
      monthlyCategoryTotals.Pamasahe +
      monthlyCategoryTotals.Print +
      monthlyCategoryTotals.Wants,
    [monthlyCategoryTotals]
  );

  const monthlyBudgetStats = useMemo(() => {
    let withinCount = 0;
    let overCount = 0;
    for (const d of monthlyRecordedDays) {
      const total =
        d.byCategory.Food +
        d.byCategory.Pamasahe +
        d.byCategory.Print +
        d.byCategory.Wants;
      if (total <= budget) {
        withinCount += 1;
      } else {
        overCount += 1;
      }
    }
    const recordedCount = monthlyRecordedDays.length;
    const rate =
      recordedCount > 0 ? Math.round((withinCount / recordedCount) * 100) : 0;
    return { withinCount, overCount, recordedCount, rate };
  }, [monthlyRecordedDays, budget]);

  const recordedByDayNumber = useMemo(() => {
    const map = new Map<
      number,
      {
        total: number;
        isToday: boolean;
        withinBudget: boolean;
        byCategory: Record<ExpenseCategory, number>;
      }
    >();
    for (const d of monthlyRecordedDays) {
      const total =
        d.byCategory.Food +
        d.byCategory.Pamasahe +
        d.byCategory.Print +
        d.byCategory.Wants;
      map.set(d.day, {
        total,
        isToday: d.isToday,
        withinBudget: total <= budget,
        byCategory: d.byCategory,
      });
    }
    return map;
  }, [monthlyRecordedDays, budget]);

  // December 1, 2026 is a Tuesday -> 1 leading blank cell before Monday column
  const decemberCells = useMemo(() => {
    const cells: (number | null)[] = [null];
    for (let day = 1; day <= 31; day += 1) {
      cells.push(day);
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, []);

  const selectedDayMeta = useMemo(() => {
    const dateObj = new Date(2026, 11, selectedDay);
    const weekdayLabel = dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
    });
    const record = recordedByDayNumber.get(selectedDay);
    const isFuture = selectedDay > TODAY_DAY_NUMBER;
    const isClearedPast = selectedDay < TODAY_DAY_NUMBER && !record;
    return {
      day: selectedDay,
      weekdayLabel,
      record,
      isFuture,
      isClearedPast,
    };
  }, [selectedDay, recordedByDayNumber]);

  const todayRemaining = budget - todayTotal;
  const isTodayOver = todayTotal > budget;

  return (
    <section
      id="expense-calendar"
      aria-label="Expense Calendar"
      className="bg-white border border-slate-200 rounded-3xl p-3.5 sm:p-7"
    >
      {/* Top Bar: Title + Today / Weekly / Monthly View Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-200">
        <div className="min-w-0">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            {viewMode === 'today'
              ? "Today's Expenses"
              : viewMode === 'weekly'
                ? 'Weekly Calendar (Mon–Sun)'
                : 'December 2026 Monthly Overview'}
          </h2>
          <p className="text-sm sm:text-base font-medium text-slate-700 mt-1">
            {viewMode === 'today'
              ? 'Friday, Dec 11 · Focused view of today only.'
              : viewMode === 'weekly'
                ? 'Dec 7 – Dec 13, 2026 · Color-coded by category.'
                : pastDaysCleared
                  ? 'December 2026 · Active recorded days vs. your Daily HP.'
                  : 'Dec 1 – Dec 11, 2026 · Monthly category totals and Daily HP status.'}
          </p>
        </div>

        {/* View Mode Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Calendar view mode"
          className="grid grid-cols-3 sm:inline-flex items-center gap-1.5 p-1.5 bg-[#F7F8FA] border border-slate-200 rounded-2xl w-full sm:w-auto shrink-0"
        >
          <button
            id="calendar-tab-today"
            type="button"
            role="tab"
            aria-selected={viewMode === 'today'}
            aria-controls="calendar-panel-today"
            onClick={() => setViewMode('today')}
            className={`min-h-[46px] px-2 sm:px-5 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors whitespace-nowrap ${
              viewMode === 'today'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Today
          </button>
          <button
            id="calendar-tab-weekly"
            type="button"
            role="tab"
            aria-selected={viewMode === 'weekly'}
            aria-controls="calendar-panel-weekly"
            onClick={() => setViewMode('weekly')}
            className={`min-h-[46px] px-2 sm:px-5 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors whitespace-nowrap ${
              viewMode === 'weekly'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Weekly
          </button>
          <button
            id="calendar-tab-monthly"
            type="button"
            role="tab"
            aria-selected={viewMode === 'monthly'}
            aria-controls="calendar-panel-monthly"
            onClick={() => setViewMode('monthly')}
            className={`min-h-[46px] px-2 sm:px-5 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors whitespace-nowrap ${
              viewMode === 'monthly'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* TODAY VIEW (kept separate so Weekly stays uncluttered) */}
      {viewMode === 'today' && (
        <div
          id="calendar-panel-today"
          role="tabpanel"
          aria-labelledby="calendar-tab-today"
          className="flex flex-col gap-5"
        >
          {/* Today Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-700">Spent Today</p>
                <p
                  className={`mt-0.5 font-mono text-2xl sm:text-3xl font-extrabold tabular-nums ${
                    isTodayOver ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {formatPeso(todayTotal)}
                </p>
              </div>
              <span
                className={`text-sm font-bold px-3 py-1 rounded-lg border ${
                  isTodayOver
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                {isTodayOver ? 'Over HP' : 'Within HP'}
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-700">
                  Remaining Daily HP
                </p>
                <p
                  className={`mt-0.5 font-mono text-2xl sm:text-3xl font-extrabold tabular-nums ${
                    todayRemaining <= 0 ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {formatPeso(todayRemaining)}
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-slate-700 tabular-nums">
                of {formatPeso(budget)}
              </span>
            </div>
          </div>

          {/* Today Category Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {CATEGORIES_ORDER.map((cat) => {
              const style = CATEGORY_STYLES[cat];
              const Icon = style.Icon;
              return (
                <div
                  key={cat}
                  className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${style.legendClass}`}
                >
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold min-w-0">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden={true} />
                    <span className="truncate">{style.label}</span>
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums shrink-0">
                    {formatPeso(todayCategoryTotals[cat])}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Today Expense Rows */}
          {todayExpenses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F7F8FA] px-4 py-10 text-center">
              <p className="text-base font-bold text-slate-900">
                No expenses logged today yet.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {todayExpenses.map((item) => {
                const style = CATEGORY_STYLES[item.category];
                const Icon = style.Icon;
                return (
                  <li
                    key={item.id}
                    className={`rounded-2xl border px-4 py-3 flex items-center justify-between gap-3 ${style.rowClass}`}
                  >
                    <div className="min-w-0">
                      <p className="text-base font-display font-bold text-slate-900 truncate">
                        {item.name}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                        <span>
                          {style.label} · {item.time}
                        </span>
                      </p>
                    </div>
                    <span
                      className={`font-mono text-lg font-extrabold tabular-nums shrink-0 ${style.amountClass}`}
                    >
                      -{formatPeso(item.amount)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* WEEKLY VIEW */}
      {viewMode === 'weekly' && (
        <div
          id="calendar-panel-weekly"
          role="tabpanel"
          aria-labelledby="calendar-tab-weekly"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES_ORDER.map((cat) => {
                const style = CATEGORY_STYLES[cat];
                const Icon = style.Icon;
                return (
                  <span
                    key={cat}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs sm:text-sm font-bold ${style.legendClass}`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                    <span>{style.label}:</span>
                    <span className="font-mono tabular-nums">
                      {formatPeso(weeklyCategoryTotals[cat])}
                    </span>
                  </span>
                );
              })}
            </div>

            <span className="text-sm sm:text-base font-bold text-slate-800">
              7-Day Total:{' '}
              <span className="font-mono text-lg sm:text-xl font-extrabold tabular-nums text-slate-900">
                {formatPeso(weeklyGrandTotal)}
              </span>
            </span>
          </div>

          {/* Responsive Monday to Sunday Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 items-stretch">
            {calendarColumns.map((day) => {
              const dayTotal = day.items.reduce(
                (sum, item) => sum + item.amount,
                0
              );
              const isOverBudget = dayTotal > budget;

              return (
                <div
                  key={day.id}
                  className={`min-w-0 rounded-2xl border flex flex-col justify-between bg-[#F7F8FA] p-3 ${
                    day.isToday
                      ? 'border-2 border-slate-900'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="pb-2 mb-2.5 border-b border-slate-200 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-base font-display font-extrabold text-slate-900 truncate">
                          {day.dayLabel}
                        </h3>
                        <p className="text-xs font-bold text-slate-700">
                          {day.dateLabel}
                        </p>
                      </div>
                      <span
                        className={`xl:hidden font-mono text-sm font-bold tabular-nums shrink-0 ${
                          isOverBudget ? 'text-red-700' : 'text-emerald-800'
                        }`}
                      >
                        {formatPeso(dayTotal)}
                      </span>
                    </div>

                    {day.items.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-2.5 py-5 text-center">
                        <p className="text-xs font-bold text-slate-700">
                          No expenses.
                        </p>
                      </div>
                    ) : (
                      <ul className="flex flex-col gap-1.5">
                        {day.items.map((item) => {
                          const style = CATEGORY_STYLES[item.category];
                          const Icon = style.Icon;

                          return (
                            <li
                              key={item.id}
                              className={`min-w-0 rounded-xl border px-2.5 py-1.5 ${style.rowClass}`}
                            >
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-900 min-w-0">
                                  <Icon
                                    className="w-3 h-3 shrink-0"
                                    aria-hidden={true}
                                  />
                                  <span className="truncate">{style.label}</span>
                                </span>
                                <span
                                  className={`font-mono text-xs sm:text-sm font-bold tabular-nums shrink-0 ${style.amountClass}`}
                                >
                                  {formatPeso(item.amount)}
                                </span>
                              </div>

                              <p className="mt-0.5 text-xs sm:text-sm font-bold text-slate-900 leading-snug break-words">
                                {item.name}
                              </p>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-baseline justify-between gap-1.5">
                    <span
                      className={`text-xs font-bold ${
                        isOverBudget ? 'text-red-700' : 'text-emerald-800'
                      }`}
                    >
                      {isOverBudget ? 'Over HP' : 'Safe'}
                    </span>
                    <span
                      className={`font-mono text-base font-bold tabular-nums ${
                        isOverBudget ? 'text-red-700' : 'text-slate-900'
                      }`}
                    >
                      {formatPeso(dayTotal)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MONTHLY VIEW */}
      {viewMode === 'monthly' && (
        <div
          id="calendar-panel-monthly"
          role="tabpanel"
          aria-labelledby="calendar-tab-monthly"
          className="flex flex-col gap-6"
        >
          {/* Top Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-bold text-slate-800">
                  Days Within Daily HP Budget
                </span>
                <span className="font-mono text-base font-bold text-emerald-800 tabular-nums">
                  {monthlyBudgetStats.rate}%
                </span>
              </div>

              <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
                {monthlyBudgetStats.withinCount} / {monthlyBudgetStats.recordedCount}{' '}
                <span className="font-display text-xl font-bold text-slate-700">
                  {monthlyBudgetStats.recordedCount === 1 ? 'day' : 'days'}
                </span>
              </p>

              <div className="mt-3 w-full h-3 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="w-full h-full rounded-full bg-emerald-600 origin-left transition-transform duration-300"
                  style={{ transform: `scaleX(${monthlyBudgetStats.rate / 100})` }}
                />
              </div>

              <p className="mt-2.5 text-sm font-medium text-slate-800">
                <span className="font-bold text-emerald-800">
                  {monthlyBudgetStats.withinCount} safe
                </span>{' '}
                ·{' '}
                <span className="font-bold text-red-700">
                  {monthlyBudgetStats.overCount} over
                </span>{' '}
                ({formatPeso(budget)}/day limit)
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-bold text-slate-800">
                  {pastDaysCleared
                    ? 'Total Monthly Spending (Dec 2026)'
                    : 'Total Monthly Spending (Dec 1–11)'}
                </span>
                <CalendarDays className="w-5 h-5 text-slate-700 shrink-0" aria-hidden={true} />
              </div>

              <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
                {formatPeso(monthlyGrandTotal)}
              </p>

              <p className="mt-3 text-sm font-medium text-slate-800">
                Avg:{' '}
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {formatPeso(
                    Math.round(
                      monthlyGrandTotal / Math.max(1, monthlyBudgetStats.recordedCount)
                    )
                  )}
                  /day
                </span>{' '}
                <span className="text-slate-600">
                  ({monthlyBudgetStats.recordedCount}{' '}
                  {monthlyBudgetStats.recordedCount === 1 ? 'day' : 'days'} recorded)
                </span>
              </p>
            </div>
          </div>

          {/* Total Monthly Spending Per Category */}
          <div>
            <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 mb-3">
              Monthly Spending per Category
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {CATEGORIES_ORDER.map((cat) => {
                const style = CATEGORY_STYLES[cat];
                const Icon = style.Icon;
                const amount = monthlyCategoryTotals[cat];
                const share =
                  monthlyGrandTotal > 0
                    ? Math.round((amount / monthlyGrandTotal) * 100)
                    : 0;

                return (
                  <div
                    key={cat}
                    className={`rounded-2xl border p-4 ${style.legendClass}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-base font-display font-bold">
                        <Icon className="w-5 h-5 shrink-0" aria-hidden={true} />
                        <span>{style.label}</span>
                      </span>
                      <span className="font-mono text-sm font-bold tabular-nums">
                        {share}%
                      </span>
                    </div>

                    <p className="mt-2 font-mono text-2xl font-extrabold tabular-nums">
                      {formatPeso(amount)}
                    </p>

                    <div className="mt-2.5 w-full h-2.5 rounded-full bg-white/80 overflow-hidden">
                      <div
                        className={`w-full h-full rounded-full origin-left transition-transform duration-300 ${style.barClass}`}
                        style={{ transform: `scaleX(${share / 100})` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* December 2026 Monthly Calendar Grid (Unified across Phone, Tablet & Desktop) */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900">
                December 2026 Daily HP Calendar
              </h3>
              <span className="text-sm font-semibold text-slate-700">
                Tap a day · Target: {formatPeso(budget)}
              </span>
            </div>

            {/* Quiet Unboxed Calendar Key */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-slate-700 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-500 inline-block" aria-hidden="true" />
                Within HP
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-red-100 border border-red-500 inline-block" aria-hidden="true" />
                Over HP
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-white border-2 border-slate-900 inline-block" aria-hidden="true" />
                Today (Dec 11)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-slate-100 border border-slate-300 inline-block" aria-hidden="true" />
                No record / Upcoming
              </span>
            </div>

            {/* 7-Column Calendar Grid (Zero sideways scroll on 360px+ phones) */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-1.5">
              {WEEKDAY_HEADERS.map((weekday) => (
                <div
                  key={weekday}
                  className="text-center text-xs sm:text-sm font-bold text-slate-800 py-1"
                >
                  <span className="sm:hidden">{weekday.slice(0, 2)}</span>
                  <span className="hidden sm:inline">{weekday}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {decemberCells.map((dayNum, idx) => {
                if (dayNum === null) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      aria-hidden="true"
                      className="min-h-[52px] md:min-h-[84px] rounded-xl bg-slate-50/50 border border-slate-100"
                    />
                  );
                }

                const record = recordedByDayNumber.get(dayNum);
                const isSelected = selectedDay === dayNum;
                const isToday = dayNum === TODAY_DAY_NUMBER;
                const isFuture = dayNum > TODAY_DAY_NUMBER;

                const cellSurfaceClass = record
                  ? isToday
                    ? record.withinBudget
                      ? 'border-2 border-slate-900 bg-emerald-50/60'
                      : 'border-2 border-slate-900 bg-red-50/70'
                    : record.withinBudget
                      ? 'border border-emerald-300 bg-emerald-50/70'
                      : 'border border-red-300 bg-red-50/80'
                  : isFuture
                    ? 'border border-slate-200/80 bg-slate-50/50 text-slate-600'
                    : 'border border-slate-200 bg-slate-100/70 text-slate-700';

                return (
                  <button
                    key={dayNum}
                    type="button"
                    onClick={() => setSelectedDay(dayNum)}
                    aria-pressed={isSelected}
                    aria-label={`December ${dayNum}, 2026${
                      isToday ? ' (Today)' : ''
                    }${
                      record
                        ? `, spent ${formatPeso(record.total)}, ${
                            record.withinBudget ? 'Within HP' : 'Over HP'
                          }`
                        : isFuture
                          ? ', Upcoming'
                          : ', No expenses recorded'
                    }`}
                    className={`min-w-0 min-h-[52px] md:min-h-[84px] rounded-xl p-1 sm:p-2 md:p-2.5 flex flex-col items-center md:items-stretch justify-between text-center md:text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${cellSurfaceClass} ${
                      isSelected ? 'ring-2 ring-blue-700 ring-offset-1' : ''
                    }`}
                  >
                    <div className="w-full flex items-center justify-center md:justify-between gap-1">
                      <span className="font-mono text-xs sm:text-sm font-extrabold text-slate-900 leading-none">
                        {dayNum}
                        {isToday ? (
                          <span className="hidden md:inline font-sans font-bold">
                            {' '}
                            · Today
                          </span>
                        ) : null}
                      </span>

                      {record && (
                        <span className="hidden md:inline-flex">
                          {record.withinBudget ? (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 shrink-0"
                              aria-hidden={true}
                            />
                          ) : (
                            <XCircle
                              className="w-4 h-4 text-red-700 shrink-0"
                              aria-hidden={true}
                            />
                          )}
                        </span>
                      )}
                    </div>

                    {record ? (
                      <div className="w-full mt-1">
                        <span
                          className={`block font-mono text-[10px] sm:text-xs md:text-base font-extrabold tabular-nums truncate ${
                            record.withinBudget ? 'text-slate-900' : 'text-red-800'
                          }`}
                        >
                          {formatPeso(record.total)}
                        </span>
                        <span
                          className={`hidden md:block text-xs font-bold ${
                            record.withinBudget
                              ? 'text-emerald-800'
                              : 'text-red-700'
                          }`}
                        >
                          {record.withinBudget ? 'Within HP' : 'Over HP'}
                        </span>
                      </div>
                    ) : (
                      <span className="block text-[10px] md:text-xs font-semibold text-slate-600 mt-1 truncate max-w-full">
                        <span className="md:hidden">—</span>
                        <span className="hidden md:inline">
                          {isFuture ? 'Upcoming' : 'No record'}
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Day Details Panel */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-display font-extrabold text-slate-900">
                    {selectedDayMeta.weekdayLabel}, Dec {selectedDayMeta.day}, 2026
                    {selectedDayMeta.day === TODAY_DAY_NUMBER ? ' · Today' : ''}
                  </p>
                  <p
                    className={`text-xs sm:text-sm font-bold mt-0.5 ${
                      selectedDayMeta.record
                        ? selectedDayMeta.record.withinBudget
                          ? 'text-emerald-800'
                          : 'text-red-700'
                        : 'text-slate-700'
                    }`}
                  >
                    {selectedDayMeta.record
                      ? selectedDayMeta.record.withinBudget
                        ? `Within Daily HP · ${formatPeso(
                            budget - selectedDayMeta.record.total
                          )} remaining`
                        : `Over Daily HP by ${formatPeso(
                            selectedDayMeta.record.total - budget
                          )}`
                      : selectedDayMeta.isFuture
                        ? 'Upcoming day (not yet recorded)'
                        : 'No expenses recorded for this day'}
                  </p>
                </div>

                {selectedDayMeta.record && (
                  <span
                    className={`font-mono text-xl sm:text-2xl font-extrabold tabular-nums ${
                      selectedDayMeta.record.withinBudget
                        ? 'text-slate-900'
                        : 'text-red-700'
                    }`}
                  >
                    {formatPeso(selectedDayMeta.record.total)}
                  </span>
                )}
              </div>

              {selectedDayMeta.record ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3">
                  {CATEGORIES_ORDER.map((cat) => {
                    const style = CATEGORY_STYLES[cat];
                    const Icon = style.Icon;
                    return (
                      <div
                        key={cat}
                        className={`rounded-xl border px-2.5 py-2 flex items-center justify-between gap-1.5 ${style.legendClass}`}
                      >
                        <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold min-w-0">
                          <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                          <span className="truncate">{style.label}</span>
                        </span>
                        <span className="font-mono text-xs sm:text-sm font-bold tabular-nums shrink-0">
                          {formatPeso(selectedDayMeta.record!.byCategory[cat])}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="pt-3 text-sm font-medium text-slate-700">
                  {selectedDayMeta.isFuture
                    ? 'Future dates stay uncounted until that day arrives.'
                    : 'Cleared or empty past days are not counted as active HP days.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
