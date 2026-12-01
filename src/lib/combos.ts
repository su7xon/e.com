import type { MenuItem, PizzaSize } from '../types';

/**
 * Combos made with a Different Sauce pizza the customer chooses, as on the menu card.
 * Counter Billing and the website both use this, so the bill and KOT name the pizza the same way.
 */
export interface ComboRule {
  veg: boolean;
  size: PizzaSize;
  /** What comes with the pizza, as printed on the stores' old bills. */
  extras: string;
}

const FOR_ONE = '1 FF + 1 Coldrink 250ml';
const FOR_TWO = '1 GB + Dip + 1 FF + 1 Coldrink 750ml';

export const COMBO_RULES: Record<string, ComboRule> = {
  'p-combo-1-person-veg': { veg: true, size: 'Regular', extras: FOR_ONE },
  'p-combo-1-person-nonveg': { veg: false, size: 'Regular', extras: FOR_ONE },
  'p-combo-2-persons-veg': { veg: true, size: 'Medium', extras: FOR_TWO },
  'p-combo-2-persons-nonveg': { veg: false, size: 'Medium', extras: FOR_TWO },
};

/** The Different Sauce pizzas a combo can be made with, from the given (store's) menu. */
export const comboPizzas = (rule: ComboRule, menu: MenuItem[]): MenuItem[] =>
  menu.filter(
    (m) =>
      m.category === (rule.veg ? 'veg-pizza' : 'non-veg-pizza') &&
      (m.subCategoryTitle || '').includes('Different Sauces') &&
      m.isAvailable !== false,
  );

/** Bill / KOT line for a combo: "Achari Veg Pizza + 1 FF + 1 Coldrink 250ml". */
export const comboLineName = (pizzaName: string, rule: ComboRule): string => `${pizzaName} + ${rule.extras}`;
