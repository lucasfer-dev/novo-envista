import { describe, expect, it } from "vitest";
import { VERIFIED_COMPETITION_CATALOG_2027 } from "./catalog-2027";
import { VERIFIED_COMPETITION_CATALOG_2026 } from "./catalog-2026";
import { normalizeCompetitionStatus } from "./status-validation";

describe("2027 verified competition catalog", () => {
  it("has unique IDs and matching stable slugs across editions", () => {
    const all = [...VERIFIED_COMPETITION_CATALOG_2026, ...VERIFIED_COMPETITION_CATALOG_2027];
    expect(new Set(all.map(item => item.id)).size).toBe(all.length);
    for (const item of VERIFIED_COMPETITION_CATALOG_2027) {
      expect(Buffer.from(item.slug, "base64url").toString("utf8")).toBe(item.id);
      expect(item.officialUrl).toMatch(/^https:\/\//);
      expect(item.evidence).toContain("15/12/2026");
    }
  });

  it("lists verified statuses on verification day", () => {
    const items = VERIFIED_COMPETITION_CATALOG_2027.map(item => normalizeCompetitionStatus(item, new Date("2026-12-15T18:00:00Z")));
    expect(items.filter(item => item.status === "OPEN")).toHaveLength(42);
    expect(items.filter(item => item.status === "UPCOMING")).toHaveLength(19);
    expect(items.filter(item => item.status === "CLOSED")).toHaveLength(4);
    expect(items.filter(item => item.status === "UNKNOWN")).toHaveLength(2);
  });

  it("automatically closes expired registrations without inventing dates", () => {
    const items = VERIFIED_COMPETITION_CATALOG_2027.map(item => normalizeCompetitionStatus(item, new Date("2029-01-01T18:00:00Z")));
    for (const item of items.filter(item => item.registrationEnd !== null)) {
      expect(item.status).toBe("CLOSED");
    }
    expect(items.find(item => item.id === "sunnyhacks-2027-01")?.status).toBe("CLOSED");
    expect(items.find(item => item.id === "loreal-brandstorm-2027")?.registrationEnd).toBeNull();
    const wro = items.find(item => item.id === "wro-brasil-2027");
    expect(wro?.status).toBe("UPCOMING");
    expect(wro?.registrationEnd).toBeNull();
    expect(items.find(item => item.id === "isef-2027")?.status).toBe("CLOSED");
    expect(items.find(item => item.id === "south-summit-brazil-2027")?.status).toBe("UNKNOWN");
  });
});
