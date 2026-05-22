import { PerformanceSummary, Play } from "./performanceCalculator";
import { createStatement, Statement } from "./statement";

export function statementPrinter(summary: PerformanceSummary, plays: Record<string, Play>) {
  const statement = createStatement(summary, plays);
  return printStatementAsPlainText(statement);
}

function printStatementAsPlainText(statement: Statement) {
  let result = `Statement for ${statement.customer}\n`;

  for (let perf of statement.performances) {
    result += ` ${perf.playName}: ${perf.amountInUSD} (${perf.audience} seats)\n`;
  }

  result += `Amount owed is ${statement.totalAmountInUSD}\n`;
  result += `You earned ${statement.totalCredits} credits\n`;
  return result;
}


