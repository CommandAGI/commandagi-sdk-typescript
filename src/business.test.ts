import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createClient,
  computeUnitEconomics,
  analyzeRevenueFunnel,
  evaluateExperiment,
  createBusinessCommand,
  rollupTelemetryToBusiness,
} from "./index.js";

function fakeFetch(reply: unknown) {
  const calls: { name: string; arguments: Record<string, unknown> }[] = [];
  const f = (async (_url: string, init: RequestInit) => {
    const body = JSON.parse(String(init.body));
    calls.push(body.params);
    return {
      async json() {
        return { jsonrpc: "2.0", id: 1, result: { content: [{ type: "text", text: JSON.stringify(reply) }] } };
      },
    } as unknown as Response;
  }) as unknown as typeof fetch;
  return { f, calls };
}

test("business-first namespaces wire cleanly onto CommandAGI client", async () => {
  const { f, calls } = fakeFetch({ ok: true, threadId: "th_biz_1" });
  const cagi = createClient({ apiKey: "cagi_test", fetchImpl: f });

  const econ = cagi.economics.unitEconomics({
    mrrUsd: 80_000,
    activeCustomers: 400,
    newCustomers: 50,
    salesMarketingSpendUsd: 20_000,
    grossMarginPct: 80,
    monthlyChurnRate: 0.02,
    startingMrrUsd: 70_000,
    expansionMrrUsd: 12_000,
    churnedMrrUsd: 2_000,
  });
  assert.equal(econ.arrUsd, 960_000);
  assert.equal(econ.cacUsd, 400);
  assert.equal(econ.ltvUsd, 8000);
  assert.equal(econ.ltvToCac, 20);
  assert.equal(econ.netDollarRetentionPct, 114.29);

  const market = cagi.intelligence.marketShare(
    { name: "AI Analytics", lens: "sensor_tower", region: "US" },
    [{ name: "Incumbent", estimatedMonthlyRevenueUsd: 320_000 }],
    { name: "MyVenture", mrrUsd: 80_000 },
  );
  assert.equal(market.selfRank, 2);
  assert.equal(market.selfSharePct, 20);

  const funnel = cagi.intelligence.funnel(
    [
      { id: "visit", name: "Visit", visitors: 5000 },
      { id: "checkout", name: "Checkout", visitors: 500, benchmarkConversionRate: 0.15 },
      { id: "paid", name: "Paid", visitors: 250 },
    ],
    { avgOrderValueUsd: 120 },
  );
  assert.equal(funnel.biggestLeakStepId, "checkout");
  assert.ok(funnel.totalRevenueAtRiskUsd > 0);

  const readout = cagi.experiments.evaluate({
    name: "Annual Default",
    monthlyTraffic: 10_000,
    control: { visitors: 2000, conversions: 100, revenueUsd: 10_000 },
    variant: { visitors: 2000, conversions: 150, revenueUsd: 18_000 },
  });
  assert.equal(readout.decision, "ship_variant");
  assert.ok(readout.estimatedAnnualImpactUsd > 400_000);

  const cmd = cagi.commands.fromSessionOpportunity({
    id: "opp-1",
    sessionId: "sess_1",
    path: "/checkout",
    findingKind: "rage",
    estimatedMonthlyLossUsd: 3500,
    recommendedFix: "Fix disabled Apple Pay button",
  });
  await cagi.commands.submit(cmd);
  assert.equal(calls[0]!.name, "create_thread");
  assert.ok(String(calls[0]!.arguments.intent).includes("owner_review"));

  const rollup = cagi.telemetry.rollup(
    [
      { sid: "s1", type: "pageview", path: "/pricing" },
      { sid: "s1", type: "rage_click", path: "/pricing" },
    ],
    [{ sid: "s1", amountUsd: 99 }],
  );
  assert.equal(rollup.businessRollup.revenueObservedUsd, 99);
  assert.equal(rollup.telemetrySummary.rageClicks, 1);
});

test("top-level pure functions enforce guardrails offline without a client", () => {
  assert.throws(() =>
    createBusinessCommand({
      title: "Bad auto high risk",
      target: "pricing:pro",
      riskClass: "critical",
      approvalPolicy: "auto_within_limit",
      rollbackPlan: "Revert",
    }),
  );
  assert.equal(computeUnitEconomics({ mrrUsd: 10_000 }).arrUsd, 120_000);
  assert.equal(analyzeRevenueFunnel([], {}).entryVisitors, 0);
  assert.equal(
    evaluateExperiment({
      control: { visitors: 10, conversions: 1, revenueUsd: 100 },
      variant: { visitors: 10, conversions: 2, revenueUsd: 200 },
    }).decision,
    "keep_running",
  );
  assert.equal(rollupTelemetryToBusiness([], []).telemetrySummary.totalEvents, 0);
});
