// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def orders_per_interval(rows):
    totals = {}
    for minute, order_count in rows:
        interval = (minute + 5) // 6      # minutes 1 to 6 go to interval 1, and so on
        totals[interval] = totals.get(interval, 0) + order_count
    return totals
`;

export const template = {
  category: 'Data Frames',
  pattern: 'Bucket by integer division',
  templateName: 'bucket-sum-by-interval',
  title: 'Orders counted within each six-minute interval',
  similarProblems: [
    { number: 1193, title: "Monthly Transactions I", relation: "similar_to", pattern: "group rows by a derived period and total each group" },
    { number: 1321, title: "Restaurant Growth", relation: "similar_to", pattern: "aggregate over time with window logic" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Interval width", text: "Change the six in the bucket formula for another width." },
    { name: "Boundaries", text: "Shift the offset if the intervals start at a different minute." },
    { name: "Output", text: "Return the bucket list in order, filling buckets with no rows as zero." },
  ],
  patterns: [
    { name: "Bucket formula", text: "Integer division turns each minute into its interval number." },
    { name: "Sum per bucket", text: "Each bucket keeps one running total." },
    { name: "One pass", text: "Every row is read once." },
  ],
};
