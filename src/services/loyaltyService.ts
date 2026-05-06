import type { LoyaltyLedgerEntry } from '../models/loyaltyLedger.js';

const ledger: LoyaltyLedgerEntry[] = [];

export function awardPoints(customerId: string, orderRef: string, amountCents: number): LoyaltyLedgerEntry {
  const points = Math.floor(amountCents / 100);
  const entry: LoyaltyLedgerEntry = {
    customerId,
    eventType: 'EARN',
    pointsDelta: points,
    orderRef,
    createdAt: new Date().toISOString()
  };
  ledger.push(entry);
  return entry;
}

export function redeemPoints(customerId: string, points: number, orderRef: string): LoyaltyLedgerEntry {
  const entry: LoyaltyLedgerEntry = {
    customerId,
    eventType: 'REDEEM',
    pointsDelta: -Math.abs(points),
    orderRef,
    createdAt: new Date().toISOString()
  };
  ledger.push(entry);
  return entry;
}

export function getBalance(customerId: string): number {
  return ledger.filter((x) => x.customerId === customerId).reduce((sum, x) => sum + x.pointsDelta, 0);
}
