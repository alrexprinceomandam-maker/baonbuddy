import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  Plus,
  PlusCircle,
  RotateCcw,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import {
  ExpenseCategory,
  ExpenseItem,
  QuickExpense,
  formatPeso,
  isUnrealisticExpenseAmount,
} from '../data/sampleBudget';

interface QuickCategoryLoggerProps {
  quickTaps: QuickExpense[];
  maxBudget: number;
  lastExpense?: ExpenseItem | null;
  onLogExpense: (
    name: string,
    amount: number,
    category: ExpenseCategory
  ) => void;
  onUndoLastEntry: () => void;
  onAddCustomQuickTap: (
    name: string,
    amount: number,
    category: ExpenseCategory
  ) => void;
  onDeleteQuickTap: (id: string) => void;
  onRestoreDefaultQuickTaps: () => void;
  onAddExtraMoney: (amount: number) => void;
  onRequestResetHp: () => void;
  onOpenCalendar: () => void;
}

interface ExpenseBarDrawerProps extends QuickCategoryLoggerProps {
  isOpen: boolean;
  remainingBalance: number;
  onClose: () => void;
}

interface FloatingHit {
  id: number;
  tapId: string;
  label: string;
}

const EXTRA_AMOUNT_PRESETS = [50, 100, 200];

const CATEGORIES: ExpenseCategory[] = ['Food', 'Pamasahe', 'Print', 'Wants'];

const CATEGORY_BADGE_STYLES: Record<ExpenseCategory, string> = {
  Food: 'text-slate-900 bg-emerald-50 border-emerald-200 hover:border-emerald-600',
  Pamasahe: 'text-slate-900 bg-blue-50 border-blue-200 hover:border-blue-600',
  Print: 'text-slate-900 bg-amber-50 border-amber-200 hover:border-amber-600',
  Wants: 'text-slate-900 bg-rose-50 border-rose-200 hover:border-rose-600',
};

interface ExpenseBarContentProps extends QuickCategoryLoggerProps {
  inputId: string;
  inDrawer?: boolean;
  onCloseDrawer?: () => void;
}

const ExpenseBarContent: React.FC<ExpenseBarContentProps> = ({
  inputId,
  inDrawer = false,
  quickTaps,
  maxBudget,
  lastExpense,
  onLogExpense,
  onUndoLastEntry,
  onAddCustomQuickTap,
  onDeleteQuickTap,
  onRestoreDefaultQuickTaps,
  onAddExtraMoney,
  onRequestResetHp,
  onOpenCalendar,
  onCloseDrawer,
}) => {
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [floatingHits, setFloatingHits] = useState<FloatingHit[]>([]);
  const nextHitIdRef = useRef<number>(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  // Create Custom Expense state
  const [isCustomOpen, setIsCustomOpen] = useState<boolean>(false);
  const [customName, setCustomName] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [customCategory, setCustomCategory] = useState<ExpenseCategory>('Food');
  const [customNameError, setCustomNameError] = useState<string>('');
  const [customAmountError, setCustomAmountError] = useState<string>('');
  const [pendingLargeCustom, setPendingLargeCustom] = useState<{
    name: string;
    amount: number;
    category: ExpenseCategory;
  } | null>(null);

  // Add Extra Money state
  const [isExtraOpen, setIsExtraOpen] = useState<boolean>(false);
  const [extraAmount, setExtraAmount] = useState<string>('');
  const [extraError, setExtraError] = useState<string>('');

  const customNameId = `${inputId}-custom-name`;
  const customAmountId = `${inputId}-custom-amount`;
  const customCategoryId = `${inputId}-custom-category`;
  const extraAmountId = `${inputId}-extra-amount`;

  const spawnFloatingHit = (tapId: string, amount: number) => {
    const hitId = nextHitIdRef.current++;
    const label = `-${formatPeso(amount)} HP`;
    setFloatingHits((prev) => [...prev, { id: hitId, tapId, label }]);
    const timerId = window.setTimeout(() => {
      setFloatingHits((prev) => prev.filter((item) => item.id !== hitId));
    }, 950);
    timersRef.current.push(timerId);
  };

  const handleCommonExpenseTap = (item: QuickExpense) => {
    if (!Number.isFinite(item.amount) || item.amount <= 0) return;
    onLogExpense(item.name, item.amount, item.category);
    if (!isUnrealisticExpenseAmount(item.amount, maxBudget)) {
      spawnFloatingHit(item.id, item.amount);
      setStatusMessage(`Logged ${item.name} (-${formatPeso(item.amount)}).`);
    }
  };

  const handleDeleteQuickTap = (item: QuickExpense) => {
    onDeleteQuickTap(item.id);
    setStatusMessage(`Removed "${item.name}" from Quick Taps.`);
  };

  const commitCustomExpense = (
    name: string,
    amount: number,
    category: ExpenseCategory
  ) => {
    onAddCustomQuickTap(name, amount, category);
    setStatusMessage(
      `Added "${name}" (-${formatPeso(amount)} · ${category}) to Quick Taps and logged it.`
    );
    setCustomName('');
    setCustomAmount('');
    setCustomNameError('');
    setCustomAmountError('');
    setPendingLargeCustom(null);
    setIsCustomOpen(false);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customName.trim();
    const trimmedAmount = customAmount.trim();
    const parsed = Number(trimmedAmount);

    let hasError = false;
    if (!trimmedName) {
      setCustomNameError(
        'Expense name cannot be blank — huwag iwanang blangko.'
      );
      hasError = true;
    } else {
      setCustomNameError('');
    }

    if (!trimmedAmount) {
      setCustomAmountError(
        'Amount cannot be blank — enter an amount greater than ₱0.'
      );
      hasError = true;
    } else if (!Number.isFinite(parsed) || parsed <= 0) {
      setCustomAmountError(
        'Zero or negative numbers are not allowed because an expense must be greater than ₱0.'
      );
      hasError = true;
    } else {
      setCustomAmountError('');
    }

    if (hasError) {
      setPendingLargeCustom(null);
      return;
    }

    const rounded = Math.round(parsed);
    if (rounded <= 0) {
      setCustomAmountError(
        'Amount must round to at least ₱1 because zero or negative expenses are invalid.'
      );
      setPendingLargeCustom(null);
      return;
    }

    if (isUnrealisticExpenseAmount(rounded, maxBudget)) {
      setPendingLargeCustom({
        name: trimmedName,
        amount: rounded,
        category: customCategory,
      });
      return;
    }

    commitCustomExpense(trimmedName, rounded, customCategory);
  };

  const handleExtraSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = extraAmount.trim();
    const parsed = Number(trimmed);

    if (!trimmed) {
      setExtraError(
        'Extra money cannot be blank — enter an amount greater than ₱0.'
      );
      return;
    }

    if (!Number.isFinite(parsed) || parsed <= 0) {
      setExtraError(
        'Zero or negative numbers are not allowed because extra money must increase your budget above ₱0.'
      );
      return;
    }

    const rounded = Math.round(parsed);
    if (rounded <= 0) {
      setExtraError(
        'Amount must be at least ₱1 because zero or negative amounts cannot add to your HP.'
      );
      return;
    }

    onAddExtraMoney(rounded);
    setStatusMessage(`Added +${formatPeso(rounded)} to Daily HP.`);
    setExtraAmount('');
    setExtraError('');
    setIsExtraOpen(false);
  };

  return (
    <div className="flex flex-col gap-3.5 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg sm:text-xl font-display font-extrabold text-slate-900">
          Quick Taps
        </h2>
        <span className="text-xs sm:text-sm font-bold text-slate-700">
          Tap to log · Trash to delete
        </span>
      </div>

      {/* Quick Taps List */}
      {quickTaps.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F7F8FA] p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-base font-bold text-slate-900">
            No Quick Taps left. Create a custom expense or restore defaults.
          </p>
          <button
            type="button"
            onClick={() => {
              onRestoreDefaultQuickTaps();
              setStatusMessage('Restored default Quick Taps.');
            }}
            className="min-h-[46px] px-4 py-2 rounded-xl border border-slate-400 bg-white text-sm font-bold text-slate-900 hover:bg-slate-100 whitespace-nowrap"
          >
            Restore Defaults
          </button>
        </div>
      ) : (
        <div
          aria-label="Quick Taps Expenses"
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            inDrawer ? '' : 'xl:grid-cols-3'
          } gap-3.5 min-w-0`}
        >
          {quickTaps.map((item) => (
            <div
              key={item.id}
              className={`relative min-w-0 min-h-[76px] rounded-2xl border-2 flex items-stretch transition-colors ${CATEGORY_BADGE_STYLES[item.category]}`}
            >
              {floatingHits
                .filter((hit) => hit.tapId === item.id)
                .map((hit) => (
                  <span
                    key={hit.id}
                    aria-hidden="true"
                    onAnimationEnd={() =>
                      setFloatingHits((prev) =>
                        prev.filter((entry) => entry.id !== hit.id)
                      )
                    }
                    className="pointer-events-none absolute -top-3 right-14 z-20 px-2.5 py-1 rounded-xl bg-red-600 text-white font-mono text-sm font-extrabold tabular-nums shadow-md border border-red-700 whitespace-nowrap animate-float-hp"
                  >
                    {hit.label}
                  </span>
                ))}

              <button
                type="button"
                onClick={() => handleCommonExpenseTap(item)}
                className="flex-1 min-w-0 px-4 py-3 rounded-l-[14px] flex items-center justify-between gap-3 text-left hover:bg-black/5 active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700"
              >
                <div className="min-w-0 flex-1">
                  <span className="block text-base font-display font-bold text-slate-900 leading-snug">
                    {item.name}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-slate-700 mt-0.5">
                    {item.category}
                  </span>
                </div>

                <span className="font-mono text-lg font-extrabold tabular-nums text-slate-900 whitespace-nowrap shrink-0">
                  -{formatPeso(item.amount)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDeleteQuickTap(item)}
                aria-label={`Delete ${item.name} quick tap`}
                title="Delete quick tap"
                className="w-12 min-h-[48px] inline-flex items-center justify-center rounded-r-[14px] border-l border-black/15 text-slate-800 hover:bg-red-100 hover:text-red-800 active:scale-[0.96] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-red-700"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Action Buttons Row */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-1 min-w-0">
        <button
          type="button"
          onClick={() => {
            setIsCustomOpen((prev) => !prev);
            setIsExtraOpen(false);
            setCustomNameError('');
            setCustomAmountError('');
            setPendingLargeCustom(null);
          }}
          aria-expanded={isCustomOpen}
          className={`col-span-2 sm:col-span-1 min-h-[50px] px-4 sm:px-5 py-2.5 rounded-2xl border-2 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
            isCustomOpen
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-900 border-slate-900 hover:bg-slate-100'
          }`}
        >
          <Plus className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Create Custom Expense</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setIsExtraOpen((prev) => !prev);
            setIsCustomOpen(false);
            setExtraError('');
          }}
          aria-expanded={isExtraOpen}
          className={`col-span-2 sm:col-span-1 min-h-[50px] px-4 sm:px-5 py-2.5 rounded-2xl border-2 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
            isExtraOpen
              ? 'bg-emerald-800 text-white border-emerald-800'
              : 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
          }`}
        >
          <PlusCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Add Extra Money</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (!lastExpense) return;
            onUndoLastEntry();
            setStatusMessage(
              `Undid "${lastExpense.name}" (+${formatPeso(lastExpense.amount)} HP restored).`
            );
          }}
          disabled={!lastExpense}
          aria-label={
            lastExpense
              ? `Undo last entry ${lastExpense.name} for ${formatPeso(lastExpense.amount)}`
              : 'Undo Last Entry (no recent entry)'
          }
          className={`col-span-2 sm:col-span-1 min-h-[50px] px-4 sm:px-5 py-2.5 rounded-2xl border-2 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${
            lastExpense
              ? 'border-amber-400 bg-amber-50 text-slate-900 hover:bg-amber-100 active:scale-[0.98]'
              : 'border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed'
          }`}
        >
          <Undo2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>
            Undo Last Entry
            {lastExpense ? ` (+${formatPeso(lastExpense.amount)})` : ''}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            onCloseDrawer?.();
            onRequestResetHp();
          }}
          className="min-h-[50px] px-4 sm:px-5 py-2.5 rounded-2xl border border-slate-400 bg-white text-slate-900 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap hover:bg-red-50 hover:text-red-800 hover:border-red-400 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Reset HP</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onCloseDrawer?.();
            onOpenCalendar();
          }}
          className="min-h-[50px] px-4 sm:px-5 py-2.5 rounded-2xl border border-slate-400 bg-[#F7F8FA] text-sm sm:text-base font-bold text-slate-900 inline-flex items-center justify-center gap-2 whitespace-nowrap hover:bg-slate-100 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <CalendarDays className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>View Calendar</span>
        </button>
      </div>

      {/* Inline Create Custom Expense Form */}
      {isCustomOpen && (
        <form
          onSubmit={handleCustomSubmit}
          className="bg-[#F7F8FA] border border-slate-300 rounded-2xl p-4 flex flex-col gap-3.5"
          noValidate
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-display font-bold text-slate-900">
              Create Custom Expense
            </h3>
            <button
              type="button"
              onClick={() => {
                setIsCustomOpen(false);
                setCustomNameError('');
                setCustomAmountError('');
                setPendingLargeCustom(null);
              }}
              aria-label="Close Create Custom Expense form"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-300 bg-white inline-flex items-center justify-center text-slate-900 hover:bg-slate-100"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
            <div className="sm:col-span-5 min-w-0">
              <label
                htmlFor={customNameId}
                className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
              >
                Expense Name
              </label>
              <input
                id={customNameId}
                type="text"
                required
                aria-invalid={Boolean(customNameError)}
                value={customName}
                onChange={(e) => {
                  setCustomName(e.target.value);
                  if (customNameError) setCustomNameError('');
                  if (pendingLargeCustom) setPendingLargeCustom(null);
                }}
                placeholder="e.g. Banana cue"
                className={`w-full min-h-[48px] rounded-xl border bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                  customNameError
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-slate-400 focus:border-slate-900'
                }`}
              />
              {customNameError && (
                <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                  {customNameError}
                </p>
              )}
            </div>

            <div className="sm:col-span-3 min-w-0">
              <label
                htmlFor={customAmountId}
                className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
              >
                Amount (₱)
              </label>
              <input
                id={customAmountId}
                type="number"
                min={1}
                step={1}
                required
                inputMode="numeric"
                aria-invalid={Boolean(customAmountError)}
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  if (customAmountError) setCustomAmountError('');
                  if (pendingLargeCustom) setPendingLargeCustom(null);
                }}
                placeholder="45"
                className={`w-full min-h-[48px] rounded-xl border bg-white px-3.5 py-2.5 text-base font-mono font-bold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                  customAmountError
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-slate-400 focus:border-slate-900'
                }`}
              />
              {customAmountError && (
                <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                  {customAmountError}
                </p>
              )}
            </div>

            <div className="sm:col-span-4 min-w-0">
              <label
                htmlFor={customCategoryId}
                className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
              >
                Category
              </label>
              <select
                id={customCategoryId}
                value={customCategory}
                onChange={(e) => {
                  setCustomCategory(e.target.value as ExpenseCategory);
                  if (pendingLargeCustom) setPendingLargeCustom(null);
                }}
                className="w-full min-h-[48px] rounded-xl border border-slate-400 bg-white px-3 py-2.5 text-base font-semibold text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Unrealistic Amount Double-Check Warning (blocks HP deduction until confirmed) */}
          {pendingLargeCustom ? (
            <div
              role="alert"
              className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 flex flex-col gap-3"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="w-5 h-5 text-amber-900 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm sm:text-base text-slate-900">
                  <p className="font-display font-extrabold text-amber-950">
                    Double-check this amount before deducting HP
                  </p>
                  <p className="mt-1 font-medium text-slate-900">
                    You entered{' '}
                    <span className="font-mono font-extrabold text-red-700">
                      {formatPeso(pendingLargeCustom.amount)}
                    </span>{' '}
                    for{' '}
                    <span className="font-bold">{pendingLargeCustom.name}</span>.
                    Is this correct? No HP has been deducted yet.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPendingLargeCustom(null)}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-400 bg-white text-slate-900 text-sm sm:text-base font-bold hover:bg-slate-100 transition-colors"
                >
                  Edit Amount
                </button>
                <button
                  type="button"
                  onClick={() =>
                    commitCustomExpense(
                      pendingLargeCustom.name,
                      pendingLargeCustom.amount,
                      pendingLargeCustom.category
                    )
                  }
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-amber-600 text-white text-sm sm:text-base font-bold hover:bg-amber-700 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
                >
                  Yes, Confirm &amp; Deduct HP
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Add to Quick Taps &amp; Log
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCustomOpen(false);
                  setCustomNameError('');
                  setCustomAmountError('');
                }}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base font-bold hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </form>
      )}

      {/* Inline Add Extra Money Form */}
      {isExtraOpen && (
        <form
          onSubmit={handleExtraSubmit}
          className="bg-emerald-50/70 border border-emerald-300 rounded-2xl p-4 flex flex-col gap-3.5"
          noValidate
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-display font-bold text-slate-900">
              Add Extra Money to Daily HP
            </h3>
            <button
              type="button"
              onClick={() => {
                setIsExtraOpen(false);
                setExtraError('');
              }}
              aria-label="Close Add Extra Money form"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-300 bg-white inline-flex items-center justify-center text-slate-900 hover:bg-slate-100"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-3.5">
            <div className="sm:w-56 min-w-0">
              <label
                htmlFor={extraAmountId}
                className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
              >
                Extra Amount (₱)
              </label>
              <input
                id={extraAmountId}
                type="number"
                min={1}
                step={1}
                required
                inputMode="numeric"
                aria-invalid={Boolean(extraError)}
                value={extraAmount}
                onChange={(e) => {
                  setExtraAmount(e.target.value);
                  if (extraError) setExtraError('');
                }}
                placeholder="100"
                className={`w-full min-h-[48px] rounded-xl border bg-white px-3.5 py-2.5 text-lg font-mono font-bold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                  extraError
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-slate-400 focus:border-slate-900'
                }`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {EXTRA_AMOUNT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setExtraAmount(String(preset));
                    if (extraError) setExtraError('');
                  }}
                  className="min-h-[48px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white font-mono text-sm font-bold text-slate-900 hover:border-slate-900"
                >
                  +{formatPeso(preset)}
                </button>
              ))}
            </div>
          </div>

          {extraError && (
            <p role="alert" className="text-sm font-bold text-red-700">
              {extraError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-base font-bold hover:bg-emerald-800 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Confirm Extra Money
            </button>
            <button
              type="button"
              onClick={() => {
                setIsExtraOpen(false);
                setExtraError('');
              }}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base font-bold hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {statusMessage && (
        <p
          aria-live="polite"
          className="text-sm sm:text-base font-bold text-slate-900"
        >
          {statusMessage}
        </p>
      )}
    </div>
  );
};

export const QuickCategoryLogger: React.FC<QuickCategoryLoggerProps> = (
  props
) => {
  return (
    <nav
      id="quick-expense-nav"
      aria-label="Quick Taps Navigation"
      className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-xs"
    >
      <ExpenseBarContent inputId="quick-log" {...props} />
    </nav>
  );
};

export const ExpenseBarDrawer: React.FC<ExpenseBarDrawerProps> = ({
  isOpen,
  remainingBalance,
  maxBudget,
  onClose,
  ...controlsProps
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:items-center justify-center bg-slate-900/50 backdrop-blur-xs lg:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expense-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full lg:max-w-3xl bg-white rounded-t-3xl lg:rounded-3xl border border-slate-200 p-4 sm:p-6 pb-6 shadow-xl max-h-[90vh] overflow-y-auto text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="lg:hidden w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-3"
        />

        <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-200">
          <div className="min-w-0">
            <h2
              id="expense-drawer-title"
              className="text-lg sm:text-xl font-display font-extrabold text-slate-900 truncate"
            >
              Quick Taps
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-800 tabular-nums">
              Balance: {formatPeso(remainingBalance)} / {formatPeso(maxBudget)}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quick Taps"
            className="min-h-[48px] min-w-[48px] rounded-xl border border-slate-300 inline-flex items-center justify-center text-slate-900 hover:bg-slate-100 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <ExpenseBarContent
          inputId="drawer-quick-log"
          inDrawer
          maxBudget={maxBudget}
          onCloseDrawer={onClose}
          {...controlsProps}
        />
      </div>
    </div>
  );
};
