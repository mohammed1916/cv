// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Signed running sum.
const CODE = `-- running balance per account, in day order
SELECT account_id, day,
       SUM(CASE WHEN type = 'Deposit' THEN amount ELSE -amount END)
         OVER (PARTITION BY account_id ORDER BY day
               ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS balance
FROM transactions
ORDER BY account_id, day;
`;

export const template = {
  category: 'Database',
  pattern: 'Signed running sum',
  templateName: 'signed-running-balance',
  title: 'Balance after each transaction per account',
  similarProblems: [
    { number: 1204, title: 'Last Person to Fit in the Bus', relation: 'similar_to', pattern: 'running total ordered by a key' },
    { number: 1308, title: 'Running Total for Different Genders', relation: 'similar_to', pattern: 'running sum per group' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Sign rule', text: 'Change which types add and which subtract; the rest of the query stays the same.' },
    { name: 'Window frame', text: 'Use a bounded frame if the balance is wanted over a fixed recent window.' },
    { name: 'Output', text: 'Show only the last balance per account by picking the final row of each partition.' },
  ],
  patterns: [
    { name: 'Order before summing', text: 'A running balance is only correct when rows are in time order.' },
    { name: 'Partition by account', text: 'Each account gets its own running total.' },
    { name: 'Sign once', text: 'Turning each type into a sign first keeps the sum a single expression.' },
  ],
};
