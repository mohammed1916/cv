// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def max_spending(values):
    prices = sorted(price for row in values for price in row)   # cheapest first
    total = 0
    for day, price in enumerate(prices, start=1):
        total += price * day                                    # later days multiply more
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted values times position',
  templateName: 'sorted-times-position',
  title: 'Maximum spending when the later day multiplies the price',
  similarProblems: [
    { number: 23, title: "Merge k Sorted Lists", relation: "similar_to", pattern: "repeatedly take the smallest head of several sorted lists" },
    { number: 378, title: "Kth Smallest Element in a Sorted Matrix", relation: "similar_to", pattern: "merge sorted rows by smallest value" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Direction", text: "Sort descending if the multiplier should shrink over time." },
    { name: "Multiplier", text: "Change the day factor to any increasing weight." },
    { name: "Row limits", text: "Respect the order within each row by taking the next item in that row first." },
  ],
  patterns: [
    { name: "Pair big with big", text: "The largest weight goes to the largest value." },
    { name: "One global sort", text: "Merging then sorting once is simpler than selecting per row." },
    { name: "Weight is the position", text: "The day number is the weight in the sum." },
  ],
};
