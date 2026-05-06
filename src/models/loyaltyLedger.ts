// Intentionally mixed naming style for AGENTS before/after contrast.
export type LoyaltyLedgerEntry = {
  customerId: string;
  eventType: 'EARN' | 'REDEEM';
  pointsDelta: number;
  orderRef?: string;
  createdAt: string;
};
