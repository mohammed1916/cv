// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template self-joins the element table: every metal pairs with every nonmetal whose electron count completes eight.

const SIMILAR = [
  { number: 1378, title: 'Replace Employee ID With The Unique Identifier', relation: 'similar_to', pattern: 'join a table to itself or to a lookup' },
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'filter a join with a condition' },
];

const CODE = `SELECT m.symbol AS metal, n.symbol AS nonmetal
FROM Elements m
JOIN Elements n
  ON m.type = 'Metal'
 AND n.type = 'Nonmetal'
 AND m.electrons + n.electrons = 8
ORDER BY metal, nonmetal`;

export const template = {
  category: 'Database',
  pattern: 'Self join with a sum condition',
  templateName: 'sql-self-join-sum',
  title: 'Form a chemical bond',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target total', text: 'Change the number 8 in the sum to test a different bonding rule.' },
    { name: 'Type filter', text: 'Each side is filtered by its own type in the join condition.' },
    { name: 'No pair', text: 'If no metal and nonmetal sum to the target, the result is empty.' },
  ],
  patterns: [
    { name: 'Two roles of one table', text: 'The same table is read twice, once as the metal and once as the nonmetal.' },
    { name: 'Condition in the join', text: 'The type and sum tests sit in the ON clause, which keeps the join explicit.' },
    { name: 'Ordered output', text: 'ORDER BY gives a stable list of pairs.' },
  ],
};
