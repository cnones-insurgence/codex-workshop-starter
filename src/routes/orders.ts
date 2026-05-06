import { Router } from 'express';
import { applyPriceAdjustments } from '../services/pricingService.js';
import type { Order } from '../models/order.js';

export const ordersRouter = Router();

ordersRouter.post('/price', (req, res) => {
  const order = req.body as Order;
  const result = applyPriceAdjustments(order);
  res.json(result);
});
