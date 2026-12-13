import test from "node:test";
import assert from "node:assert/strict";
import { calculateServiceQuote, SERVICES } from "../src/constants/pricingEngine.js";

test("returns null for an unknown service", () => {
  assert.equal(calculateServiceQuote("unknown", {}), null);
});

test("calculates a website estimate with setup and annual recurring costs", () => {
  const result = calculateServiceQuote("web_dev", {
    type: "landing",
    multiplierValue: "1",
    features: { seo: true },
    infrastructure: { hosting: "shared", support: "basic" },
    monthly: { hosting: "shared", support: "basic" },
  });

  assert.equal(result.currency, "KES ");
  assert.equal(result.dev, 23000);
  assert.equal(result.setup, 6000);
  assert.equal(result.monthly, 2500);
  assert.equal(result.totalOnceOff, 29000);
  assert.equal(result.total, 59000);
});

test("lodging base prices remain zero while selected modules are calculated", () => {
  const result = calculateServiceQuote("lodging_bms", {
    type: "guesthouse",
    multiplierValue: "5",
    features: { bms: true, web: true, online_booking: false, payment_integration: false },
    infrastructure: { deployment: "local" },
    monthly: { hosting: "local", support: "none" },
  });

  assert.equal(result.dev, 20000);
  assert.equal(result.setup, 2500);
  assert.equal(result.totalOnceOff, 22500);
  assert.equal(result.monthly, 0);
  assert.ok(Object.keys(SERVICES.lodging_bms.basePrices).length > 0);
});

test("keeps every service estimate at or above the KES 15,000 minimum", () => {
  const result = calculateServiceQuote("lodging_bms", {
    type: "guesthouse",
    multiplierValue: "5",
    features: {},
    infrastructure: { deployment: "local" },
    monthly: { hosting: "local", support: "none" },
  });

  assert.equal(result.dev, 15000);
  assert.equal(result.totalOnceOff, 17500);
  assert.deepEqual(result.breakdown, [{ name: "Minimum project fee", price: 15000 }]);
});
