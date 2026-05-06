import { describe, expect, it } from 'vitest';
import { awardPoints, getBalance, redeemPoints } from '../src/services/loyaltyService.js';

describe('loyaltyService', () => {
  it('awards and redeems points', () => {
    awardPoints('c-1', 'o-1', 1050);
    redeemPoints('c-1', 3, 'o-1');
    expect(getBalance('c-1')).toBeGreaterThanOrEqual(0);
  });
});
