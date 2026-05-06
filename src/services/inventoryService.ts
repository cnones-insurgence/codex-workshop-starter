export type AllocationResult = {
  requestedQty: number;
  fulfilledQty: number;
  backorderQty: number;
};

export function allocateStock(requestedQty: number, availableQty: number): AllocationResult {
  const fulfilledQty = Math.min(requestedQty, availableQty);
  return {
    requestedQty,
    fulfilledQty,
    backorderQty: requestedQty - fulfilledQty
  };
}
