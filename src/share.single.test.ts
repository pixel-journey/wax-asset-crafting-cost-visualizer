import { describe, expect, it } from "vitest";
import { isExactSum, isSinglePart, shares } from "./share";

describe("isSinglePart", () => {
  it("is true for one part at 10000 bps", () => {
    const row = shares([{ name: "ore", units: 5n }]);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(isSinglePart(row.rows)).toBe(true);
    expect(isExactSum(row.rows)).toBe(true);
    expect(row.rows[0].bps).toBe(10_000n);
  });
});
