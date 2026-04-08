export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function assertNonEmptyString(value: unknown): asserts value is string {
  if (!isNonEmptyString(value)) {
    throw new Error("Expected a non-empty string");
  }
}

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

export function assertFiniteNumber(value: unknown): asserts value is number {
  if (!isFiniteNumber(value)) {
    throw new Error("Expected a finite number");
  }
}
