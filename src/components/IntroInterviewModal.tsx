import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  AllowanceCycle,
  DEFAULT_ALLOWANCE_AMOUNT,
  DEFAULT_ALLOWANCE_CYCLE,
  DEFAULT_DAILY_BUDGET,
  DEFAULT_SAVING_GOAL_ITEM,
  DEFAULT_TARGET_SAVINGS,
  SAMPLE_GOAL_SUGGESTIONS,
  formatPeso,
} from '../data/sampleBudget';

export interface InterviewValues {
  allowanceCycle: AllowanceCycle;
  allowanceAmount: number;
  savingGoalItem: string;
  targetSavings: number;
  dailyBudget: number;
}

interface IntroInterviewModalProps {
  isOpen: boolean;
  activeNickname?: string;
  initialValues: InterviewValues;
  onSave: (values: InterviewValues) => void;
  onOpenDemoLogin: () => void;
  onClose: () => void;
}

interface FieldErrors {
  dailyBudget?: string;
  allowanceAmount?: string;
  savingGoalItem?: string;
  targetSavings?: string;
}

export const IntroInterviewModal: React.FC<IntroInterviewModalProps> = ({
  isOpen,
  activeNickname,
  initialValues,
  onSave,
  onOpenDemoLogin,
  onClose,
}) => {
  const [allowanceCycle, setAllowanceCycle] = useState<AllowanceCycle>(
    initialValues.allowanceCycle || DEFAULT_ALLOWANCE_CYCLE
  );
  const [allowanceAmount, setAllowanceAmount] = useState<string>(
    String(initialValues.allowanceAmount || DEFAULT_ALLOWANCE_AMOUNT)
  );
  const [savingGoalItem, setSavingGoalItem] = useState<string>(
    initialValues.savingGoalItem || DEFAULT_SAVING_GOAL_ITEM
  );
  const [targetSavings, setTargetSavings] = useState<string>(
    String(initialValues.targetSavings || DEFAULT_TARGET_SAVINGS)
  );
  const [dailyBudget, setDailyBudget] = useState<string>(
    String(initialValues.dailyBudget || DEFAULT_DAILY_BUDGET)
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  // Sync only when modal opens so typing is never overwritten by parent re-renders
  useEffect(() => {
    if (isOpen) {
      setAllowanceCycle(initialValues.allowanceCycle || DEFAULT_ALLOWANCE_CYCLE);
      setAllowanceAmount(
        String(initialValues.allowanceAmount || DEFAULT_ALLOWANCE_AMOUNT)
      );
      setSavingGoalItem(initialValues.savingGoalItem || DEFAULT_SAVING_GOAL_ITEM);
      setTargetSavings(
        String(initialValues.targetSavings || DEFAULT_TARGET_SAVINGS)
      );
      setDailyBudget(String(initialValues.dailyBudget || DEFAULT_DAILY_BUDGET));
      setFieldErrors({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const parsedAllowance = Number(allowanceAmount) || 0;
  const schoolDays = allowanceCycle === 'weekly' ? 5 : 20;
  const suggestedDaily =
    parsedAllowance > 0
      ? Math.max(50, Math.round(parsedAllowance / schoolDays / 10) * 10)
      : 250;

  const handleCycleChange = (nextCycle: AllowanceCycle) => {
    setAllowanceCycle(nextCycle);
    if (nextCycle === 'monthly' && Number(allowanceAmount) <= 2500) {
      setAllowanceAmount('6000');
      setFieldErrors((prev) => ({ ...prev, allowanceAmount: undefined }));
    } else if (nextCycle === 'weekly' && Number(allowanceAmount) >= 4000) {
      setAllowanceAmount('1500');
      setFieldErrors((prev) => ({ ...prev, allowanceAmount: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dailyTrimmed = dailyBudget.trim();
    const allowanceTrimmed = allowanceAmount.trim();
    const goalTrimmed = savingGoalItem.trim();
    const targetTrimmed = targetSavings.trim();

    const dailyNum = Number(dailyTrimmed);
    const allowanceNum = Number(allowanceTrimmed);
    const targetNum = Number(targetTrimmed);

    const nextErrors: FieldErrors = {};

    if (!dailyTrimmed) {
      nextErrors.dailyBudget =
        'Daily budget cannot be blank — huwag iwanang blangko.';
    } else if (!Number.isFinite(dailyNum) || dailyNum <= 0) {
      nextErrors.dailyBudget =
        'Zero or negative numbers are not allowed because your daily budget HP must be greater than ₱0.';
    }

    if (!allowanceTrimmed) {
      nextErrors.allowanceAmount =
        'Allowance amount cannot be blank — huwag iwanang blangko.';
    } else if (!Number.isFinite(allowanceNum) || allowanceNum <= 0) {
      nextErrors.allowanceAmount =
        'Zero or negative numbers are not allowed because your allowance must be greater than ₱0.';
    }

    if (!goalTrimmed) {
      nextErrors.savingGoalItem =
        'Saving goal item cannot be blank — huwag iwanang blangko.';
    }

    if (!targetTrimmed) {
      nextErrors.targetSavings =
        'Target savings cannot be blank — huwag iwanang blangko.';
    } else if (!Number.isFinite(targetNum) || targetNum <= 0) {
      nextErrors.targetSavings =
        'Zero or negative numbers are not allowed because your target savings must be greater than ₱0.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    onSave({
      allowanceCycle,
      allowanceAmount: Math.round(allowanceNum),
      savingGoalItem: goalTrimmed,
      targetSavings: Math.round(targetNum),
      dailyBudget: Math.round(dailyNum),
    });
  };

  const hasAnyError = Object.values(fieldErrors).some(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-interview-title"
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-3xl p-4 sm:p-8 shadow-xl text-slate-900">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <h2
            id="intro-interview-title"
            className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 text-balance"
          >
            {activeNickname
              ? `Welcome, ${activeNickname}! Daily Budget & Goal`
              : 'Daily Budget & Saving Goal'}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Daily Budget and Goal pop-up"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 text-slate-900 hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4" noValidate>
          {/* 1. Daily Budget Upload (Sets Starting Daily HP) */}
          <div className="bg-blue-50/70 border-2 border-blue-300 rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <label
                htmlFor="interview-daily-budget"
                className="block text-base sm:text-lg font-bold text-slate-900"
              >
                01. Daily Budget — Starting HP (₱)
              </label>
              <button
                type="button"
                onClick={() => {
                  setDailyBudget(String(suggestedDaily));
                  setFieldErrors((prev) => ({ ...prev, dailyBudget: undefined }));
                }}
                className="text-sm font-bold text-blue-800 hover:underline underline-offset-4"
              >
                Use suggested: {formatPeso(suggestedDaily)}
              </button>
            </div>
            <input
              id="interview-daily-budget"
              type="number"
              min={1}
              step={10}
              required
              inputMode="numeric"
              aria-invalid={Boolean(fieldErrors.dailyBudget)}
              value={dailyBudget}
              onChange={(e) => {
                setDailyBudget(e.target.value);
                if (fieldErrors.dailyBudget) {
                  setFieldErrors((prev) => ({ ...prev, dailyBudget: undefined }));
                }
              }}
              placeholder="250"
              className={`w-full min-h-[52px] rounded-xl border bg-white px-4 py-2.5 text-2xl font-mono font-bold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                fieldErrors.dailyBudget
                  ? 'border-red-600 focus:border-red-700'
                  : 'border-slate-400 focus:border-slate-900'
              }`}
            />
            {fieldErrors.dailyBudget && (
              <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                {fieldErrors.dailyBudget}
              </p>
            )}
          </div>

          {/* 2. Weekly or Monthly Allowance */}
          <div className="bg-[#F7F8FA] border border-slate-200 rounded-2xl p-4 sm:p-5">
            <span className="block text-base font-bold text-slate-900 mb-3">
              02. Allowance Cycle
            </span>

            <div className="grid grid-cols-2 gap-2 p-1 bg-white border border-slate-300 rounded-xl mb-4">
              <button
                type="button"
                onClick={() => handleCycleChange('weekly')}
                className={`min-h-[44px] rounded-lg text-base font-bold transition-colors ${
                  allowanceCycle === 'weekly'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-900 hover:bg-slate-100'
                }`}
              >
                Weekly
              </button>
              <button
                type="button"
                onClick={() => handleCycleChange('monthly')}
                className={`min-h-[44px] rounded-lg text-base font-bold transition-colors ${
                  allowanceCycle === 'monthly'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-900 hover:bg-slate-100'
                }`}
              >
                Monthly
              </button>
            </div>

            <label
              htmlFor="interview-allowance"
              className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
            >
              {allowanceCycle === 'weekly' ? 'Weekly' : 'Monthly'} Allowance Amount (₱)
            </label>
            <input
              id="interview-allowance"
              type="number"
              min={1}
              step={50}
              required
              inputMode="numeric"
              aria-invalid={Boolean(fieldErrors.allowanceAmount)}
              value={allowanceAmount}
              onChange={(e) => {
                setAllowanceAmount(e.target.value);
                if (fieldErrors.allowanceAmount) {
                  setFieldErrors((prev) => ({
                    ...prev,
                    allowanceAmount: undefined,
                  }));
                }
              }}
              placeholder="1500"
              className={`w-full min-h-[48px] rounded-xl border bg-white px-4 py-2.5 text-lg font-mono font-bold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                fieldErrors.allowanceAmount
                  ? 'border-red-600 focus:border-red-700'
                  : 'border-slate-400 focus:border-slate-900'
              }`}
            />
            {fieldErrors.allowanceAmount && (
              <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                {fieldErrors.allowanceAmount}
              </p>
            )}
          </div>

          {/* 3. Saving Goal Item & Target Savings Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#F7F8FA] border border-slate-200 rounded-2xl p-4 sm:p-5">
            <div className="sm:col-span-7">
              <label
                htmlFor="interview-goal-item"
                className="block text-base font-bold text-slate-900 mb-1.5"
              >
                03. Saving Goal Item
              </label>
              <input
                id="interview-goal-item"
                type="text"
                required
                aria-invalid={Boolean(fieldErrors.savingGoalItem)}
                value={savingGoalItem}
                onChange={(e) => {
                  setSavingGoalItem(e.target.value);
                  if (fieldErrors.savingGoalItem) {
                    setFieldErrors((prev) => ({
                      ...prev,
                      savingGoalItem: undefined,
                    }));
                  }
                }}
                placeholder="e.g. Wireless Earbuds"
                className={`w-full min-h-[48px] rounded-xl border bg-white px-4 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                  fieldErrors.savingGoalItem
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-slate-400 focus:border-slate-900'
                }`}
              />
              {fieldErrors.savingGoalItem && (
                <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                  {fieldErrors.savingGoalItem}
                </p>
              )}
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="interview-target-savings"
                className="block text-base font-bold text-slate-900 mb-1.5"
              >
                04. Target Savings (₱)
              </label>
              <input
                id="interview-target-savings"
                type="number"
                min={1}
                step={50}
                required
                inputMode="numeric"
                aria-invalid={Boolean(fieldErrors.targetSavings)}
                value={targetSavings}
                onChange={(e) => {
                  setTargetSavings(e.target.value);
                  if (fieldErrors.targetSavings) {
                    setFieldErrors((prev) => ({
                      ...prev,
                      targetSavings: undefined,
                    }));
                  }
                }}
                placeholder="1200"
                className={`w-full min-h-[48px] rounded-xl border bg-white px-4 py-2.5 text-lg font-mono font-bold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                  fieldErrors.targetSavings
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-slate-400 focus:border-slate-900'
                }`}
              />
              {fieldErrors.targetSavings && (
                <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                  {fieldErrors.targetSavings}
                </p>
              )}
            </div>

            <div className="sm:col-span-12 flex flex-wrap items-center gap-2 pt-1">
              <span className="text-sm font-bold text-slate-800">Presets:</span>
              {SAMPLE_GOAL_SUGGESTIONS.map((goal) => (
                <button
                  key={goal.item}
                  type="button"
                  onClick={() => {
                    setSavingGoalItem(goal.item);
                    setTargetSavings(String(goal.target));
                    setFieldErrors((prev) => ({
                      ...prev,
                      savingGoalItem: undefined,
                      targetSavings: undefined,
                    }));
                  }}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-900 hover:border-slate-900 transition-colors whitespace-nowrap"
                >
                  {goal.item} ({formatPeso(goal.target)})
                </button>
              ))}
            </div>
          </div>

          {hasAnyError && (
            <p role="alert" className="text-sm sm:text-base font-bold text-red-700">
              Please fill in all required fields above — kumpletuhin ang lahat ng blangkong field.
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenDemoLogin}
              className="min-h-[50px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base font-bold text-slate-900 hover:bg-slate-100 transition-colors text-center"
            >
              Log In / Switch Account
            </button>

            <button
              type="submit"
              className="min-h-[52px] px-5 sm:px-6 py-3 rounded-xl bg-blue-700 text-white text-base sm:text-lg font-bold hover:bg-blue-800 active:scale-[0.99] transition-colors text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Upload &amp; Set Starting HP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
