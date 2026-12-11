import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { ExpenseCategory, formatPeso } from '../data/sampleBudget';

interface LargeExpenseModalProps {
  pendingExpense: {
    name: string;
    amount: number;
    category: ExpenseCategory;
  } | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export const LargeExpenseModal: React.FC<LargeExpenseModalProps> = ({
  pendingExpense,
  onCancel,
  onConfirm,
}) => {
  if (!pendingExpense) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="large-expense-title"
    >
      <div className="w-full max-w-md bg-white border border-amber-300 rounded-3xl p-6 sm:p-7 shadow-xl text-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 border border-amber-300 text-amber-900 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2
              id="large-expense-title"
              className="text-xl sm:text-2xl font-display font-extrabold text-slate-900"
            >
              Double-check this amount
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel and go back"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-base text-slate-800 leading-relaxed">
          You entered{' '}
          <span className="font-mono font-extrabold text-red-700">
            {formatPeso(pendingExpense.amount)}
          </span>{' '}
          for{' '}
          <span className="font-bold text-slate-900">
            {pendingExpense.name}
          </span>{' '}
          ({pendingExpense.category}). That looks unusually high for a single
          expense—please double-check before deducting HP.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Go Back
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-600 text-white text-base font-bold hover:bg-amber-700 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
          >
            Yes, Deduct HP
          </button>
        </div>
      </div>
    </div>
  );
};
