export type OrderLine = {
  sku: string;
  quantity: number;
  unitPriceCents: number;
};

export type Order = {
  id: string;
  customerId: string;
  lines: OrderLine[];
  taxRate: number;
  promoCode?: string;
};
