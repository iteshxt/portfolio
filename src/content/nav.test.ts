import { describe, expect, it } from "vitest";
import { filterNav, NAV_ITEMS } from "./nav";

describe("filterNav", () => {
  it("returns every page for an empty query, but not downloads", () => {
    expect(filterNav(NAV_ITEMS, "  ")).toHaveLength(NAV_ITEMS.filter((i) => i.kind !== "file").length);
    expect(filterNav(NAV_ITEMS, "").map((i) => i.label)).not.toContain("Resume");
  });

  it("offers the resume when someone searches for it", () => {
    expect(filterNav(NAV_ITEMS, "resume").map((i) => i.label)).toEqual(["Resume"]);
    expect(filterNav(NAV_ITEMS, "cv").map((i) => i.label)).toEqual(["Resume"]);
  });

  it("matches day completions, night completions and page names", () => {
    expect(filterNav(NAV_ITEMS, "agent").map((i) => i.label)).toEqual(["Arcee"]);
    expect(filterNav(NAV_ITEMS, "webgpu").map((i) => i.label)).toEqual(["DiaChat"]);
    expect(filterNav(NAV_ITEMS, "dialabs").map((i) => i.label)).toEqual(["DiaLabs"]);
  });

  it("ignores a typed 'Show me' prefix", () => {
    expect(filterNav(NAV_ITEMS, "Show me real products").map((i) => i.label)).toEqual(["Work"]);
  });

  it("returns nothing for unrelated text (handed to Arcee instead)", () => {
    expect(filterNav(NAV_ITEMS, "what's his favourite food")).toEqual([]);
  });
});
