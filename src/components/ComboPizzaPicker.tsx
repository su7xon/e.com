import React from 'react';
import { X } from 'lucide-react';
import { MenuItem } from '../types';
import { ComboRule } from '../lib/combos';
import { VegNonVegIcon } from './VegNonVegIcon';

interface ComboPizzaPickerProps {
  combo: MenuItem | null;
  rule: ComboRule | null;
  /** Pizzas this combo can be made with at the customer's store. */
  pizzas: MenuItem[];
  onPick: (pizza: MenuItem) => void;
  onClose: () => void;
}

/** Combo "Add": the customer picks the Different Sauce pizza, so the kitchen knows what to make. */
export const ComboPizzaPicker: React.FC<ComboPizzaPickerProps> = ({ combo, rule, pizzas, onPick, onClose }) => {
  if (!combo || !rule) return null;
  return (
    <div
      id="combo-pizza-picker"
      role="dialog"
      aria-modal="true"
      aria-labelledby="combo-pizza-picker-title"
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 p-5 pb-3 border-b border-slate-100">
          <div>
            <h2 id="combo-pizza-picker-title" className="text-base font-extrabold text-slate-900">
              Choose your pizza
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {combo.name} · {rule.size} pizza + {rule.extras} · ₹{combo.price}
            </p>
          </div>
          <button
            id="btn-close-combo-picker"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {pizzas.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">None of the pizzas for this combo are available right now.</p>
        ) : (
          <ul className="overflow-y-auto p-3 space-y-2">
            {pizzas.map((p) => (
              <li key={p.id}>
                <button
                  data-combo-pizza={p.name}
                  onClick={() => onPick(p)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-2xl border border-slate-200 hover:border-[#e31837] hover:bg-red-50/40 text-left transition-colors cursor-pointer"
                >
                  <img src={p.image} alt="" className="w-14 h-14 rounded-xl object-cover bg-slate-100 shrink-0" referrerPolicy="no-referrer" />
                  <span className="flex-1 min-w-0">
                    <span className="flex items-center gap-1.5">
                      <VegNonVegIcon isVeg={p.isVeg} />
                      <span className="text-sm font-bold text-slate-900">{p.name}</span>
                    </span>
                    {p.description && <span className="block text-xs text-slate-500 line-clamp-2 mt-0.5">{p.description}</span>}
                  </span>
                  <span className="shrink-0 text-xs font-extrabold text-[#e31837]">Add</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
