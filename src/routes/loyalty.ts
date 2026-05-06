import { Router } from 'express';
import { awardPoints, getBalance, redeemPoints } from '../services/loyaltyService.js';

export const loyaltyRouter = Router();

loyaltyRouter.post('/award', (req, res) => {
  const { customerId, orderRef, amountCents } = req.body;
  const result = awardPoints(customerId, orderRef, amountCents);
  res.json(result);
});

loyaltyRouter.post('/redeem', (req, res) => {
  const { customerId, points, orderRef } = req.body;
  const result = redeemPoints(customerId, points, orderRef);
  res.json(result);
});

loyaltyRouter.get('/balance/:customerId', (req, res) => {
  const points = getBalance(req.params.customerId);
  res.json({ customerId: req.params.customerId, points });
});
