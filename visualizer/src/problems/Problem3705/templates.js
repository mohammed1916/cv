// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template filters orders by time window, counts them per customer, and keeps customers at or above the threshold.

const SIMILAR = [
  { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'group orders by customer and count' },
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'filter by one condition, then group' },
];

const CODE = `from collections import Counter

def golden_hour_customers(orders, start="18:00", end="20:00", minimum=3):
    per_customer = Counter(
        o["customer_id"] for o in orders if start <= o["placed_at"] <= end
    )
    return sorted(c for c, n in per_customer.items() if n >= minimum)
`;

export const template = {
  category: 'Database',
  pattern: 'Filter by time, group, then threshold',
  templateName: 'time-filter-group-count',
  title: 'Find golden hour customers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Time window', text: 'Change the bounds when the window is inclusive or exclusive at the end.' },
    { name: 'Threshold', text: 'Change the minimum count to match the rule.' },
  ],
  patterns: [
    { name: 'Filter first', text: 'Only orders in the window are counted, so the filter runs before the group.' },
    { name: 'Group then test', text: 'Each customer is judged on a count, not on a single row.' },
  ],
};
