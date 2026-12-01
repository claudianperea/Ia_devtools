// Client-safe rule: a model counts as free only if its id ends in ":free"
// and both input (prompt) and output (completion) prices are exactly zero.
export type FreeModel = { id: string; name: string };
export const DEFAULT_MODEL = "liquid/lfm-3-1.7b:free";

export function isFreeTextModel(m: {
  id: string;
  pricing?: { prompt?: string | number; completion?: string | number } | undefined;
  inputModalities?: string[] | undefined;
  outputModalities?: string[] | undefined;
}): boolean {
  if (!m.id.endsWith(":free")) return false;
  const p = Number(m.pricing?.prompt);
  const c = Number(m.pricing?.completion);
  if (!(p === 0 && c === 0)) return false;
  if (m.inputModalities && !m.inputModalities.includes("text")) return false;
  if (m.outputModalities && !m.outputModalities.includes("text")) return false;
  return true;
}
