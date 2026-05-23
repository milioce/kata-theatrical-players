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

export function printStatementAsHtml(statement: Statement) {
  let result = `<h1>Statement for ${statement.customer}</h1>\n`;

  result += `<ul>\n`;
  for (let perf of statement.performances) {
    result += ` <li>${perf.playName}: ${perf.amountInUSD} (${perf.audience} seats)</li>\n`;
  }
  result += `</ul>\n`;

  result += `<p>Amount owed is ${statement.totalAmountInUSD}</p>\n`;
  result += `<p>You earned ${statement.totalCredits} credits</p>\n`;
  return result;
}
