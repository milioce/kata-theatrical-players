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

export function statement(summary: PerformanceSummary, plays: Record<string, Play>) {
  let totalAmount = 0;
  let result = `Statement for ${summary.customer}\n`;

  for (let perf of summary.performances) {
    const play = plays[perf.playID];
    let thisAmount = calculateAmount(play, perf);
    result += ` ${play.name}: ${formatAsUSD(thisAmount)} (${perf.audience} seats)\n`;
    totalAmount += thisAmount;
  }

  let volumeCredits = calculateTotalCredits(summary, plays);

  result += `Amount owed is ${formatAsUSD(totalAmount)}\n`;
  result += `You earned ${volumeCredits} credits\n`;
  return result;
}

function calculateTotalCredits(summary: PerformanceSummary, plays: Record<string, Play>) {
  let volumeCredits = 0;
  for (let perf of summary.performances) {
    const play = plays[perf.playID];
    volumeCredits += calculateCreditsFor(play, perf);
  }
  return volumeCredits;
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

