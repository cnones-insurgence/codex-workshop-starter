import express from 'express';
import { ordersRouter } from './routes/orders.js';
import { loyaltyRouter } from './routes/loyalty.js';

const app = express();
app.use(express.json());
app.use('/orders', ordersRouter);
app.use('/loyalty', loyaltyRouter);

const port = Number(process.env.PORT || 3001);

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Starter API listening on ${port}`);
  });
}

export { app };
