export type AmortizationMode = 'shorten_term' | 'lower_payment';

export interface LumpSumEntry {
  id: string;
  month: number;
  amount: number;
}

export interface SimulationInput {
  principal: number;
  remainingMonths: number;
  annualRatePct: number;
  earlyPayoffFeePct: number;
  monthlyExtraPayment: number;
  lumpSums: LumpSumEntry[];
  mode: AmortizationMode;
  alternativeReturnPct: number;
  currency: string;
  notes: string;
}

export interface MonthlyRow {
  month: number;
  openingBalance: number;
  regularPayment: number;
  scheduledPrincipal: number;
  interest: number;
  extraPrincipal: number;
  fee: number;
  totalOutflow: number;
  closingBalance: number;
  cumulativeInterest: number;
}

export interface YearlyRow {
  year: number;
  monthsActive: number;
  openingBalance: number;
  scheduledPrincipal: number;
  extraPrincipal: number;
  fees: number;
  interest: number;
  closingBalance: number;
  cumulativeInterest: number;
  cumulativeInterestSavedVsBase: number;
}

export interface ScenarioResult {
  strategy: 'base' | AmortizationMode;
  initialMonthlyPayment: number;
  recalculatedMonthlyPayment: number;
  endingMonthlyPayment: number;
  monthsToPayoff: number;
  monthsSaved: number;
  totalInterest: number;
  totalFees: number;
  totalExtraPrincipal: number;
  totalPaid: number;
  grossInterestSaved: number;
  netInterestSaved: number;
  monthlyRows: MonthlyRow[];
  yearlyRows: YearlyRow[];
}

export interface InvestComparisonResult {
  alternativeReturnPct: number;
  totalExtraCashAllocated: number;
  investFinalBalance: number;
  investNetEarnings: number;
  amortizeSidePortfolio: number;
  netWealthDeltaShorterTerm: number;
  netWealthDeltaLowerPayment: number;
  activeNetWealthDelta: number;
  activeInterestSavedNet: number;
  favoredPath: 'amortize' | 'invest' | 'neutral';
}

export interface ChartYearPoint {
  year: number;
  baseBalance: number;
  lowerPaymentBalance: number;
  shorterTermBalance: number;
  baseCumulativeInterest: number;
  lowerPaymentCumulativeInterest: number;
  shorterTermCumulativeInterest: number;
}

export interface SimulationOutput {
  input: SimulationInput;
  base: ScenarioResult;
  lowerPayment: ScenarioResult;
  shorterTerm: ScenarioResult;
  investComparison: InvestComparisonResult;
  chartPoints: ChartYearPoint[];
}

export interface PresetConfig {
  id: string;
  input: Omit<SimulationInput, 'currency' | 'notes'>;
}

export const DEFAULT_INPUT: SimulationInput = {
  principal: 180000,
  remainingMonths: 300,
  annualRatePct: 3.1,
  earlyPayoffFeePct: 0,
  monthlyExtraPayment: 150,
  lumpSums: [{ id: 'ls-1', month: 1, amount: 10000 }],
  mode: 'shorten_term',
  alternativeReturnPct: 4.5,
  currency: 'EUR',
  notes: '',
};

export const PRESET_CONFIGS: readonly PresetConfig[] = [
  {
    id: 'mortgage_180k',
    input: {
      principal: 180000,
      remainingMonths: 300,
      annualRatePct: 3.1,
      earlyPayoffFeePct: 0,
      monthlyExtraPayment: 150,
      lumpSums: [{ id: 'ls-1', month: 1, amount: 10000 }],
      mode: 'shorten_term',
      alternativeReturnPct: 4.5,
    },
  },
  {
    id: 'loan_45k',
    input: {
      principal: 45000,
      remainingMonths: 84,
      annualRatePct: 6.4,
      earlyPayoffFeePct: 0.5,
      monthlyExtraPayment: 0,
      lumpSums: [{ id: 'ls-1', month: 1, amount: 8000 }],
      mode: 'lower_payment',
      alternativeReturnPct: 4.0,
    },
  },
  {
    id: 'amortize_vs_5pct',
    input: {
      principal: 220000,
      remainingMonths: 240,
      annualRatePct: 3.8,
      earlyPayoffFeePct: 0,
      monthlyExtraPayment: 250,
      lumpSums: [{ id: 'ls-1', month: 12, amount: 15000 }],
      mode: 'shorten_term',
      alternativeReturnPct: 5.0,
    },
  },
  {
    id: 'early_boost_300',
    input: {
      principal: 140000,
      remainingMonths: 240,
      annualRatePct: 4.2,
      earlyPayoffFeePct: 0,
      monthlyExtraPayment: 300,
      lumpSums: [],
      mode: 'shorten_term',
      alternativeReturnPct: 3.5,
    },
  },
];

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function sanitizeInput(raw: Partial<SimulationInput>): SimulationInput {
  const principal = clampNumber(Number(raw.principal ?? DEFAULT_INPUT.principal), 100, 100_000_000);
  const remainingMonths = Math.round(
    clampNumber(Number(raw.remainingMonths ?? DEFAULT_INPUT.remainingMonths), 1, 600),
  );
  const annualRatePct = clampNumber(Number(raw.annualRatePct ?? DEFAULT_INPUT.annualRatePct), 0, 50);
  const earlyPayoffFeePct = clampNumber(
    Number(raw.earlyPayoffFeePct ?? DEFAULT_INPUT.earlyPayoffFeePct),
    0,
    10,
  );
  const monthlyExtraPayment = clampNumber(
    Number(raw.monthlyExtraPayment ?? DEFAULT_INPUT.monthlyExtraPayment),
    0,
    10_000_000,
  );
  const alternativeReturnPct = clampNumber(
    Number(raw.alternativeReturnPct ?? DEFAULT_INPUT.alternativeReturnPct),
    0,
    50,
  );
  const mode: AmortizationMode =
    raw.mode === 'lower_payment' ? 'lower_payment' : 'shorten_term';

  const validCurrencies = new Set(['EUR', 'USD', 'GBP', 'CHF', 'MXN', 'BRL', 'JPY', 'INR', 'SAR']);
  const currency = typeof raw.currency === 'string' && validCurrencies.has(raw.currency)
    ? raw.currency
    : 'EUR';

  const rawLumps = Array.isArray(raw.lumpSums) ? raw.lumpSums : DEFAULT_INPUT.lumpSums;
  const lumpSums: LumpSumEntry[] = rawLumps
    .slice(0, 24)
    .map((item, idx) => ({
      id: typeof item?.id === 'string' && item.id.trim() ? item.id.slice(0, 24) : `ls-${idx + 1}`,
      month: Math.round(clampNumber(Number(item?.month ?? 1), 1, remainingMonths)),
      amount: clampNumber(Number(item?.amount ?? 0), 0, 100_000_000),
    }));

  const notes = typeof raw.notes === 'string' ? raw.notes.slice(0, 1000) : '';

  return {
    principal,
    remainingMonths,
    annualRatePct,
    earlyPayoffFeePct,
    monthlyExtraPayment,
    lumpSums,
    mode,
    alternativeReturnPct,
    currency,
    notes,
  };
}

export function calculateMonthlyPayment(
  principal: number,
  monthlyRate: number,
  months: number,
): number {
  if (principal <= 0 || months <= 0) return 0;
  if (monthlyRate <= 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

function runSingleScenario(
  input: SimulationInput,
  strategy: 'base' | AmortizationMode,
): Omit<ScenarioResult, 'monthsSaved' | 'grossInterestSaved' | 'netInterestSaved' | 'yearlyRows'> & {
  rawYearlyInterestByYear: Map<number, number>;
} {
  const { principal, remainingMonths, annualRatePct, earlyPayoffFeePct, monthlyExtraPayment, lumpSums } =
    input;
  const monthlyRate = annualRatePct / 100 / 12;
  const feeRate = earlyPayoffFeePct / 100;
  const initialMonthlyPayment = calculateMonthlyPayment(principal, monthlyRate, remainingMonths);

  const lumpMap = new Map<number, number>();
  if (strategy !== 'base') {
    for (const entry of lumpSums) {
      if (entry.amount > 0 && entry.month >= 1 && entry.month <= remainingMonths) {
        lumpMap.set(entry.month, (lumpMap.get(entry.month) ?? 0) + entry.amount);
      }
    }
  }

  let balance = principal;
  let currentPayment = initialMonthlyPayment;
  let recalculatedMonthlyPayment = initialMonthlyPayment;
  let hasRecordedRecalc = false;
  let endingMonthlyPayment = initialMonthlyPayment;

  let totalInterest = 0;
  let totalFees = 0;
  let totalExtraPrincipal = 0;
  let totalPaid = 0;

  const monthlyRows: MonthlyRow[] = [];
  const rawYearlyInterestByYear = new Map<number, number>();

  for (let m = 1; m <= remainingMonths; m++) {
    if (balance <= 0.005) break;

    const openingBalance = balance;
    const interest = openingBalance * monthlyRate;
    const scheduledPrincipal = Math.min(openingBalance, Math.max(0, currentPayment - interest));
    const regularPayment = interest + scheduledPrincipal;
    const afterScheduled = Math.max(0, openingBalance - scheduledPrincipal);

    const requestedExtra =
      strategy === 'base' ? 0 : Math.max(0, monthlyExtraPayment + (lumpMap.get(m) ?? 0));
    const extraPrincipal = Math.min(afterScheduled, requestedExtra);
    const fee = extraPrincipal * feeRate;
    let closingBalance = Math.max(0, afterScheduled - extraPrincipal);
    if (closingBalance < 0.005) closingBalance = 0;

    totalInterest += interest;
    totalFees += fee;
    totalExtraPrincipal += extraPrincipal;
    const totalOutflow = regularPayment + extraPrincipal + fee;
    totalPaid += totalOutflow;

    if (closingBalance > 0) {
      endingMonthlyPayment = currentPayment;
    } else if (monthlyRows.length === 0) {
      endingMonthlyPayment = regularPayment;
    }

    monthlyRows.push({
      month: m,
      openingBalance,
      regularPayment,
      scheduledPrincipal,
      interest,
      extraPrincipal,
      fee,
      totalOutflow,
      closingBalance,
      cumulativeInterest: totalInterest,
    });

    const yearIndex = Math.ceil(m / 12);
    rawYearlyInterestByYear.set(yearIndex, totalInterest);

    if (
      strategy === 'lower_payment' &&
      extraPrincipal > 0 &&
      closingBalance > 0 &&
      remainingMonths - m > 0
    ) {
      const nextPayment = calculateMonthlyPayment(closingBalance, monthlyRate, remainingMonths - m);
      if (!hasRecordedRecalc) {
        recalculatedMonthlyPayment = nextPayment;
        hasRecordedRecalc = true;
      }
      currentPayment = nextPayment;
    }

    balance = closingBalance;
  }

  if (strategy === 'lower_payment' && !hasRecordedRecalc) {
    recalculatedMonthlyPayment = initialMonthlyPayment;
  }

  return {
    strategy,
    initialMonthlyPayment,
    recalculatedMonthlyPayment,
    endingMonthlyPayment,
    monthsToPayoff: monthlyRows.length,
    totalInterest,
    totalFees,
    totalExtraPrincipal,
    totalPaid,
    monthlyRows,
    rawYearlyInterestByYear,
  };
}

function buildYearlyRows(
  monthlyRows: MonthlyRow[],
  baseMonthlyRows: MonthlyRow[],
  totalYearsInBase: number,
  finalCumulativeInterest: number,
): YearlyRow[] {
  const baseCumByYear = new Map<number, number>();
  for (const row of baseMonthlyRows) {
    const y = Math.ceil(row.month / 12);
    baseCumByYear.set(y, row.cumulativeInterest);
  }
  const baseFinalInterest =
    baseMonthlyRows.length > 0 ? baseMonthlyRows[baseMonthlyRows.length - 1].cumulativeInterest : 0;

  const grouped = new Map<number, MonthlyRow[]>();
  for (const row of monthlyRows) {
    const y = Math.ceil(row.month / 12);
    const list = grouped.get(y);
    if (list) list.push(row);
    else grouped.set(y, [row]);
  }

  const rows: YearlyRow[] = [];
  for (let y = 1; y <= totalYearsInBase; y++) {
    const chunk = grouped.get(y);
    const baseCum = baseCumByYear.get(y) ?? baseFinalInterest;
    if (!chunk || chunk.length === 0) {
      // Loan already paid off in an earlier year; omit empty trailing rows in schedule?
      // Wait: keeping only active years in schedule table is cleaner, while chart spans full base years.
      continue;
    }
    let scheduledPrincipal = 0;
    let extraPrincipal = 0;
    let fees = 0;
    let interest = 0;
    for (const r of chunk) {
      scheduledPrincipal += r.scheduledPrincipal;
      extraPrincipal += r.extraPrincipal;
      fees += r.fee;
      interest += r.interest;
    }
    const last = chunk[chunk.length - 1];
    rows.push({
      year: y,
      monthsActive: chunk.length,
      openingBalance: chunk[0].openingBalance,
      scheduledPrincipal,
      extraPrincipal,
      fees,
      interest,
      closingBalance: last.closingBalance,
      cumulativeInterest: last.cumulativeInterest,
      cumulativeInterestSavedVsBase: Math.max(0, baseCum - last.cumulativeInterest),
    });
  }

  // Ensure last row reflects exact final savings if needed
  if (rows.length > 0 && monthlyRows.length < baseMonthlyRows.length) {
    const lastRow = rows[rows.length - 1];
    lastRow.cumulativeInterestSavedVsBase = Math.max(
      0,
      (baseCumByYear.get(lastRow.year) ?? baseFinalInterest) - finalCumulativeInterest,
    );
  }

  return rows;
}

function computeInvestComparison(
  input: SimulationInput,
  base: ScenarioResult,
  lowerPayment: ScenarioResult,
  shorterTerm: ScenarioResult,
): InvestComparisonResult {
  const { remainingMonths, monthlyExtraPayment, lumpSums, earlyPayoffFeePct, alternativeReturnPct, mode } =
    input;
  const invMonthlyRate = Math.pow(1 + Math.max(0, alternativeReturnPct) / 100, 1 / 12) - 1;
  const feeRate = earlyPayoffFeePct / 100;

  const lumpMap = new Map<number, number>();
  for (const entry of lumpSums) {
    if (entry.amount > 0 && entry.month >= 1 && entry.month <= remainingMonths) {
      lumpMap.set(entry.month, (lumpMap.get(entry.month) ?? 0) + entry.amount);
    }
  }

  let investPortfolioBalance = 0;
  let totalExtraCashAllocated = 0;
  let amortizeSideShorter = 0;
  let amortizeSideLower = 0;

  for (let m = 1; m <= remainingMonths; m++) {
    const baseOutflow = base.monthlyRows[m - 1]?.totalOutflow ?? 0;
    const requestedExtra = Math.max(0, monthlyExtraPayment + (lumpMap.get(m) ?? 0));
    const requestedExtraWithFee = requestedExtra * (1 + feeRate);
    const monthlyBudget = baseOutflow + requestedExtraWithFee;

    // Path B: Keep base loan, invest the extra cash budget every month
    totalExtraCashAllocated += requestedExtraWithFee;
    investPortfolioBalance =
      investPortfolioBalance * (1 + invMonthlyRate) + requestedExtraWithFee;

    // Path A1: Shorter term (freed cash after payoff or unspent extra is invested)
    const shorterOutflow = shorterTerm.monthlyRows[m - 1]?.totalOutflow ?? 0;
    const shorterSurplus = Math.max(0, monthlyBudget - shorterOutflow);
    amortizeSideShorter = amortizeSideShorter * (1 + invMonthlyRate) + shorterSurplus;

    // Path A2: Lower payment (freed monthly reduction + any unspent cash is invested)
    const lowerOutflow = lowerPayment.monthlyRows[m - 1]?.totalOutflow ?? 0;
    const lowerSurplus = Math.max(0, monthlyBudget - lowerOutflow);
    amortizeSideLower = amortizeSideLower * (1 + invMonthlyRate) + lowerSurplus;
  }

  const investNetEarnings = Math.max(0, investPortfolioBalance - totalExtraCashAllocated);
  const netWealthDeltaShorterTerm = amortizeSideShorter - investPortfolioBalance;
  const netWealthDeltaLowerPayment = amortizeSideLower - investPortfolioBalance;

  const activeNetWealthDelta =
    mode === 'lower_payment' ? netWealthDeltaLowerPayment : netWealthDeltaShorterTerm;
  const activeInterestSavedNet =
    mode === 'lower_payment' ? lowerPayment.netInterestSaved : shorterTerm.netInterestSaved;
  const activeSidePortfolio =
    mode === 'lower_payment' ? amortizeSideLower : amortizeSideShorter;

  let favoredPath: 'amortize' | 'invest' | 'neutral' = 'neutral';
  if (Math.abs(activeNetWealthDelta) >= 1) {
    favoredPath = activeNetWealthDelta > 0 ? 'amortize' : 'invest';
  }

  return {
    alternativeReturnPct,
    totalExtraCashAllocated,
    investFinalBalance: investPortfolioBalance,
    investNetEarnings,
    amortizeSidePortfolio: activeSidePortfolio,
    netWealthDeltaShorterTerm,
    netWealthDeltaLowerPayment,
    activeNetWealthDelta,
    activeInterestSavedNet,
    favoredPath,
  };
}

export function simulateAmortization(rawInput: Partial<SimulationInput>): SimulationOutput {
  const input = sanitizeInput(rawInput);
  const totalYears = Math.max(1, Math.ceil(input.remainingMonths / 12));

  const rawBase = runSingleScenario(input, 'base');
  const rawLower = runSingleScenario(input, 'lower_payment');
  const rawShorter = runSingleScenario(input, 'shorten_term');

  const finalize = (raw: ReturnType<typeof runSingleScenario>): ScenarioResult => {
    const grossInterestSaved = Math.max(0, rawBase.totalInterest - raw.totalInterest);
    const netInterestSaved = grossInterestSaved - raw.totalFees;
    const monthsSaved = Math.max(0, rawBase.monthsToPayoff - raw.monthsToPayoff);
    const yearlyRows = buildYearlyRows(
      raw.monthlyRows,
      rawBase.monthlyRows,
      totalYears,
      raw.totalInterest,
    );
    return {
      strategy: raw.strategy,
      initialMonthlyPayment: raw.initialMonthlyPayment,
      recalculatedMonthlyPayment: raw.recalculatedMonthlyPayment,
      endingMonthlyPayment: raw.endingMonthlyPayment,
      monthsToPayoff: raw.monthsToPayoff,
      monthsSaved,
      totalInterest: raw.totalInterest,
      totalFees: raw.totalFees,
      totalExtraPrincipal: raw.totalExtraPrincipal,
      totalPaid: raw.totalPaid,
      grossInterestSaved,
      netInterestSaved,
      monthlyRows: raw.monthlyRows,
      yearlyRows,
    };
  };

  const base = finalize(rawBase);
  const lowerPayment = finalize(rawLower);
  const shorterTerm = finalize(rawShorter);
  const investComparison = computeInvestComparison(input, base, lowerPayment, shorterTerm);

  const getYearEndValues = (scenario: ScenarioResult, year: number) => {
    const match = scenario.yearlyRows.find((r) => r.year === year);
    if (match) {
      return {
        balance: match.closingBalance,
        cumInterest: match.cumulativeInterest,
      };
    }
    const last = scenario.yearlyRows[scenario.yearlyRows.length - 1];
    return {
      balance: 0,
      cumInterest: last ? last.cumulativeInterest : 0,
    };
  };

  const chartPoints: ChartYearPoint[] = [
    {
      year: 0,
      baseBalance: input.principal,
      lowerPaymentBalance: input.principal,
      shorterTermBalance: input.principal,
      baseCumulativeInterest: 0,
      lowerPaymentCumulativeInterest: 0,
      shorterTermCumulativeInterest: 0,
    },
  ];

  for (let y = 1; y <= totalYears; y++) {
    const b = getYearEndValues(base, y);
    const l = getYearEndValues(lowerPayment, y);
    const s = getYearEndValues(shorterTerm, y);
    chartPoints.push({
      year: y,
      baseBalance: b.balance,
      lowerPaymentBalance: l.balance,
      shorterTermBalance: s.balance,
      baseCumulativeInterest: b.cumInterest,
      lowerPaymentCumulativeInterest: l.cumInterest,
      shorterTermCumulativeInterest: s.cumInterest,
    });
  }

  return {
    input,
    base,
    lowerPayment,
    shorterTerm,
    investComparison,
    chartPoints,
  };
}

// Base64URL encoding for #a= shareable URL hash
export function encodeShareState(input: SimulationInput): string {
  const compact = {
    p: input.principal,
    m: input.remainingMonths,
    r: input.annualRatePct,
    f: input.earlyPayoffFeePct,
    e: input.monthlyExtraPayment,
    l: input.lumpSums.map((ls) => [ls.month, ls.amount]),
    d: input.mode === 'lower_payment' ? 'lp' : 'st',
    i: input.alternativeReturnPct,
    c: input.currency,
    n: input.notes ? input.notes.slice(0, 240) : '',
  };
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let idx = 0; idx < bytes.length; idx++) {
    binary += String.fromCharCode(bytes[idx]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeShareState(hash: string): Partial<SimulationInput> | null {
  try {
    const match = hash.match(/#a=([A-Za-z0-9\-_]+)/);
    if (!match) return null;
    let b64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4 !== 0) b64 += '=';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;

    const rawLumps = Array.isArray(parsed.l)
      ? parsed.l
          .filter((pair): pair is [number, number] => Array.isArray(pair) && pair.length >= 2)
          .map((pair, idx) => ({
            id: `ls-${idx + 1}`,
            month: Number(pair[0]),
            amount: Number(pair[1]),
          }))
      : [];

    return sanitizeInput({
      principal: Number(parsed.p),
      remainingMonths: Number(parsed.m),
      annualRatePct: Number(parsed.r),
      earlyPayoffFeePct: Number(parsed.f),
      monthlyExtraPayment: Number(parsed.e),
      lumpSums: rawLumps,
      mode: parsed.d === 'lp' ? 'lower_payment' : 'shorten_term',
      alternativeReturnPct: Number(parsed.i),
      currency: typeof parsed.c === 'string' ? parsed.c : 'EUR',
      notes: typeof parsed.n === 'string' ? parsed.n : '',
    });
  } catch {
    return null;
  }
}

export function buildCsvReport(
  output: SimulationOutput,
  scheduleMode: 'base' | AmortizationMode,
  headers: {
    summaryTitle: string;
    metric: string;
    baseLabel: string;
    lowerLabel: string;
    shorterLabel: string;
    initialPayment: string;
    recalcPayment: string;
    durationMonths: string;
    totalInterest: string;
    fees: string;
    netInterestSaved: string;
    year: string;
    openingBalance: string;
    scheduledPrincipal: string;
    extraPrepayment: string;
    interest: string;
    closingBalance: string;
    cumulativeSaved: string;
  },
): string {
  const { base, lowerPayment, shorterTerm } = output;
  const targetScenario =
    scheduleMode === 'base' ? base : scheduleMode === 'lower_payment' ? lowerPayment : shorterTerm;

  const fmt = (n: number) => n.toFixed(2);
  const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;

  const lines: string[] = [];
  lines.push(esc(headers.summaryTitle));
  lines.push(
    [headers.metric, headers.baseLabel, headers.lowerLabel, headers.shorterLabel].map(esc).join(','),
  );
  lines.push(
    [
      headers.initialPayment,
      fmt(base.initialMonthlyPayment),
      fmt(lowerPayment.initialMonthlyPayment),
      fmt(shorterTerm.initialMonthlyPayment),
    ]
      .map(esc)
      .join(','),
  );
  lines.push(
    [
      headers.recalcPayment,
      fmt(base.endingMonthlyPayment),
      fmt(lowerPayment.recalculatedMonthlyPayment),
      fmt(shorterTerm.endingMonthlyPayment),
    ]
      .map(esc)
      .join(','),
  );
  lines.push(
    [
      headers.durationMonths,
      String(base.monthsToPayoff),
      String(lowerPayment.monthsToPayoff),
      String(shorterTerm.monthsToPayoff),
    ]
      .map(esc)
      .join(','),
  );
  lines.push(
    [
      headers.totalInterest,
      fmt(base.totalInterest),
      fmt(lowerPayment.totalInterest),
      fmt(shorterTerm.totalInterest),
    ]
      .map(esc)
      .join(','),
  );
  lines.push(
    [
      headers.fees,
      fmt(base.totalFees),
      fmt(lowerPayment.totalFees),
      fmt(shorterTerm.totalFees),
    ]
      .map(esc)
      .join(','),
  );
  lines.push(
    [
      headers.netInterestSaved,
      fmt(0),
      fmt(lowerPayment.netInterestSaved),
      fmt(shorterTerm.netInterestSaved),
    ]
      .map(esc)
      .join(','),
  );

  lines.push('');
  lines.push(
    [
      headers.year,
      headers.openingBalance,
      headers.scheduledPrincipal,
      headers.extraPrepayment,
      headers.fees,
      headers.interest,
      headers.closingBalance,
      headers.cumulativeSaved,
    ]
      .map(esc)
      .join(','),
  );

  for (const row of targetScenario.yearlyRows) {
    lines.push(
      [
        String(row.year),
        fmt(row.openingBalance),
        fmt(row.scheduledPrincipal),
        fmt(row.extraPrincipal),
        fmt(row.fees),
        fmt(row.interest),
        fmt(row.closingBalance),
        fmt(row.cumulativeInterestSavedVsBase),
      ].join(','),
    );
  }

  return '\uFEFF' + lines.join('\r\n');
}
