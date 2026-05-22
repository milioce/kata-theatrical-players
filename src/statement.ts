import { PerformanceSummary, Play, calculateTotalAmount, calculateTotalCredits, Performance, calculateAmount } from "./performanceCalculator";

export type Statement = {
  readonly customer: string;
  readonly performances: PerformanceRow[];
  readonly totalAmountInUSD: string;
  readonly totalCredits: number;
};

export type PerformanceRow = {
  readonly playName: string;
  readonly audience: number;
  readonly amountInUSD: string;
};

export function createStatement(summary: PerformanceSummary, plays: Record<string, Play>): Statement {
  const statementData: Statement = {
    customer: summary.customer,
    performances: summary.performances.map(performance => createPerformanceRow(plays, performance)),
    totalAmountInUSD: formatAsUSD(calculateTotalAmount(summary, plays)),
    totalCredits: calculateTotalCredits(summary, plays),
  };
  return statementData;
}
function createPerformanceRow(plays: Record<string, Play>, performance: Performance): PerformanceRow {
  const play = plays[performance.playID];
  const amount = calculateAmount(play, performance);

  return {
    playName: play.name,
    audience: performance.audience,
    amountInUSD: formatAsUSD(amount),
  };
}

function formatAsUSD(thisAmount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(thisAmount / 100);
}

