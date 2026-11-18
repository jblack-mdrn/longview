import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { trackEvent } from "./analytics";

function setTracker(umami?: Window["umami"]) {
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { umami },
  });
}

afterEach(() => {
  Reflect.deleteProperty(globalThis, "window");
});

test("is safe outside the browser", () => {
  assert.doesNotThrow(() => trackEvent("cta_clicked"));
});

test("is safe when the published tracker is absent", () => {
  setTracker();
  assert.doesNotThrow(() => trackEvent("cta_clicked"));
});

test("passes event names and properties to the tracker", () => {
  const calls: unknown[] = [];
  setTracker({ track: (...args) => { calls.push(args); } });
  trackEvent("navigation_clicked", { section: "contact", location: "mobile" });
  assert.deepEqual(calls, [
    ["navigation_clicked", { section: "contact", location: "mobile" }],
  ]);
});

test("does not let tracker exceptions break user interactions", () => {
  setTracker({ track: () => { throw new Error("Tracker unavailable"); } });
  assert.doesNotThrow(() => trackEvent("contact_form_submitted"));
});

test("handles rejected tracking requests", async () => {
  setTracker({ track: () => Promise.reject(new Error("Network unavailable")) });
  trackEvent("email_clicked");
  await new Promise((resolve) => setImmediate(resolve));
});
