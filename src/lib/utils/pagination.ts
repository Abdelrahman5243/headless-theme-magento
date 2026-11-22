/**
 * Parses the `page` search param. Missing means page 1.
 * Returns null for anything that is not a positive integer.
 */
export function parsePageParam(value: string | string[] | undefined): number | null {
  if (value === undefined) return 1;
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;
  return Number(value);
}
