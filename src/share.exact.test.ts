import { describe, expect, it } from "vitest";
import { isExactSum, residualBps, shares } from "./share";

describe("isExactSum", () => {
  it("is true for 50/50 and false for three equal parts", () => {
    const even = shares([
      { name: "a", units: 1n },
      { name: "b", units: 1n },
    ]);
    expect(even.ok).toBe(true);
    if (!even.ok) return;
    expect(residualBps(even.rows)).toBe(0n);
    expect(isExactSum(even.rows)).toBe(true);

    const three = shares([
      { name: "a", units: 1n },
      { name: "b", units: 1n },
      { name: "c", units: 1n },
    ]);
    expect(three.ok).toBe(true);
    if (!three.ok) return;
    expect(residualBps(three.rows)).toBe(1n);
    expect(isExactSum(three.rows)).toBe(false);
  });
});
