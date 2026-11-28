import { describe, expect, it } from "vitest";
import { normalizedEventName } from "../../src/lib/diagnostic-v3/normalized-store";

describe("diagnostic V3 full-result view event normalization", () => {
  it("maps the exact full-view telemetry fields to permitted database event names", () => {
    // POST /api/diagnostic/v3: action=view, stage=full, answer_revision=13,
    // step=8, fast_ux=true, trust_variant=ziv_baruch
    expect(normalizedEventName("full_result_view")).toBe("full_result_view");
    expect(normalizedEventName("qualification_shown")).toBe("diagnostic_view");
    expect(normalizedEventName("booking_cta_shown")).toBe("diagnostic_view");
    expect(normalizedEventName("booking_card_position")).toBe("diagnostic_view");
    expect(normalizedEventName("fast_ux")).toBe("verification_checked");
    expect(normalizedEventName("trust_variant")).toBe("verification_checked");
  });

  it("keeps other existing diagnostic event mappings unchanged", () => {
    expect(normalizedEventName("question_shown")).toBe("diagnostic_view");
    expect(normalizedEventName("interaction_error")).toBe("verification_checked");
    expect(normalizedEventName("analysis_completed")).toBe("analysis_completed");
  });
});
