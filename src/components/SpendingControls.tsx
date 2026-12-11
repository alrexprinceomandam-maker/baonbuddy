import React from 'react';
import { Trash2, Undo2 } from 'lucide-react';
import { ExpenseItem, formatPeso } from '../data/sampleBudget';

interface SpendingControlsProps {
  budget: number;
  effectiveBudget?: number;
  expenses: ExpenseItem[];
  onRemoveExpense: (id: string) => void;
  onUndoLastEntry?: () => void;
}

export const SpendingControls: React.FC<SpendingControlsProps> = ({
  budget,
  effectiveBudget,
  expenses,
  onRemoveExpense,
  onUndoLastEntry,
}) => {
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = (effectiveBudget ?? budget) - totalSpent;

  return (
    <section
      id="expense-log"
      aria-label="Today's Expenses Log"
      className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Today&apos;s Expenses
          </h2>
          <p className="text-sm sm:text-base font-semibold text-slate-800 mt-0.5">
            {expenses.length} {expenses.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {expenses.length > 0 && onUndoLastEntry && (
            <button
              type="button"
              onClick={onUndoLastEntry}
              className="min-h-[46px] px-3.5 py-2 rounded-xl border border-amber-400 bg-amber-50 text-slate-900 text-sm font-bold inline-flex items-center gap-1.5 hover:bg-amber-100 active:scale-[0.98] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
            >
              <Undo2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Undo Last Entry</span>
            </button>
          )}
          <span className="font-mono text-2xl font-bold tabular-nums text-slate-900">
            {formatPeso(totalSpent)}
          </span>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-lg font-display font-bold text-slate-900">
            No expenses logged today.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200">
          {expenses.map((item) => (
            <li
              key={item.id}
              className="py-3.5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-lg font-bold text-slate-900 truncate">
                  {item.name}
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {item.category} · {item.time}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-xl font-bold tabular-nums text-slate-900">
                  -{formatPeso(item.amount)}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveExpense(item.id)}
                  aria-label={`Remove ${item.name}`}
                  title="Remove expense"
                  className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-slate-300 text-slate-900 hover:bg-red-50 hover:text-red-700 hover:border-red-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Trash2 className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between gap-4 text-lg font-bold">
        <span className="text-slate-800">Remaining Balance</span>
        <span
          className={`font-mono text-2xl tabular-nums ${
            remaining <= 0 ? 'text-red-700' : 'text-slate-900'
          }`}
        >
          {formatPeso(remaining)}
        </span>
      </div>
    </section>
  );
};
