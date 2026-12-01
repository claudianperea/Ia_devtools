import { describe, it, expect } from "vitest";
import { isFreeTextModel } from "../lib/free-models";

describe("isFreeTextModel", () => {
  it("accepts :free with zero input and output price", () => {
    expect(isFreeTextModel({ id: "liquid/lfm-3-1.7b:free", pricing: { prompt: "0", completion: "0" } })).toBe(true);
  });
  it("rejects ids without :free", () => {
    expect(isFreeTextModel({ id: "openai/gpt-5", pricing: { prompt: "0", completion: "0" } })).toBe(false);
  });
  it("rejects :free with a non-zero price", () => {
    expect(isFreeTextModel({ id: "x/y:free", pricing: { prompt: "0", completion: "0.000001" } })).toBe(false);
  });
  it("rejects non-text output", () => {
    expect(isFreeTextModel({ id: "x/y:free", pricing: { prompt: "0", completion: "0" }, outputModalities: ["image"] })).toBe(false);
  });
});
