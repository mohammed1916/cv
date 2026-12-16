// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a search over assignments: for each lock, pick the cheapest worker and sort by time.

export const template = {
  category: 'Greedy',
  pattern: 'Sort by time then match',
  templateName: 'lock-time-match',
  title: 'Minimum time to break locks I',
  similarProblems: [
    { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'a greedy check against a limit' },
    { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort both lists and match greedily' },
  ],
  code: `def min_break_time(strength, k):
    # sort the locks by strength, then give each lock the next worker in order
    locks = sorted(strength)
    total = 0
    energy = 1
    for need in locks:
        turns = (need + energy - 1) // energy
        total += turns
        energy += k
    return total
`,
  commonChanges: [
    { name: 'Boost', text: 'Change how energy grows per step; the sorted match stays.' },
  ],
  patterns: [
    { name: 'Sorted matching', text: 'Matching sorted lists limits the total wait.' },
  ],
};
