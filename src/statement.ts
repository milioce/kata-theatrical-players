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
  let volumeCredits = 0;
  let result = `Statement for ${summary.customer}\n`;
  const format = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format;

  for (let perf of summary.performances) {
    const play = plays[perf.playID];
    let thisAmount = calculateAmount(play, perf);
    // add volume credits
    volumeCredits += calculateCreditsFor(perf, play);
    // print line for this order
    result += ` ${play.name}: ${format(thisAmount / 100)} (${perf.audience
      } seats)\n`;
    totalAmount += thisAmount;
  }
  result += `Amount owed is ${format(totalAmount / 100)}\n`;
  result += `You earned ${volumeCredits} credits\n`;
  return result;
}

function calculateCreditsFor(perf: Performance, play: Play) {
  let credits = 0;
  const baseCredits = Math.max(perf.audience - 30, 0);
  credits += baseCredits;
  const extraCreditsForComedy = Math.floor(perf.audience / 5);
  if ("comedy" === play.type)
    credits += extraCreditsForComedy;
  return credits;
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

