type Play = {
  name: string;
  type: string;
};

type Performance = {
  playID: string;
  audience: number;
};

type PerformanceSummary = {
  customer: string;
  performances: Performance[];
};

type Statement = {
  readonly customer: string;
  readonly performances: PerformanceRow[];
  readonly totalAmountInUSD: string;
  readonly totalCredits: number;
};

type PerformanceRow = {
  readonly playName: string;
  readonly audience: number;
  readonly amountInUSD: string;
};

export function statement(summary: PerformanceSummary, plays: Record<string, Play>) {
  const statement = createStatement(summary, plays);
  return renderStatementAsPlainText(statement);
}

function createStatement(summary: PerformanceSummary, plays: Record<string, Play>): Statement {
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

function renderStatementAsPlainText(statement: Statement) {
  let result = `Statement for ${statement.customer}\n`;

  for (let perf of statement.performances) {
    result += ` ${perf.playName}: ${perf.amountInUSD} (${perf.audience} seats)\n`;
  }

  result += `Amount owed is ${statement.totalAmountInUSD}\n`;
  result += `You earned ${statement.totalCredits} credits\n`;
  return result;
}

function calculateTotalCredits(summary: PerformanceSummary, plays: Record<string, Play>) {
  return summary.performances.reduce((accumulatedCredits: number, performance: Performance) => {
    const play = plays[performance.playID];
    return accumulatedCredits + calculateCreditsFor(play, performance);
  }, 0);
}

function formatAsUSD(thisAmount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(thisAmount / 100);
}

function calculateCreditsFor(play: Play, perf: Performance,) {
  const baseCredits = Math.max(perf.audience - 30, 0);
  const extraCreditsForComedy = Math.floor(perf.audience / 5);
  return ("comedy" === play.type)
    ? baseCredits + extraCreditsForComedy
    : baseCredits;
}

function calculateTotalAmount(summary: PerformanceSummary, plays: Record<string, Play>) {
  return summary.performances.reduce((accumulatedAmount: number, performance: Performance) => {
    const play = plays[performance.playID];
    return accumulatedAmount + calculateAmount(play, performance);
  }, 0);
}

function calculateAmount(play: Play, performace: Performance) {
  let totalAmount = 0;
  switch (play.type) {
    case "tragedy":
      totalAmount = 40000;
      if (performace.audience > 30) {
        totalAmount += 1000 * (performace.audience - 30);
      }
      break;
    case "comedy":
      totalAmount = 30000;
      if (performace.audience > 20) {
        totalAmount += 10000 + 500 * (performace.audience - 20);
      }
      totalAmount += 300 * performace.audience;
      break;
    default:
      throw new Error(`unknown type: ${play.type}`);
  }
  return totalAmount;
}

