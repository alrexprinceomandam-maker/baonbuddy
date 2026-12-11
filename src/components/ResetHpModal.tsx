import React from 'react';
import { RotateCcw, X } from 'lucide-react';
import { formatPeso } from '../data/sampleBudget';

interface ResetHpModalProps {
  isOpen: boolean;
  baseBudget: number;
  currentBalance: number;
  expenseCount: number;
  carriedDebt?: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ResetHpModal: React.FC<ResetHpModalProps> = ({
  isOpen,
  baseBudget,
  currentBalance,
  expenseCount,
  carriedDebt = 0,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-hp-title"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xl text-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2
              id="reset-hp-title"
              className="text-2xl font-display font-extrabold text-slate-900"
            >
              Reset Daily HP?
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel reset HP"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
          Confirming this will clear today&apos;s {expenseCount}{' '}
          {expenseCount === 1 ? 'expense' : 'expenses'}
          {carriedDebt > 0 ? ` and ${formatPeso(carriedDebt)} carried debt` : ''}, restoring your HP bar to{' '}
          <span className="font-mono font-bold text-slate-900">
            {formatPeso(baseBudget)}
          </span>{' '}
          (currently{' '}
          <span className="font-mono font-bold text-slate-900">
            {formatPeso(currentBalance)}
          </span>
          ).
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold text-slate-800 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[48px] px-4 py-2.5 rounded-xl bg-red-700 text-white text-base font-bold hover:bg-red-800 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            Confirm Reset
          </button>
        </div>
      </div>
    </div>
  );
};
