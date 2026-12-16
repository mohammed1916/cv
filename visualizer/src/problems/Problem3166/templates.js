// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Per car, total the fees and parking minutes, derive an average hourly rate, and name the cars in order.

const SIMILAR = [
  { number: 1158, title: 'Market Analysis I', relation: 'similar_to', pattern: 'totals per user with a rule' },
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'group by with a date filter' },
  { number: 1251, title: 'Average Selling Price', relation: 'similar_to', pattern: 'weighted average per group' },
];

const CODE = `WITH stays AS (
  SELECT car_id, SUM(TIMESTAMPDIFF(MINUTE, entry_time, exit_time)) AS minutes,
         SUM(fee) AS total_fee
  FROM Parking GROUP BY car_id)
SELECT car_id, total_fee, minutes,
  ROUND(total_fee * 60.0 / minutes, 2) AS hourly_rate
FROM stays ORDER BY car_id
`;

export const template = {
  category: 'Database',
  pattern: 'Totals per car with a rate',
  templateName: 'parking-totals-rate',
  title: 'Calculate Parking Fees and Duration',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Time unit', text: 'Change the minute difference for another unit.' },
    { name: 'Zero minutes', text: 'Guard against division by zero.' },
    { name: 'Rounding', text: 'Round to the places the rule asks for.' },
  ],
  patterns: [
    { name: 'Per-car totals', text: 'Group by the car before dividing.' },
    { name: 'Derived rate', text: 'The hourly rate divides fee by hours.' },
    { name: 'Stable order', text: 'Sort by the car id.' },
  ],
};
