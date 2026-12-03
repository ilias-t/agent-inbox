// ownerOrch (src/lib/items.ts): which manager doc an item's links, titles and chat link use.
import { describe, expect, it } from "vitest";
import { ownerOrch, type OrchRow } from "../../src/lib/items.ts";

const orchs = [{ id: "lead", session_url: "https://x/lead" }, { id: "O3", session_url: "https://x/o3" }] as OrchRow[];

describe("ownerOrch", () => {
  it("prefers the manager's doc when it exists", () => {
    expect(ownerOrch({ orchestrator: "lead", manager: "O3" }, orchs)?.id).toBe("O3");
  });
  it("falls back to the orchestrator when the manager's doc is missing", () => {
    expect(ownerOrch({ orchestrator: "lead", manager: "O9" }, orchs)?.id).toBe("lead");
  });
  it("uses the orchestrator when no manager is set, and nothing when neither resolves", () => {
    expect(ownerOrch({ orchestrator: "lead" }, orchs)?.id).toBe("lead");
    expect(ownerOrch({ manager: "O1" }, orchs)).toBeNull();
    expect(ownerOrch({}, orchs)).toBeNull();
  });
});
