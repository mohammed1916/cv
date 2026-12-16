// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the nonzero terms, writes each as a signed piece, and joins them in descending power order.

const SIMILAR = [
  { number: 1667, title: 'Fix Names in a Table', relation: 'similar_to', pattern: 'build one formatted string per row from parts' },
  { number: 1873, title: 'Calculate Special Bonus', relation: 'similar_to', pattern: 'CASE branches decide each piece of the output' },
];

const CODE = `WITH Shown AS (
  SELECT power, factor FROM Terms WHERE factor <> 0
)
SELECT CONCAT(
         COALESCE(GROUP_CONCAT(
           CONCAT(
             CASE WHEN factor < 0 THEN '-'
                  WHEN power < (SELECT MAX(power) FROM Shown) THEN '+'
                  ELSE '' END,
             CASE WHEN ABS(factor) = 1 AND power > 0 THEN '' ELSE ABS(factor) END,
             CASE WHEN power = 0 THEN ''
                  WHEN power = 1 THEN 'X'
                  ELSE CONCAT('X^', power) END
           )
           ORDER BY power DESC SEPARATOR ''), '0'),
         '=0') AS equation
FROM Shown`;

export const template = {
  category: 'Database',
  pattern: 'Ordered string assembly',
  templateName: 'sql-ordered-string',
  title: 'Build the equation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sign rule', text: 'A negative factor prints a minus; a positive term after the first prints a plus.' },
    { name: 'Unit coefficient', text: 'A factor of 1 or -1 drops the digit, except for the constant term.' },
    { name: 'Empty input', text: 'With no nonzero terms, COALESCE prints 0 before the =0 suffix.' },
  ],
  patterns: [
    { name: 'Filter first', text: 'Zero-factor terms are removed before the string is built.' },
    { name: 'Order inside the aggregate', text: 'ORDER BY inside GROUP_CONCAT fixes the highest power first.' },
    { name: 'Piece by piece', text: 'Each term becomes sign, coefficient and variable parts, then the pieces are concatenated.' },
  ],
};
