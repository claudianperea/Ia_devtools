import { describe, it, expect } from "vitest";
import { sourcesFor } from "../lib/sources";
describe("sourcesFor", () => {
  it("adds the jaguar reference for jaguar questions", () => {
    expect(sourcesFor("¿Qué come el jaguar?").map((s) => s.url)).toContain("https://animals.sandiegozoo.org/animals/jaguar");
  });
  it("always includes general Colombian biodiversity sources", () => {
    expect(sourcesFor("hola").map((s) => s.url)).toContain("https://biodiversidad.co/");
  });
});
