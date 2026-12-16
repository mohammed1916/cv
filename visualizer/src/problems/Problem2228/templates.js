// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pair each purchase with the user’s other purchases and keep users with a pair inside the window.

const SIMILAR = [
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'join and filter rows' },
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group by and HAVING' },
  { number: 1341, title: 'Movie Rating', relation: 'similar_to', pattern: 'filter by a date window' },
];

const CODE = `SELECT DISTINCT p1.user_id
FROM Purchases p1
JOIN Purchases p2
  ON p1.user_id = p2.user_id AND p1.purchase_id <> p2.purchase_id
 AND ABS(DATEDIFF(p1.purchase_date, p2.purchase_date)) <= 7
ORDER BY p1.user_id
`;

export const template = {
  category: 'Database',
  pattern: 'Self join with a date window',
  templateName: 'self-join-date-window',
  title: 'Users With Two Purchases Within Seven Days',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change the day count in the ABS test.' },
    { name: 'Same date', text: 'Two purchases on one day still count when the rule allows it.' },
    { name: 'Duplicates', text: 'DISTINCT keeps each user once.' },
  ],
  patterns: [
    { name: 'Self join', text: 'A table paired with itself finds two rows of one user.' },
    { name: 'Distinct ids', text: 'The id test stops a row from pairing with itself.' },
    { name: 'Absolute gap', text: 'ABS makes the window symmetric.' },
  ],
};
