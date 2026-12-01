"use client";

import { useLayoutEffect } from "react";

import { captureVisitInBrowser } from "@/lib/analytics/visit-attribution";

/**
 * Records first-touch campaign attribution for the tab and a long-lived
 * internal-traffic flag. Layout effect runs before diagnostic fetches.
 */
export function VisitAttributionCapture() {
  useLayoutEffect(() => {
    captureVisitInBrowser();
  }, []);
  return null;
}
