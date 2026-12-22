import { describe, expect, it } from "vitest";
import { COACHING_PRICE } from "../../src/lib/public-offer";
import { buildCoachingServiceJsonLd, buildItayPersonJsonLd, buildPushOrganizationJsonLd } from "../../src/lib/public-schema";
describe("approved coaching offer", () => {
  it("connects the entities and exposes the approved VAT-exclusive and inclusive ranges where visible", () => {
    const service = buildCoachingServiceJsonLd(true);
    expect(service.provider["@id"]).toBe(buildPushOrganizationJsonLd()["@id"]);
    expect(buildItayPersonJsonLd().worksFor["@id"]).toBe(service.provider["@id"]);
    expect(service.offers?.priceSpecification).toEqual([
      expect.objectContaining({minPrice:4500,maxPrice:7200,valueAddedTaxIncluded:false}),
      expect.objectContaining({minPrice:5310,maxPrice:8496,valueAddedTaxIncluded:true}),
    ]);
    expect(service.offers?.description).toBe(COACHING_PRICE.text);
    expect(buildCoachingServiceJsonLd().offers).toBeUndefined();
  });
});
