import { describe, expect, it } from 'vitest';
import { applyPriceAdjustments } from '../src/services/pricingService.js';

describe('applyPriceAdjustments', () => {
  it('applies SAVE10 discount and tax', () => {
    const result = applyPriceAdjustments({
      id: 'o-1',
      customerId: 'c-1',
      promoCode: 'SAVE10',
      taxRate: 0.1,
      lines: [{ sku: 'A', quantity: 2, unitPriceCents: 1000 }]
    });

    expect(result.subtotalCents).toBe(2000);
    expect(result.discountCents).toBeGreaterThan(0);
    expect(result.totalCents).toBeGreaterThan(0);
  });
});
