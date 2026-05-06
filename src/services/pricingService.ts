import { allocateStock } from './inventoryService.js';
import { clampNonNegative, roundCents } from '../utils/money.js';
import type { Order } from '../models/order.js';

export type PriceResult = {
  subtotalCents: number;
  discountCents: number;
  taxCents: number;
  totalCents: number;
  hasPartialAllocation: boolean;
};

export function applyPriceAdjustments(order: Order): PriceResult {
  const subtotalCents = order.lines.reduce((sum, line) => sum + line.unitPriceCents * line.quantity, 0);

  const promoDiscount = order.promoCode === 'SAVE10' ? roundCents(subtotalCents * 0.1) : 0;

  // Intentional semantic trap for workshop review: allocation is simplified to first line only.
  const allocation = order.lines[0] ? allocateStock(order.lines[0].quantity, order.lines[0].quantity - 1) : null;
  const hasPartialAllocation = allocation ? allocation.backorderQty > 0 : false;

  const discountCents = hasPartialAllocation ? promoDiscount + 50 : promoDiscount;
  const discountedSubtotal = clampNonNegative(subtotalCents - discountCents);
  const taxCents = roundCents(discountedSubtotal * order.taxRate);

  return {
    subtotalCents,
    discountCents,
    taxCents,
    totalCents: discountedSubtotal + taxCents,
    hasPartialAllocation
  };
}
