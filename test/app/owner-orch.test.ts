// ownerOrch (src/lib/items.ts): which manager doc an item's links, titles and chat link use.
import { describe, expect, it } from "vitest";
import { ownerOrch, type OrchRow } from "../../src/lib/items.ts";

const orchs = [{ id: "dp", session_url: "https://x/dp" }, { id: "DP192", session_url: "https://x/192" }] as OrchRow[];

describe("ownerOrch", () => {
  it("prefers the manager's doc when it exists", () => {
    expect(ownerOrch({ orchestrator: "dp", manager: "DP192" }, orchs)?.id).toBe("DP192");
  });
  it("falls back to the orchestrator when the manager's doc is missing", () => {
    expect(ownerOrch({ orchestrator: "dp", manager: "DP999" }, orchs)?.id).toBe("dp");
  });
  it("uses the orchestrator when no manager is set, and nothing when neither resolves", () => {
    expect(ownerOrch({ orchestrator: "dp" }, orchs)?.id).toBe("dp");
    expect(ownerOrch({ manager: "DP1" }, orchs)).toBeNull();
    expect(ownerOrch({}, orchs)).toBeNull();
  });
});
