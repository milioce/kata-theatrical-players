
export enum PlayType {
  TRAGEDY = "tragedy",
  COMEDY = "comedy"
}

export type Play = {
  name: string;
  type: PlayType;
};

export type Performance = {
  playID: string;
  audience: number;
};

export type PerformanceSummary = {
  customer: string;
  performances: Performance[];
};

export function calculateTotalCredits(summary: PerformanceSummary, plays: Record<string, Play>) {
  return summary.performances.reduce((accumulatedCredits: number, performance: Performance) => {
    const play = plays[performance.playID];
    return accumulatedCredits + calculateCreditsFor(play, performance);
  }, 0);
}

function calculateCreditsFor(play: Play, perf: Performance) {
  const baseCredits = Math.max(perf.audience - 30, 0);
  const extraCreditsForComedy = Math.floor(perf.audience / 5);
  return (PlayType.COMEDY === play.type)
    ? baseCredits + extraCreditsForComedy
    : baseCredits;
}

export function calculateTotalAmount(summary: PerformanceSummary, plays: Record<string, Play>) {
  return summary.performances.reduce((accumulatedAmount: number, performance: Performance) => {
    const play = plays[performance.playID];
    return accumulatedAmount + calculateAmount(play, performance);
  }, 0);
}


export function calculateAmount(play: Play, performace: Performance) {
  const isUnknowPlayType = !Object.values(PlayType).includes(play.type);
  if (isUnknowPlayType) {
    throw new Error(`unknown type: ${play.type}`);
  }

  let totalAmount = 0;
  switch (play.type) {
    case PlayType.TRAGEDY:
      totalAmount = 40000;
      if (performace.audience > 30) {
        totalAmount += 1000 * (performace.audience - 30);
      }
      break;
    case PlayType.COMEDY:
      totalAmount = 30000;
      if (performace.audience > 20) {
        totalAmount += 10000 + 500 * (performace.audience - 20);
      }
      totalAmount += 300 * performace.audience;
      break;
  }

  return totalAmount;
}

