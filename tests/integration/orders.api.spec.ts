import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { app } from '../../src/app.js';

describe('orders api', () => {
  it('returns pricing response', async () => {
    const res = await request(app).post('/orders/price').send({
      id: 'o-api-1',
      customerId: 'c-api-1',
      promoCode: 'SAVE10',
      taxRate: 0.1,
      lines: [{ sku: 'A', quantity: 1, unitPriceCents: 1000 }]
    });

    expect(res.status).toBe(200);
    expect(res.body.totalCents).toBeDefined();
  });
});
