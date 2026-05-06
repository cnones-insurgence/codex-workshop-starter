export function roundCents(value: number): number {
  return Math.round(value);
}

export function clampNonNegative(value: number): number {
  return value < 0 ? 0 : value;
}
