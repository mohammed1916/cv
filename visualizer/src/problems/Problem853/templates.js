// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sort-then-scan method: order items by position, convert each one to a time, and keep only the slowest time seen so far.

const SIMILAR = [
  { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'a stack of items still waiting for a later element that resolves them' },
  { number: 84, title: 'Largest Rectangle in Histogram', relation: 'variation_of', pattern: 'a monotonic stack that closes a group when a blocking value arrives' },
  { number: 1944, title: 'Number of Visible People in a Queue', relation: 'similar_to', pattern: 'scan from one end and compare each element with the ones already kept' },
];

const CODE = `from fractions import Fraction

def car_fleet(target, position, speed):
    cars = sorted(zip(position, speed), reverse=True)
    fleets = 0
    slowest = 0
    for p, s in cars:
        t = Fraction(target - p, s)
        if t > slowest:
            fleets += 1
            slowest = t
    return fleets
`;

export const template = {
  category: 'Stack',
  pattern: 'Sort by position, then keep the slowest time',
  templateName: 'sorted-scan-running-maximum',
  title: 'Car fleet',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Time formula', text: 'Change how each item becomes a time or cost; the scan stays the same and only the value compared at each step changes.' },
    { name: 'Merge rule', text: 'When a later item cannot beat the value ahead, it merges into that group and is not counted; flip the comparison to count merges instead.' },
    { name: 'Sort direction', text: 'Sort from the far end when the blocking items come first; reversing the order swaps which side leads a group.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Ordering the items by position lets one left-to-right pass see every item after the ones that can block it.' },
    { name: 'Running maximum', text: 'Only the slowest time so far decides whether a new group starts, so a single variable replaces a list of groups.' },
    { name: 'Exact comparison', text: 'Times are compared as fractions, so no rounding error can merge or split a group by mistake.' },
  ],
};
