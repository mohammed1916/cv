// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `-- fill each empty drink with the last non-empty drink above it, by id
SELECT id,
       LAST_VALUE(drink IGNORE NULLS) OVER (ORDER BY id
         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS drink
FROM coffee_shop
ORDER BY id;
`;

export const template = {
  category: 'Database',
  pattern: "Forward fill with a running value",
  templateName: 'forward-fill-by-order',
  title: 'Replace empty drinks with the last drink above',
  similarProblems: [
    { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "compare a row with the row before it" },
    { number: 626, title: "Exchange Seats", relation: "similar_to", pattern: "use neighbouring rows by id" },
  ],
  code: CODE,
  commonChanges: [
    { name: "First row null", text: "A null at the top has nothing to fill from and stays null." },
    { name: "Using window functions", text: "Use the last non-null value over the ordered rows." },
  ],
  patterns: [
    { name: "Order by id", text: "Rows must be processed in id order." },
    { name: "Carry last value", text: "Keep the latest non-null value and fill nulls with it." },
  ],
};
