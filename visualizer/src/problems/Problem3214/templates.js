// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 197, title: "Rising Temperature", relation: "similar_to", pattern: "compare a row with the one before it" },
  { number: 1321, title: "Restaurant Growth", relation: "similar_to", pattern: "windows over ordered rows" },
];

const CODE = `def growth_rates(rows):
    # rows: (product_id, year, spend)
    total = {}
    for product, year, spend in rows:
        total[(product, year)] = total.get((product, year), 0) + spend
    out = []
    for (product, year), spend in sorted(total.items()):
        before = total.get((product, year - 1))
        if before:
            rate = round((spend - before) * 100 / before, 2)
            out.append((product, year, spend, before, rate))
    return out
`;

export const template = {
  category: 'SQL',
  pattern: 'Compare each row with the previous one',
  templateName: 'previous-row-growth',
  title: 'Year on year growth rate',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Month growth", text: "Group by month instead of year to get monthly growth." },
    { name: "Zero previous", text: "Skip or null the rate when the earlier value is zero." },
    { name: "Rounding", text: "Round the rate to the number of places in the statement." },
  ],
  patterns: [
    { name: "Yearly totals", text: "Sum the spend per product and year before comparing." },
    { name: "Join to previous year", text: "Pair each year with the same product in the year before." },
  ],
};
