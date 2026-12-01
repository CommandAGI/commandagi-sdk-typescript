/**
 * BUSINESS & ENTREPRENEUR INTELLIGENCE LAYER FOR THE COMMANDAGI TYPESCRIPT SDK.
 *
 * Orients the SDK around how founders, operators, and executives run a business — Sensor Tower +
 * PostHog++++ with closed-loop bounded commands — while neatly subordinating raw developer telemetry
 * as a secondary ingestion layer underneath (`cagi.telemetry`).
 *
 * Zero runtime dependencies: works offline (for local modeling/evaluation) and online over `/mcp`.
 */
import type { Args } from "./generated.js";

export type ProvenanceStatus = "observed" | "derived" | "modeled" | "planned";
export type RiskClass = "low" | "medium" | "high" | "critical";
export type ApprovalPolicy = "auto_within_limit" | "owner_review" | "dual_approval" | "manual_only";
export type CommandState =
  | "draft"
  | "pending_approval"
  | "approved"
  | "executing"
  | "completed"
  | "rolled_back"
  | "rejected";
export type SignalDirection = "rising" | "falling" | "inflection" | "anomaly" | "stable";
export type DatasetLens =
  | "sensor_tower"
  | "consumer_edge"
  | "whop"
  | "gamalytic"
  | "airdna"
  | "first_party"
  | "macro";

export interface Provenance {
  status: ProvenanceStatus;
  source: string;
  observedAt: string | null;
  confidence: number | null;
  notes: string | null;
}

export interface ProductLine {
  id: string;
  name: string;
  pricingModel?: string;
  mrrUsd?: number;
  grossMarginPct?: number;
}

export interface BusinessProfile {
  id: string;
  name: string;
  category: string;
  stage: string;
  currency: string;
  website: string | null;
  productLines: ProductLine[];
}

export interface UnitEconomicsInput {
  currency?: string;
  mrrUsd?: number;
  arrUsd?: number;
  gmvUsd?: number;
  revenueUsd?: number;
  cogsUsd?: number;
  activeCustomers?: number;
  newCustomers?: number;
  salesMarketingSpendUsd?: number;
  avgMonthlyRevenuePerCustomerUsd?: number;
  monthlyChurnRate?: number;
  grossMarginPct?: number;
  startingMrrUsd?: number;
  expansionMrrUsd?: number;
  contractionMrrUsd?: number;
  churnedMrrUsd?: number;
  netBurnUsd?: number;
  netNewArrUsd?: number;
  cacUsd?: number;
  ltvUsd?: number;
  netDollarRetentionPct?: number;
  grossDollarRetentionPct?: number;
  provenance?: Partial<Provenance>;
}

export interface UnitEconomics {
  currency: string;
  mrrUsd: number;
  arrUsd: number;
  gmvUsd: number | null;
  revenueUsd: number;
  takeRatePct: number | null;
  grossMarginPct: number | null;
  arpuUsd: number | null;
  cacUsd: number | null;
  ltvUsd: number | null;
  ltvToCac: number | null;
  paybackMonths: number | null;
  monthlyChurnRatePct: number | null;
  netDollarRetentionPct: number | null;
  grossDollarRetentionPct: number | null;
  burnMultiple: number | null;
  healthFlags: Array<{ code: string; severity: "good" | "warn"; message: string }>;
  provenance: Provenance;
}

export interface ChannelInput {
  id?: string;
  name?: string;
  kind?: string;
  spendUsd?: number;
  revenueUsd?: number;
  customers?: number;
  grossMarginPct?: number;
  provenance?: Partial<Provenance>;
}

export interface ChannelMix {
  totalSpendUsd: number;
  totalRevenueUsd: number;
  totalCustomers: number;
  blendedRoas: number | null;
  blendedCacUsd: number | null;
  channels: Array<{
    id: string;
    name: string;
    kind: string;
    spendUsd: number;
    revenueUsd: number;
    customers: number;
    spendSharePct: number;
    revenueSharePct: number;
    roas: number | null;
    cacUsd: number | null;
    contributionUsd: number;
    provenance: Provenance;
  }>;
}

export interface MarketCategory {
  id?: string;
  name?: string;
  lens?: DatasetLens;
  region?: string;
  period?: string | null;
  totalMonthlyRevenueUsd?: number;
  provenance?: Partial<Provenance>;
}

export interface CompetitorSnapshot {
  id?: string;
  name?: string;
  isSelf?: boolean;
  estimatedMonthlyRevenueUsd?: number;
  estimatedMonthlyDownloads?: number;
  estimatedActiveUsers?: number;
  momGrowthPct?: number;
  yoyGrowthPct?: number;
  avgRating?: number;
  primaryChannel?: string | null;
  pricingSummary?: string | null;
  provenance?: Partial<Provenance>;
}

export interface MarketShareEstimate {
  category: { id: string; name: string; lens: DatasetLens; region: string; period: string | null };
  totalMonthlyRevenueUsd: number;
  hhi: number;
  concentration: "fragmented" | "moderate" | "concentrated";
  selfRank: number | null;
  selfSharePct: number | null;
  competitors: Array<CompetitorSnapshot & { id: string; name: string; isSelf: boolean; rank: number; sharePct: number; provenance: Provenance }>;
  provenance: Provenance;
}

export interface MetricSeries {
  id?: string;
  name?: string;
  category?: string;
  unit?: string;
  points: Array<{ period: string; value: number; provenance?: Partial<Provenance> }>;
  provenance?: Partial<Provenance>;
}

export interface TrendSignal {
  id: string;
  seriesId: string;
  name: string;
  category: string | null;
  unit: string;
  period: string | null;
  previousPeriod: string | null;
  latestValue: number;
  previousValue: number;
  delta: number;
  deltaPct: number | null;
  zScore: number | null;
  direction: SignalDirection;
  provenance: Provenance;
}

export interface PricingMove {
  id: string;
  competitor: string;
  plan: string;
  kind: string;
  oldPriceUsd: number | null;
  newPriceUsd: number | null;
  pctChange: number | null;
  observedAt: string | null;
  notes: string | null;
  provenance: Provenance;
}

export interface DatasetQuery {
  lens?: DatasetLens;
  category?: string;
  region?: string;
  status?: ProvenanceStatus | ProvenanceStatus[];
  minConfidence?: number;
  search?: string;
  limit?: number;
}

export interface DatasetRecord {
  id: string;
  name: string;
  lens: DatasetLens;
  category: string;
  region: string;
  cadence: string;
  rowCount: number | null;
  priceUsdPerMonth: number | null;
  description: string;
  provenance: Provenance;
}

export interface RevenueFunnelStepInput {
  id?: string;
  name?: string;
  visitors: number;
  avgOrderValueUsd?: number;
  benchmarkConversionRate?: number;
  recommendedAction?: string;
}

export interface RevenueFunnel {
  periodDays: number;
  avgOrderValueUsd: number;
  entryVisitors: number;
  convertedVisitors: number;
  overallConversionRatePct: number;
  observedRevenueUsd: number;
  totalRevenueAtRiskUsd: number;
  totalRecoverableRevenueUsd: number;
  biggestLeakStepId: string | null;
  steps: Array<{
    id: string;
    name: string;
    visitors: number;
    dropOffCount: number;
    conversionRatePct: number;
    cumulativeRatePct: number;
    downstreamConversionPct: number;
    revenueAtRiskUsd: number;
    monthlyRevenueAtRiskUsd: number;
    recoverableRevenueUsd: number;
    monthlyRecoverableRevenueUsd: number;
    recommendedAction: string | null;
  }>;
  provenance: Provenance;
}

export interface CohortInput {
  cohort: string;
  revenueByPeriodUsd?: number[];
  logosByPeriod?: number[];
}

export interface CohortRetentionTable {
  periods: number;
  cohorts: Array<{
    cohort: string;
    startingRevenueUsd: number;
    startingLogos: number;
    revenueRetentionPct: Array<number | null>;
    logoRetentionPct: Array<number | null>;
  }>;
  avgRevenueRetentionPct: Array<number | null>;
  avgLogoRetentionPct: Array<number | null>;
  provenance: Provenance;
}

export interface SessionOpportunityInput {
  id?: string;
  sessionId?: string;
  path?: string;
  findingKind?: string;
  summary?: string;
  impactedVisitorsPerMonth?: number;
  conversionDropPct?: number;
  avgOrderValueUsd?: number;
  estimatedMonthlyLossUsd?: number;
  severity?: RiskClass;
  recommendedFix?: string;
  suggestedCommand?: Record<string, unknown> | null;
  provenance?: Partial<Provenance>;
}

export interface SessionOpportunity {
  id: string;
  sessionId: string;
  path: string;
  findingKind: string;
  summary: string;
  impactedVisitorsPerMonth: number;
  conversionDropPct: number;
  avgOrderValueUsd: number;
  estimatedMonthlyLossUsd: number;
  estimatedAnnualLossUsd: number;
  severity: RiskClass;
  recommendedFix: string;
  suggestedCommand: Record<string, unknown> | null;
  provenance: Provenance;
}

export interface ExperimentInput {
  id?: string;
  name?: string;
  hypothesis?: string;
  monthlyTraffic?: number;
  control: { visitors: number; conversions: number; revenueUsd: number };
  variant: { visitors: number; conversions: number; revenueUsd: number };
  provenance?: Partial<Provenance>;
}

export interface ExperimentReadout {
  id: string;
  name: string;
  hypothesis: string;
  control: { visitors: number; conversions: number; revenueUsd: number; conversionRatePct: number; rpvUsd: number };
  variant: { visitors: number; conversions: number; revenueUsd: number; conversionRatePct: number; rpvUsd: number };
  conversionLiftPct: number | null;
  rpvDeltaUsd: number;
  rpvLiftPct: number | null;
  estimatedMonthlyImpactUsd: number;
  estimatedAnnualImpactUsd: number;
  zScore: number;
  pValue: number;
  confidencePct: number;
  statisticallySignificant: boolean;
  decision: "ship_variant" | "keep_control" | "keep_running" | "inconclusive";
  provenance: Provenance;
}

export interface BusinessCommandInput {
  id?: string;
  title: string;
  intent?: string;
  target: string;
  action?: string;
  spendLimitUsd?: number;
  riskClass?: RiskClass;
  approvalPolicy?: ApprovalPolicy;
  expectedImpactUsd?: number;
  rollbackPlan?: string;
  evidenceRefs?: string[];
  state?: CommandState;
  createdAt?: string;
  approvedBy?: string | null;
  approvedAt?: string | null;
}

export interface BusinessCommand {
  id: string;
  title: string;
  intent: string;
  target: string;
  action: string;
  spendLimitUsd: number;
  riskClass: RiskClass;
  approvalPolicy: ApprovalPolicy;
  expectedImpactUsd: number;
  expectedRoiMultiple: number | null;
  rollbackPlan: string;
  evidenceRefs: string[];
  state: CommandState;
  createdAt: string;
  approvedBy: string | null;
  approvedAt: string | null;
}

export interface TelemetryEvent {
  sid?: string;
  sessionId?: string;
  type?: string;
  t?: string;
  path?: string;
  rage?: boolean;
  dead?: boolean;
  ms?: number;
  value?: number;
  flag?: string;
  variant?: string;
}

export interface TelemetryOrder {
  sid?: string;
  sessionId?: string;
  amountUsd?: number;
  amountCents?: number;
}

export interface TelemetryRollup {
  telemetrySummary: {
    totalEvents: number;
    uniqueSessions: number;
    pageviews: number;
    clicks: number;
    rageClicks: number;
    deadClicks: number;
    errors: number;
    errorRatePct: number;
    p95LatencyMs: number | null;
    flagExposures: Record<string, number>;
  };
  businessRollup: {
    revenueObservedUsd: number;
    ordersCount: number;
    avgOrderValueUsd: number;
    revenuePerSessionUsd: number;
    funnel: RevenueFunnel;
    frictionHotspots: Array<{
      path: string;
      pageviews: number;
      rageClicks: number;
      deadClicks: number;
      errors: number;
      frictionScore: number;
      estimatedRevenueDragUsd: number;
    }>;
  };
  provenance: Provenance;
}

export interface ToolCaller {
  call<T = unknown>(tool: string, args?: Args): Promise<T>;
}

const PROVENANCE_SET = new Set<ProvenanceStatus>(["observed", "derived", "modeled", "planned"]);
const RISK_SET = new Set<RiskClass>(["low", "medium", "high", "critical"]);
const APPROVAL_SET = new Set<ApprovalPolicy>(["auto_within_limit", "owner_review", "dual_approval", "manual_only"]);
const COMMAND_STATE_SET = new Set<CommandState>([
  "draft",
  "pending_approval",
  "approved",
  "executing",
  "completed",
  "rolled_back",
  "rejected",
]);
const LENS_SET = new Set<DatasetLens>([
  "sensor_tower",
  "consumer_edge",
  "whop",
  "gamalytic",
  "airdna",
  "first_party",
  "macro",
]);

const num = (v: unknown, fallback = 0): number => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
const optNum = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const round = (v: number, places = 2): number => {
  const f = 10 ** places;
  return Math.round(v * f) / f;
};
const roundOpt = (v: number | null, places = 2): number | null => (v === null ? null : round(v, places));

export function createProvenance(input: Partial<Provenance> = {}): Provenance {
  const status = input.status && PROVENANCE_SET.has(input.status) ? input.status : "observed";
  return {
    status,
    source: typeof input.source === "string" && input.source.trim() ? input.source.trim() : "first_party",
    observedAt: typeof input.observedAt === "string" && input.observedAt ? input.observedAt : null,
    confidence: optNum(input.confidence) !== null ? clamp(input.confidence as number, 0, 1) : null,
    notes: typeof input.notes === "string" && input.notes.trim() ? input.notes.trim() : null,
  };
}

export function computeUnitEconomics(input: UnitEconomicsInput = {}): UnitEconomics {
  const currency = typeof input.currency === "string" && input.currency.trim() ? input.currency.trim().toUpperCase() : "USD";
  const mrrUsd = num(input.mrrUsd, 0);
  const arrUsd = optNum(input.arrUsd) ?? mrrUsd * 12;
  const gmvUsd = optNum(input.gmvUsd);
  const revenueUsd = optNum(input.revenueUsd) ?? mrrUsd;
  const cogsUsd = optNum(input.cogsUsd);
  const activeCustomers = optNum(input.activeCustomers);
  const newCustomers = optNum(input.newCustomers);
  const salesMarketingSpendUsd = optNum(input.salesMarketingSpendUsd);
  const monthlyChurnRate = optNum(input.monthlyChurnRate);
  const startingMrrUsd = optNum(input.startingMrrUsd);
  const expansionMrrUsd = num(input.expansionMrrUsd, 0);
  const contractionMrrUsd = num(input.contractionMrrUsd, 0);
  const churnedMrrUsd = num(input.churnedMrrUsd, 0);
  const netBurnUsd = optNum(input.netBurnUsd);
  const netNewArrUsd = optNum(input.netNewArrUsd);

  let grossMarginPct = optNum(input.grossMarginPct);
  if (grossMarginPct === null && revenueUsd > 0 && cogsUsd !== null) {
    grossMarginPct = ((revenueUsd - cogsUsd) / revenueUsd) * 100;
  }

  const takeRatePct = gmvUsd !== null && gmvUsd > 0 ? (revenueUsd / gmvUsd) * 100 : null;
  const arpuUsd =
    optNum(input.avgMonthlyRevenuePerCustomerUsd) ??
    (activeCustomers !== null && activeCustomers > 0 ? mrrUsd / activeCustomers : null);
  const cacUsd =
    salesMarketingSpendUsd !== null && newCustomers !== null && newCustomers > 0
      ? salesMarketingSpendUsd / newCustomers
      : optNum(input.cacUsd);
  const marginFrac = grossMarginPct !== null ? clamp(grossMarginPct / 100, 0, 1) : 1;
  const monthlyGrossProfitPerCustomer = arpuUsd !== null ? arpuUsd * marginFrac : null;

  const ltvUsd =
    optNum(input.ltvUsd) ??
    (monthlyGrossProfitPerCustomer !== null && monthlyChurnRate !== null && monthlyChurnRate > 0
      ? monthlyGrossProfitPerCustomer / monthlyChurnRate
      : null);
  const ltvToCac = ltvUsd !== null && cacUsd !== null && cacUsd > 0 ? ltvUsd / cacUsd : null;
  const paybackMonths =
    cacUsd !== null && monthlyGrossProfitPerCustomer !== null && monthlyGrossProfitPerCustomer > 0
      ? cacUsd / monthlyGrossProfitPerCustomer
      : null;

  const netDollarRetentionPct =
    startingMrrUsd !== null && startingMrrUsd > 0
      ? ((startingMrrUsd + expansionMrrUsd - contractionMrrUsd - churnedMrrUsd) / startingMrrUsd) * 100
      : optNum(input.netDollarRetentionPct);
  const grossDollarRetentionPct =
    startingMrrUsd !== null && startingMrrUsd > 0
      ? ((startingMrrUsd - contractionMrrUsd - churnedMrrUsd) / startingMrrUsd) * 100
      : optNum(input.grossDollarRetentionPct);
  const burnMultiple =
    netBurnUsd !== null && netNewArrUsd !== null && netNewArrUsd > 0 ? netBurnUsd / netNewArrUsd : null;

  const healthFlags: Array<{ code: string; severity: "good" | "warn"; message: string }> = [];
  if (ltvToCac !== null && ltvToCac < 3) {
    healthFlags.push({ code: "low_ltv_cac", severity: "warn", message: `LTV:CAC is ${round(ltvToCac, 2)}x (target >= 3.0x)` });
  }
  if (paybackMonths !== null && paybackMonths > 18) {
    healthFlags.push({ code: "long_payback", severity: "warn", message: `CAC payback is ${round(paybackMonths, 1)} months (target <= 18)` });
  }
  if (netDollarRetentionPct !== null && netDollarRetentionPct < 100) {
    healthFlags.push({ code: "net_contraction", severity: "warn", message: `Net Dollar Retention is ${round(netDollarRetentionPct, 1)}% (< 100%)` });
  }
  if (netDollarRetentionPct !== null && netDollarRetentionPct >= 115) {
    healthFlags.push({ code: "strong_ndr", severity: "good", message: `Net Dollar Retention is ${round(netDollarRetentionPct, 1)}%` });
  }
  if (burnMultiple !== null && burnMultiple > 2) {
    healthFlags.push({ code: "high_burn_multiple", severity: "warn", message: `Burn multiple is ${round(burnMultiple, 2)}x (target <= 2.0x)` });
  }

  return {
    currency,
    mrrUsd: round(mrrUsd, 2),
    arrUsd: round(arrUsd, 2),
    gmvUsd: roundOpt(gmvUsd, 2),
    revenueUsd: round(revenueUsd, 2),
    takeRatePct: roundOpt(takeRatePct, 2),
    grossMarginPct: roundOpt(grossMarginPct, 2),
    arpuUsd: roundOpt(arpuUsd, 2),
    cacUsd: roundOpt(cacUsd, 2),
    ltvUsd: roundOpt(ltvUsd, 2),
    ltvToCac: roundOpt(ltvToCac, 2),
    paybackMonths: roundOpt(paybackMonths, 1),
    monthlyChurnRatePct: monthlyChurnRate !== null ? round(monthlyChurnRate * 100, 2) : null,
    netDollarRetentionPct: roundOpt(netDollarRetentionPct, 2),
    grossDollarRetentionPct: roundOpt(grossDollarRetentionPct, 2),
    burnMultiple: roundOpt(burnMultiple, 2),
    healthFlags,
    provenance: createProvenance(input.provenance ?? { status: "derived", source: "unit_economics_engine" }),
  };
}

export function computeChannelMix(channels: ChannelInput[] = []): ChannelMix {
  const totalSpendUsd = channels.reduce((s, c) => s + num(c.spendUsd, 0), 0);
  const totalRevenueUsd = channels.reduce((s, c) => s + num(c.revenueUsd, 0), 0);
  const totalCustomers = channels.reduce((s, c) => s + num(c.customers, 0), 0);

  const rows = channels
    .map((c) => {
      const spendUsd = num(c.spendUsd, 0);
      const revenueUsd = num(c.revenueUsd, 0);
      const customers = num(c.customers, 0);
      const grossMarginPct = optNum(c.grossMarginPct) ?? 100;
      const contributionUsd = revenueUsd * clamp(grossMarginPct / 100, 0, 1) - spendUsd;
      return {
        id: String(c.id ?? c.name ?? "channel"),
        name: String(c.name ?? c.id ?? "Unnamed channel"),
        kind: String(c.kind ?? "paid"),
        spendUsd: round(spendUsd, 2),
        revenueUsd: round(revenueUsd, 2),
        customers,
        spendSharePct: totalSpendUsd > 0 ? round((spendUsd / totalSpendUsd) * 100, 2) : 0,
        revenueSharePct: totalRevenueUsd > 0 ? round((revenueUsd / totalRevenueUsd) * 100, 2) : 0,
        roas: spendUsd > 0 ? round(revenueUsd / spendUsd, 2) : null,
        cacUsd: customers > 0 ? round(spendUsd / customers, 2) : null,
        contributionUsd: round(contributionUsd, 2),
        provenance: createProvenance(c.provenance ?? { status: "observed", source: "channel_attribution" }),
      };
    })
    .sort((a, b) => b.contributionUsd - a.contributionUsd);

  return {
    totalSpendUsd: round(totalSpendUsd, 2),
    totalRevenueUsd: round(totalRevenueUsd, 2),
    totalCustomers,
    blendedRoas: totalSpendUsd > 0 ? round(totalRevenueUsd / totalSpendUsd, 2) : null,
    blendedCacUsd: totalCustomers > 0 ? round(totalSpendUsd / totalCustomers, 2) : null,
    channels: rows,
  };
}

export function computeMarketShare(
  category: MarketCategory = {},
  competitors: CompetitorSnapshot[] = [],
  own: (CompetitorSnapshot & { mrrUsd?: number }) | null = null,
): MarketShareEstimate {
  const entries = competitors.map((c) => ({
    ...c,
    id: String(c.id ?? c.name ?? "competitor"),
    name: String(c.name ?? c.id ?? "Unknown"),
    isSelf: !!c.isSelf,
    estimatedMonthlyRevenueUsd: num(c.estimatedMonthlyRevenueUsd, 0),
    provenance: createProvenance(c.provenance ?? { status: "modeled", source: category.lens ?? "market_panel" }),
  }));

  if (own && !entries.some((e) => e.isSelf)) {
    entries.push({
      ...own,
      id: String(own.id ?? "self"),
      name: String(own.name ?? "Your Business"),
      isSelf: true,
      estimatedMonthlyRevenueUsd: num(own.estimatedMonthlyRevenueUsd ?? own.mrrUsd, 0),
      provenance: createProvenance(own.provenance ?? { status: "observed", source: "first_party" }),
    });
  }

  const totalMonthlyRevenueUsd =
    optNum(category.totalMonthlyRevenueUsd) ?? entries.reduce((s, e) => s + e.estimatedMonthlyRevenueUsd, 0);

  const ranked = entries
    .sort((a, b) => b.estimatedMonthlyRevenueUsd - a.estimatedMonthlyRevenueUsd)
    .map((e, i) => ({
      ...e,
      rank: i + 1,
      sharePct: totalMonthlyRevenueUsd > 0 ? round((e.estimatedMonthlyRevenueUsd / totalMonthlyRevenueUsd) * 100, 2) : 0,
    }));

  const hhi = round(ranked.reduce((s, e) => s + e.sharePct ** 2, 0), 1);
  const concentration = hhi >= 2500 ? "concentrated" : hhi >= 1500 ? "moderate" : "fragmented";
  const selfRow = ranked.find((r) => r.isSelf) ?? null;

  return {
    category: {
      id: String(category.id ?? "category"),
      name: String(category.name ?? "Market Category"),
      lens: category.lens && LENS_SET.has(category.lens) ? category.lens : "sensor_tower",
      region: String(category.region ?? "GLOBAL"),
      period: category.period ?? null,
    },
    totalMonthlyRevenueUsd: round(totalMonthlyRevenueUsd, 2),
    hhi,
    concentration,
    selfRank: selfRow ? selfRow.rank : null,
    selfSharePct: selfRow ? selfRow.sharePct : null,
    competitors: ranked,
    provenance: createProvenance(category.provenance ?? { status: "derived", source: "market_share_model" }),
  };
}

export function detectTrendSignals(
  seriesList: MetricSeries[] = [],
  opts: { zThreshold?: number; minHistory?: number } = {},
): TrendSignal[] {
  const zThreshold = opts.zThreshold ?? 2.0;
  const minHistory = opts.minHistory ?? 4;
  const signals: TrendSignal[] = [];

  for (const s of seriesList) {
    const pts = (s.points ?? [])
      .filter((p) => typeof p.value === "number" && Number.isFinite(p.value))
      .slice()
      .sort((a, b) => String(a.period).localeCompare(String(b.period)));
    if (pts.length < 2) continue;

    const latest = pts[pts.length - 1]!;
    const prev = pts[pts.length - 2]!;
    const delta = latest.value - prev.value;
    const deltaPct = prev.value !== 0 ? (delta / Math.abs(prev.value)) * 100 : null;

    const deltas: number[] = [];
    for (let i = 1; i < pts.length - 1; i++) deltas.push(pts[i]!.value - pts[i - 1]!.value);
    let zScore: number | null = null;
    if (deltas.length >= minHistory) {
      const mean = deltas.reduce((a, b) => a + b, 0) / deltas.length;
      const sd = Math.sqrt(deltas.reduce((a, b) => a + (b - mean) ** 2, 0) / deltas.length);
      zScore = sd > 0 ? (delta - mean) / sd : null;
    }

    let direction: SignalDirection = "stable";
    if (zScore !== null && Math.abs(zScore) >= zThreshold) direction = "anomaly";
    else if (deltaPct !== null && deltaPct >= 5) direction = "rising";
    else if (deltaPct !== null && deltaPct <= -5) direction = "falling";
    else if (pts.length >= 3) {
      const prevDelta = prev.value - pts[pts.length - 3]!.value;
      if ((prevDelta < 0 && delta > 0) || (prevDelta > 0 && delta < 0)) direction = "inflection";
    }

    signals.push({
      id: `sig:${s.id ?? s.name ?? signals.length + 1}`,
      seriesId: String(s.id ?? s.name ?? "series"),
      name: String(s.name ?? s.id ?? "Metric"),
      category: s.category ?? null,
      unit: s.unit ?? "usd",
      period: latest.period ?? null,
      previousPeriod: prev.period ?? null,
      latestValue: round(latest.value, 4),
      previousValue: round(prev.value, 4),
      delta: round(delta, 4),
      deltaPct: roundOpt(deltaPct, 2),
      zScore: roundOpt(zScore, 2),
      direction,
      provenance: createProvenance(latest.provenance ?? s.provenance ?? { status: "derived", source: "trend_detector" }),
    });
  }
  return signals.sort(
    (a, b) => Math.abs(b.zScore ?? 0) - Math.abs(a.zScore ?? 0) || Math.abs(b.deltaPct ?? 0) - Math.abs(a.deltaPct ?? 0),
  );
}

export function summarizePricingMoves(moves: Array<Partial<PricingMove>> = []) {
  const list: PricingMove[] = moves.map((m) => {
    const oldPriceUsd = optNum(m.oldPriceUsd);
    const newPriceUsd = optNum(m.newPriceUsd);
    const pctChange =
      oldPriceUsd !== null && oldPriceUsd > 0 && newPriceUsd !== null
        ? ((newPriceUsd - oldPriceUsd) / oldPriceUsd) * 100
        : optNum(m.pctChange);
    const kind = m.kind ?? (pctChange !== null ? (pctChange > 0 ? "increase" : pctChange < 0 ? "decrease" : "unchanged") : "repackaging");
    return {
      id: String(m.id ?? `${m.competitor ?? "comp"}-${m.observedAt ?? "move"}`),
      competitor: String(m.competitor ?? "Unknown"),
      plan: String(m.plan ?? "Standard"),
      kind,
      oldPriceUsd: roundOpt(oldPriceUsd, 2),
      newPriceUsd: roundOpt(newPriceUsd, 2),
      pctChange: roundOpt(pctChange, 2),
      observedAt: m.observedAt ?? null,
      notes: m.notes ?? null,
      provenance: createProvenance(m.provenance ?? { status: "observed", source: "pricing_monitor" }),
    };
  });
  const changes = list.map((m) => m.pctChange).filter((x): x is number => x !== null);
  return {
    totalMoves: list.length,
    increases: list.filter((m) => m.kind === "increase").length,
    decreases: list.filter((m) => m.kind === "decrease").length,
    avgPctChange: changes.length ? round(changes.reduce((a, b) => a + b, 0) / changes.length, 2) : null,
    moves: list,
  };
}

export function filterDatasets(datasets: Array<Record<string, unknown>> = [], query: DatasetQuery = {}): DatasetRecord[] {
  const search = typeof query.search === "string" ? query.search.trim().toLowerCase() : "";
  const statusSet = Array.isArray(query.status)
    ? new Set(query.status)
    : typeof query.status === "string"
      ? new Set([query.status])
      : null;

  let out: DatasetRecord[] = datasets.map((d) => ({
    id: String(d.id ?? "dataset"),
    name: String(d.name ?? d.id ?? "Untitled dataset"),
    lens: typeof d.lens === "string" && LENS_SET.has(d.lens as DatasetLens) ? (d.lens as DatasetLens) : "first_party",
    category: String(d.category ?? "general"),
    region: String(d.region ?? "GLOBAL"),
    cadence: String(d.cadence ?? "daily"),
    rowCount: optNum(d.rowCount),
    priceUsdPerMonth: optNum(d.priceUsdPerMonth),
    description: String(d.description ?? ""),
    provenance: createProvenance(
      (d.provenance as Partial<Provenance> | undefined) ?? {
        status: d.status as ProvenanceStatus | undefined,
        source: String(d.source ?? d.lens ?? "dataset_catalog"),
        observedAt: typeof d.updatedAt === "string" ? d.updatedAt : null,
        confidence: optNum(d.confidence),
      },
    ),
  }));

  if (query.lens) out = out.filter((d) => d.lens === query.lens);
  if (query.category) out = out.filter((d) => d.category.toLowerCase() === query.category!.toLowerCase());
  if (query.region) out = out.filter((d) => d.region.toUpperCase() === query.region!.toUpperCase());
  if (statusSet) out = out.filter((d) => statusSet.has(d.provenance.status));
  if (optNum(query.minConfidence) !== null) {
    out = out.filter((d) => (d.provenance.confidence ?? 0) >= query.minConfidence!);
  }
  if (search) {
    out = out.filter((d) => `${d.id} ${d.name} ${d.category} ${d.description} ${d.lens}`.toLowerCase().includes(search));
  }
  if (optNum(query.limit) !== null && query.limit! > 0) out = out.slice(0, Math.floor(query.limit!));
  return out;
}

export function analyzeRevenueFunnel(
  steps: RevenueFunnelStepInput[] = [],
  opts: { avgOrderValueUsd?: number; periodDays?: number; recoverableCaptureRate?: number } = {},
): RevenueFunnel {
  const avgOrderValueUsd = num(opts.avgOrderValueUsd, 100);
  const periodDays = num(opts.periodDays, 30);
  const recoverableCaptureRate = num(opts.recoverableCaptureRate, 0.25);

  const clean = steps.map((s, i) => ({
    id: String(s.id ?? `step-${i + 1}`),
    name: String(s.name ?? `Step ${i + 1}`),
    visitors: Math.max(0, Math.round(num(s.visitors, 0))),
    avgOrderValueUsd: optNum(s.avgOrderValueUsd),
    benchmarkConversionRate: optNum(s.benchmarkConversionRate),
    recommendedAction: typeof s.recommendedAction === "string" ? s.recommendedAction : null,
  }));

  if (!clean.length) {
    return {
      periodDays,
      avgOrderValueUsd: round(avgOrderValueUsd, 2),
      entryVisitors: 0,
      convertedVisitors: 0,
      overallConversionRatePct: 0,
      observedRevenueUsd: 0,
      totalRevenueAtRiskUsd: 0,
      totalRecoverableRevenueUsd: 0,
      biggestLeakStepId: null,
      steps: [],
      provenance: createProvenance({ status: "derived", source: "revenue_funnel_engine" }),
    };
  }

  const firstVisitors = clean[0]!.visitors;
  const finalVisitors = clean[clean.length - 1]!.visitors;
  const scaleToMonth = periodDays > 0 ? 30 / periodDays : 1;

  const evaluated = clean.map((step, i) => {
    const prevVisitors = i === 0 ? step.visitors : clean[i - 1]!.visitors;
    const stepConversionRate = i === 0 ? 1 : prevVisitors > 0 ? clamp(step.visitors / prevVisitors, 0, 1) : 0;
    const cumulativeRate = firstVisitors > 0 ? clamp(step.visitors / firstVisitors, 0, 1) : 0;
    const dropOffCount = i === 0 ? 0 : Math.max(0, prevVisitors - step.visitors);
    const downstreamConversion = step.visitors > 0 ? clamp(finalVisitors / step.visitors, 0, 1) : 0;
    const stepAov = step.avgOrderValueUsd ?? avgOrderValueUsd;
    const revenueAtRiskUsd = i === 0 ? 0 : dropOffCount * downstreamConversion * stepAov;

    let recoverableRevenueUsd = 0;
    if (i > 0 && dropOffCount > 0) {
      if (step.benchmarkConversionRate !== null && step.benchmarkConversionRate > stepConversionRate) {
        const targetVisitors = Math.round(prevVisitors * clamp(step.benchmarkConversionRate, 0, 1));
        recoverableRevenueUsd = Math.max(0, targetVisitors - step.visitors) * downstreamConversion * stepAov;
      } else {
        recoverableRevenueUsd = revenueAtRiskUsd * clamp(recoverableCaptureRate, 0, 1);
      }
    }

    return {
      id: step.id,
      name: step.name,
      visitors: step.visitors,
      dropOffCount,
      conversionRatePct: round(stepConversionRate * 100, 2),
      cumulativeRatePct: round(cumulativeRate * 100, 2),
      downstreamConversionPct: round(downstreamConversion * 100, 2),
      revenueAtRiskUsd: round(revenueAtRiskUsd, 2),
      monthlyRevenueAtRiskUsd: round(revenueAtRiskUsd * scaleToMonth, 2),
      recoverableRevenueUsd: round(recoverableRevenueUsd, 2),
      monthlyRecoverableRevenueUsd: round(recoverableRevenueUsd * scaleToMonth, 2),
      recommendedAction: step.recommendedAction,
    };
  });

  const leaks = evaluated.slice(1).sort((a, b) => b.revenueAtRiskUsd - a.revenueAtRiskUsd);
  return {
    periodDays,
    avgOrderValueUsd: round(avgOrderValueUsd, 2),
    entryVisitors: firstVisitors,
    convertedVisitors: finalVisitors,
    overallConversionRatePct: firstVisitors > 0 ? round((finalVisitors / firstVisitors) * 100, 2) : 0,
    observedRevenueUsd: round(finalVisitors * avgOrderValueUsd, 2),
    totalRevenueAtRiskUsd: round(evaluated.reduce((s, x) => s + x.revenueAtRiskUsd, 0), 2),
    totalRecoverableRevenueUsd: round(evaluated.reduce((s, x) => s + x.recoverableRevenueUsd, 0), 2),
    biggestLeakStepId: leaks[0] && leaks[0].revenueAtRiskUsd > 0 ? leaks[0].id : null,
    steps: evaluated,
    provenance: createProvenance({ status: "derived", source: "revenue_funnel_engine" }),
  };
}

export function buildCohortRetentionTable(cohorts: CohortInput[] = []): CohortRetentionTable {
  const maxPeriods = cohorts.reduce(
    (m, c) => Math.max(m, c.revenueByPeriodUsd?.length ?? 0, c.logosByPeriod?.length ?? 0),
    0,
  );
  const rows = cohorts.map((c) => {
    const rev = (c.revenueByPeriodUsd ?? []).map((v) => num(v, 0));
    const logos = (c.logosByPeriod ?? []).map((v) => num(v, 0));
    const rev0 = rev[0] ?? 0;
    const logo0 = logos[0] ?? 0;
    return {
      cohort: String(c.cohort),
      startingRevenueUsd: round(rev0, 2),
      startingLogos: logo0,
      revenueRetentionPct: rev.map((v) => (rev0 > 0 ? round((v / rev0) * 100, 1) : null)),
      logoRetentionPct: logos.map((v) => (logo0 > 0 ? round((v / logo0) * 100, 1) : null)),
    };
  });

  const avgRevenueRetentionPct: Array<number | null> = [];
  const avgLogoRetentionPct: Array<number | null> = [];
  for (let p = 0; p < maxPeriods; p++) {
    let rN = 0;
    let rD = 0;
    let lN = 0;
    let lD = 0;
    for (const c of cohorts) {
      const rev = c.revenueByPeriodUsd ?? [];
      const logos = c.logosByPeriod ?? [];
      if (p < rev.length && num(rev[0], 0) > 0) {
        rN += num(rev[p], 0);
        rD += num(rev[0], 0);
      }
      if (p < logos.length && num(logos[0], 0) > 0) {
        lN += num(logos[p], 0);
        lD += num(logos[0], 0);
      }
    }
    avgRevenueRetentionPct.push(rD > 0 ? round((rN / rD) * 100, 1) : null);
    avgLogoRetentionPct.push(lD > 0 ? round((lN / lD) * 100, 1) : null);
  }

  return {
    periods: maxPeriods,
    cohorts: rows,
    avgRevenueRetentionPct,
    avgLogoRetentionPct,
    provenance: createProvenance({ status: "derived", source: "cohort_retention_engine" }),
  };
}

export function scoreSessionOpportunities(opportunities: SessionOpportunityInput[] = []) {
  const list: SessionOpportunity[] = opportunities
    .map((o, i) => {
      const impacted = Math.max(0, num(o.impactedVisitorsPerMonth, 0));
      const dropFrac = clamp(num(o.conversionDropPct, 0) / 100, 0, 1);
      const aov = Math.max(0, num(o.avgOrderValueUsd, 0));
      const monthly = optNum(o.estimatedMonthlyLossUsd) ?? impacted * dropFrac * aov;
      const severity: RiskClass =
        o.severity ?? (monthly >= 5000 ? "critical" : monthly >= 1500 ? "high" : monthly >= 300 ? "medium" : "low");
      return {
        id: String(o.id ?? `opp-${i + 1}`),
        sessionId: String(o.sessionId ?? ""),
        path: String(o.path ?? "/"),
        findingKind: String(o.findingKind ?? "confused"),
        summary: String(o.summary ?? ""),
        impactedVisitorsPerMonth: impacted,
        conversionDropPct: round(dropFrac * 100, 2),
        avgOrderValueUsd: round(aov, 2),
        estimatedMonthlyLossUsd: round(monthly, 2),
        estimatedAnnualLossUsd: round(monthly * 12, 2),
        severity,
        recommendedFix: String(o.recommendedFix ?? ""),
        suggestedCommand: o.suggestedCommand ?? null,
        provenance: createProvenance(o.provenance ?? { status: "derived", source: "ai_session_reading" }),
      };
    })
    .sort((a, b) => b.estimatedMonthlyLossUsd - a.estimatedMonthlyLossUsd);

  return {
    count: list.length,
    totalMonthlyLossUsd: round(list.reduce((s, o) => s + o.estimatedMonthlyLossUsd, 0), 2),
    totalAnnualLossUsd: round(list.reduce((s, o) => s + o.estimatedAnnualLossUsd, 0), 2),
    opportunities: list,
  };
}

function twoTailedPValue(z: number): number {
  const absZ = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * absZ);
  const poly =
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  return clamp(poly * Math.exp(-absZ * absZ), 0, 1);
}

export function evaluateExperiment(exp: ExperimentInput): ExperimentReadout {
  const nC = Math.max(0, Math.round(num(exp.control.visitors, 0)));
  const nV = Math.max(0, Math.round(num(exp.variant.visitors, 0)));
  const convC = Math.max(0, Math.round(num(exp.control.conversions, 0)));
  const convV = Math.max(0, Math.round(num(exp.variant.conversions, 0)));
  const revC = num(exp.control.revenueUsd, 0);
  const revV = num(exp.variant.revenueUsd, 0);
  const monthlyTraffic = num(exp.monthlyTraffic, nC + nV);

  const rateC = nC > 0 ? convC / nC : 0;
  const rateV = nV > 0 ? convV / nV : 0;
  const conversionLiftPct = rateC > 0 ? ((rateV - rateC) / rateC) * 100 : null;

  const rpvC = nC > 0 ? revC / nC : 0;
  const rpvV = nV > 0 ? revV / nV : 0;
  const rpvDeltaUsd = rpvV - rpvC;
  const rpvLiftPct = rpvC > 0 ? (rpvDeltaUsd / rpvC) * 100 : null;

  const estimatedMonthlyImpactUsd = rpvDeltaUsd * monthlyTraffic;
  const pooled = nC + nV > 0 ? (convC + convV) / (nC + nV) : 0;
  const se =
    nC > 0 && nV > 0 && pooled > 0 && pooled < 1 ? Math.sqrt(pooled * (1 - pooled) * (1 / nC + 1 / nV)) : 0;
  const zScore = se > 0 ? (rateV - rateC) / se : 0;
  const pValue = se > 0 ? twoTailedPValue(zScore) : 1;
  const statisticallySignificant = pValue < 0.05 && nC >= 30 && nV >= 30;

  let decision: ExperimentReadout["decision"] = "keep_running";
  if (statisticallySignificant && rpvDeltaUsd > 0) decision = "ship_variant";
  else if (statisticallySignificant && rpvDeltaUsd < 0) decision = "keep_control";
  else if (nC >= 500 && nV >= 500 && !statisticallySignificant) decision = "inconclusive";

  return {
    id: String(exp.id ?? "exp-1"),
    name: String(exp.name ?? "Untitled Experiment"),
    hypothesis: String(exp.hypothesis ?? ""),
    control: {
      visitors: nC,
      conversions: convC,
      revenueUsd: round(revC, 2),
      conversionRatePct: round(rateC * 100, 2),
      rpvUsd: round(rpvC, 4),
    },
    variant: {
      visitors: nV,
      conversions: convV,
      revenueUsd: round(revV, 2),
      conversionRatePct: round(rateV * 100, 2),
      rpvUsd: round(rpvV, 4),
    },
    conversionLiftPct: roundOpt(conversionLiftPct, 2),
    rpvDeltaUsd: round(rpvDeltaUsd, 4),
    rpvLiftPct: roundOpt(rpvLiftPct, 2),
    estimatedMonthlyImpactUsd: round(estimatedMonthlyImpactUsd, 2),
    estimatedAnnualImpactUsd: round(estimatedMonthlyImpactUsd * 12, 2),
    zScore: round(zScore, 3),
    pValue: round(pValue, 4),
    confidencePct: round((1 - pValue) * 100, 2),
    statisticallySignificant,
    decision,
    provenance: createProvenance(exp.provenance ?? { status: "observed", source: "experiment_engine" }),
  };
}

export function validateBusinessCommand(cmd: Partial<BusinessCommand>): string[] {
  const problems: string[] = [];
  if (!cmd.title?.trim()) problems.push("command requires a non-empty title");
  if (!cmd.target?.trim()) problems.push("command requires a target");
  if (!cmd.riskClass || !RISK_SET.has(cmd.riskClass)) problems.push("riskClass must be low, medium, high, or critical");
  if (!cmd.approvalPolicy || !APPROVAL_SET.has(cmd.approvalPolicy)) problems.push("invalid approvalPolicy");
  if (!cmd.state || !COMMAND_STATE_SET.has(cmd.state)) problems.push("invalid command state");
  if (typeof cmd.spendLimitUsd !== "number" || !Number.isFinite(cmd.spendLimitUsd) || cmd.spendLimitUsd < 0) {
    problems.push("spendLimitUsd must be a non-negative finite number");
  }
  if ((cmd.riskClass === "high" || cmd.riskClass === "critical") && cmd.approvalPolicy === "auto_within_limit") {
    problems.push("high or critical risk commands cannot use auto_within_limit approvalPolicy");
  }
  if (cmd.riskClass !== "low" && !cmd.rollbackPlan?.trim()) {
    problems.push("medium, high, and critical commands require an explicit rollbackPlan");
  }
  return problems;
}

export function createBusinessCommand(input: BusinessCommandInput): BusinessCommand {
  const riskClass: RiskClass = input.riskClass && RISK_SET.has(input.riskClass) ? input.riskClass : "medium";
  const approvalPolicy: ApprovalPolicy =
    input.approvalPolicy && APPROVAL_SET.has(input.approvalPolicy) ? input.approvalPolicy : "owner_review";
  const spendLimitUsd = Math.max(0, num(input.spendLimitUsd, 0));
  const expectedImpactUsd = num(input.expectedImpactUsd, 0);

  const cmd: BusinessCommand = {
    id: String(input.id ?? `cmd-${Date.now().toString(36)}`),
    title: String(input.title ?? "").trim(),
    intent: String(input.intent ?? input.title ?? "").trim(),
    target: String(input.target ?? "").trim(),
    action: String(input.action ?? "propose_change").trim(),
    spendLimitUsd: round(spendLimitUsd, 2),
    riskClass,
    approvalPolicy,
    expectedImpactUsd: round(expectedImpactUsd, 2),
    expectedRoiMultiple: spendLimitUsd > 0 ? round(expectedImpactUsd / spendLimitUsd, 2) : null,
    rollbackPlan: String(input.rollbackPlan ?? "").trim(),
    evidenceRefs: Array.isArray(input.evidenceRefs) ? input.evidenceRefs.map(String) : [],
    state: input.state && COMMAND_STATE_SET.has(input.state) ? input.state : "pending_approval",
    createdAt: input.createdAt ?? new Date().toISOString(),
    approvedBy: input.approvedBy ?? null,
    approvedAt: input.approvedAt ?? null,
  };
  const problems = validateBusinessCommand(cmd);
  if (problems.length) throw new Error(`invalid business command: ${problems.join("; ")}`);
  return cmd;
}

export function commandFromSessionOpportunity(
  opportunity: Partial<SessionOpportunity>,
  overrides: Partial<BusinessCommandInput> = {},
): BusinessCommand {
  const monthly = num(opportunity.estimatedMonthlyLossUsd, 0);
  return createBusinessCommand({
    id: overrides.id ?? `cmd-fix-${String(opportunity.id ?? "session").replace(/[^a-z0-9_-]+/gi, "-")}`,
    title:
      overrides.title ??
      `Fix ${opportunity.path || "page"}: ${opportunity.recommendedFix || opportunity.summary || "conversion leak"}`,
    intent:
      overrides.intent ??
      `Recover ~$${round(monthly, 0)}/mo lost at ${opportunity.path || "/"} (${opportunity.findingKind || "ux_friction"})`,
    target: overrides.target ?? `site:${opportunity.path || "/"}`,
    action: overrides.action ?? "ux_fix_pr_and_experiment",
    spendLimitUsd: overrides.spendLimitUsd ?? 0,
    riskClass: overrides.riskClass ?? (monthly >= 5000 ? "high" : "medium"),
    approvalPolicy: overrides.approvalPolicy ?? "owner_review",
    expectedImpactUsd: overrides.expectedImpactUsd ?? monthly,
    rollbackPlan:
      overrides.rollbackPlan ??
      `Revert commit or disable feature flag for ${opportunity.path || "/"} if conversion drops > 5% over 24h`,
    evidenceRefs: overrides.evidenceRefs ?? (opportunity.sessionId ? [`session:${opportunity.sessionId}`] : []),
    state: overrides.state ?? "pending_approval",
    createdAt: overrides.createdAt,
  });
}

export function rollupTelemetryToBusiness(
  events: TelemetryEvent[] = [],
  orders: TelemetryOrder[] = [],
  sessions: Array<{ sid?: string; id?: string }> = [],
  opts: { defaultAvgOrderValueUsd?: number; periodDays?: number } = {},
): TelemetryRollup {
  const sessionIds = new Set<string>();
  for (const s of sessions) {
    const id = s.sid ?? s.id;
    if (id) sessionIds.add(id);
  }
  const latencies: number[] = [];
  const pathHotspots = new Map<string, { path: string; pageviews: number; rageClicks: number; deadClicks: number; errors: number }>();
  const flagExposures = new Map<string, number>();

  let pageviews = 0;
  let clicks = 0;
  let rageClicks = 0;
  let deadClicks = 0;
  let errors = 0;
  const stages = {
    landing: new Set<string>(),
    product: new Set<string>(),
    checkout: new Set<string>(),
    purchase: new Set<string>(),
  };

  const touch = (p: string) => {
    let row = pathHotspots.get(p);
    if (!row) {
      row = { path: p, pageviews: 0, rageClicks: 0, deadClicks: 0, errors: 0 };
      pathHotspots.set(p, row);
    }
    return row;
  };

  for (const e of events) {
    const sid = e.sessionId ?? e.sid ?? null;
    if (sid) sessionIds.add(sid);
    const type = String(e.type ?? e.t ?? "").toLowerCase();
    const p = e.path ?? "/";
    const row = touch(p);

    if (type === "pageview" || type === "view") {
      pageviews += 1;
      row.pageviews += 1;
      if (sid) {
        stages.landing.add(sid);
        if (/product|pricing|shop|item|plan/i.test(p)) stages.product.add(sid);
        if (/checkout|cart|pay|billing/i.test(p)) stages.checkout.add(sid);
      }
    } else if (type === "click") {
      clicks += 1;
      if (e.rage) { rageClicks += 1; row.rageClicks += 1; }
      if (e.dead) { deadClicks += 1; row.deadClicks += 1; }
    } else if (type === "rage_click") {
      clicks += 1; rageClicks += 1; row.rageClicks += 1;
    } else if (type === "dead_click") {
      clicks += 1; deadClicks += 1; row.deadClicks += 1;
    } else if (type === "error") {
      errors += 1; row.errors += 1;
    } else if (type === "web_vital" || type === "latency") {
      const ms = optNum(e.ms ?? e.value);
      if (ms !== null && ms >= 0) latencies.push(ms);
    } else if (type === "flag_exposure") {
      const key = `${e.flag ?? "unknown"}:${e.variant ?? "default"}`;
      flagExposures.set(key, (flagExposures.get(key) ?? 0) + 1);
    } else if (type === "checkout_start" && sid) {
      stages.landing.add(sid); stages.product.add(sid); stages.checkout.add(sid);
    } else if (type === "purchase" && sid) {
      stages.landing.add(sid); stages.product.add(sid); stages.checkout.add(sid); stages.purchase.add(sid);
    }
  }

  let revenueObservedUsd = 0;
  for (const o of orders) {
    revenueObservedUsd += num(o.amountUsd ?? (optNum(o.amountCents) !== null ? (o.amountCents as number) / 100 : 0), 0);
    const sid = o.sessionId ?? o.sid ?? null;
    if (sid) {
      sessionIds.add(sid);
      stages.landing.add(sid); stages.product.add(sid); stages.checkout.add(sid); stages.purchase.add(sid);
    }
  }

  const ordersCount = orders.length || stages.purchase.size;
  const avgOrderValueUsd = ordersCount > 0 ? revenueObservedUsd / ordersCount : num(opts.defaultAvgOrderValueUsd, 100);
  latencies.sort((a, b) => a - b);
  const p95LatencyMs = latencies.length ? latencies[Math.min(latencies.length - 1, Math.floor(latencies.length * 0.95))]! : null;
  const uniqueSessions = sessionIds.size;

  const funnel = analyzeRevenueFunnel(
    [
      { id: "landing", name: "Site Visitors", visitors: Math.max(stages.landing.size, uniqueSessions) },
      { id: "product", name: "Product / Pricing Viewed", visitors: stages.product.size, recommendedAction: "Clarify value proposition above the fold" },
      { id: "checkout", name: "Checkout Started", visitors: stages.checkout.size, recommendedAction: "Remove checkout CTA friction" },
      { id: "purchase", name: "Completed Purchase", visitors: Math.max(stages.purchase.size, orders.length), recommendedAction: "Fix payment errors and surface trust signals" },
    ],
    { avgOrderValueUsd, periodDays: opts.periodDays ?? 30 },
  );

  const frictionHotspots = [...pathHotspots.values()]
    .map((r) => {
      const frictionScore = r.rageClicks * 3 + r.deadClicks * 2 + r.errors * 5;
      return { ...r, frictionScore, estimatedRevenueDragUsd: round(frictionScore * avgOrderValueUsd * 0.05, 2) };
    })
    .filter((r) => r.frictionScore > 0)
    .sort((a, b) => b.frictionScore - a.frictionScore);

  return {
    telemetrySummary: {
      totalEvents: events.length,
      uniqueSessions,
      pageviews,
      clicks,
      rageClicks,
      deadClicks,
      errors,
      errorRatePct: pageviews > 0 ? round((errors / pageviews) * 100, 2) : 0,
      p95LatencyMs: roundOpt(p95LatencyMs, 1),
      flagExposures: Object.fromEntries(flagExposures),
    },
    businessRollup: {
      revenueObservedUsd: round(revenueObservedUsd, 2),
      ordersCount,
      avgOrderValueUsd: round(avgOrderValueUsd, 2),
      revenuePerSessionUsd: uniqueSessions > 0 ? round(revenueObservedUsd / uniqueSessions, 2) : 0,
      funnel,
      frictionHotspots,
    },
    provenance: createProvenance({ status: "observed", source: "telemetry_rollup" }),
  };
}

// ── ERGONOMIC BUSINESS-FIRST CLIENT NAMESPACES ──────────────────────────────────────────────────

export class BusinessNamespace {
  constructor(private readonly client: ToolCaller) {}

  /** Fetch live executive business overview from the platform. */
  overview<T = unknown>(opts: Args = {}): Promise<T> {
    return this.client.call<T>("business_overview", opts);
  }

  /** Compute a local executive scorecard combining unit economics, market share, and revenue funnel. */
  scorecard(input: {
    profile: BusinessProfile;
    unitEconomics: UnitEconomicsInput;
    channels?: ChannelInput[];
    market?: { category?: MarketCategory; competitors?: CompetitorSnapshot[] };
    funnel?: { steps: RevenueFunnelStepInput[]; avgOrderValueUsd?: number; periodDays?: number };
  }) {
    const economics = computeUnitEconomics(input.unitEconomics);
    const channelMix = computeChannelMix(input.channels ?? []);
    const market = computeMarketShare(
      input.market?.category ?? { name: input.profile.category },
      input.market?.competitors ?? [],
      { id: input.profile.id, name: input.profile.name, mrrUsd: economics.mrrUsd },
    );
    const funnel = analyzeRevenueFunnel(input.funnel?.steps ?? [], {
      avgOrderValueUsd: input.funnel?.avgOrderValueUsd ?? economics.arpuUsd ?? 100,
      periodDays: input.funnel?.periodDays ?? 30,
    });
    return { profile: input.profile, economics, channelMix, market, funnel };
  }
}

export class IntelligenceNamespace {
  constructor(private readonly client: ToolCaller) {}

  marketShare = computeMarketShare;
  signals = detectTrendSignals;
  pricingMoves = summarizePricingMoves;
  funnel = analyzeRevenueFunnel;
  cohorts = buildCohortRetentionTable;
  scoreSessions = scoreSessionOpportunities;

  /** Fetch recorded site sessions over `/mcp` (`site_sessions`) for revenue-linked UX reading. */
  sessions<T = unknown>(site: string, opts: Args = {}): Promise<T> {
    return this.client.call<T>("site_sessions", { site, ...opts });
  }

  /** Search competitive intelligence & market context via platform web/research tools. */
  competitors<T = unknown>(query: string, opts: Args = {}): Promise<T> {
    return this.client.call<T>("web_search", { query, ...opts });
  }
}

export class DatasetsNamespace {
  constructor(private readonly client: ToolCaller) {}

  /** Filter a local provenance-tagged dataset catalog, or query the platform when no local catalog is passed. */
  query(query: DatasetQuery, catalog?: Array<Record<string, unknown>>): DatasetRecord[] | Promise<unknown> {
    if (catalog) return filterDatasets(catalog, query);
    return this.client.call("market_list", query as Args);
  }

  list<T = unknown>(opts: Args = {}): Promise<T> {
    return this.client.call<T>("market_list", opts);
  }
}

export class EconomicsNamespace {
  constructor(private readonly client: ToolCaller) {}

  unitEconomics = computeUnitEconomics;
  channelMix = computeChannelMix;

  revenueSeries<T = unknown>(opts: Args = {}): Promise<T> {
    return this.client.call<T>("billing_charges", opts);
  }
}

export class ExperimentsNamespace {
  constructor(private readonly client: ToolCaller) {}

  evaluate = evaluateExperiment;

  /** Propose a revenue-tracked business experiment as a tracked platform thread. */
  propose<T = unknown>(spec: { name: string; hypothesis: string; target: string; spendLimitUsd?: number }): Promise<T> {
    return this.client.call<T>("create_thread", {
      title: `Experiment: ${spec.name}`,
      intent: `${spec.hypothesis} (target: ${spec.target}, spendLimitUsd: ${spec.spendLimitUsd ?? 0})`,
    });
  }
}

export class CommandsNamespace {
  constructor(private readonly client: ToolCaller) {}

  draft = createBusinessCommand;
  validate = validateBusinessCommand;
  fromSessionOpportunity = commandFromSessionOpportunity;

  /** Validate guardrails locally, then submit a bounded BusinessCommand to the platform as an auditable thread. */
  submit<T = unknown>(input: BusinessCommandInput | BusinessCommand): Promise<T> {
    const cmd = createBusinessCommand(input);
    return this.client.call<T>("create_thread", {
      title: cmd.title,
      intent: `[${cmd.riskClass.toUpperCase()} | ${cmd.approvalPolicy} | limit=$${cmd.spendLimitUsd} | expectedImpact=$${cmd.expectedImpactUsd}] ${cmd.intent}\nTarget: ${cmd.target}\nAction: ${cmd.action}\nRollback: ${cmd.rollbackPlan}`,
      metadata: { businessCommand: cmd },
    });
  }
}

export class TelemetryNamespace {
  constructor(private readonly client: ToolCaller) {}

  /** Subordinated developer layer: roll raw events, orders, and sessions up into business revenue & funnel metrics. */
  rollup = rollupTelemetryToBusiness;

  capture<T = unknown>(event: TelemetryEvent & { site?: string }): Promise<T> {
    return this.client.call<T>("site_event_capture", event as Args);
  }
}
