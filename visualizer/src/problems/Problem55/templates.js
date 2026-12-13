// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy farthest-reach method: scan left to right, keep the farthest index
// reachable so far, and stop as soon as the scan reaches an index beyond that reach.

const SIMILAR = [
  { number: 45, title: 'Jump Game II', relation: 'variation_of', pattern: 'same jump lengths, but count the fewest jumps instead of only checking reachability' },
  { number: 1306, title: 'Jump Game III', relation: 'similar_to', pattern: 'a reachability search over indices, where a jump can go left or right' },
  { number: 134, title: 'Gas Station', relation: 'similar_to', pattern: 'a greedy running balance decides where a valid start can begin' },
];

const CODE = `def can_jump(nums):
    max_reach = 0
    for i in range(len(nums)):
        if i > max_reach:
            return False
        max_reach = max(max_reach, i + nums[i])
    return True
`;

export const template = {
  category: 'Greedy',
  pattern: 'Farthest reach tracking in one pass',
  templateName: 'farthest-reach-greedy',
  title: 'Jump game',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Goal index', text: 'Change the target from the last index to another position; the scan and the reach update stay the same, and only the final comparison changes.' },
    { name: 'Counting jumps', text: 'Track the end of the current jump window and count a new jump when the scan passes it, so the same sweep yields the minimum number of jumps.' },
    { name: 'Move rule', text: 'When a step may also go backwards or cost something, the single reach value is replaced by a reachable set or a cost balance, and the check is adjusted to match.' },
  ],
  patterns: [
    { name: 'Reach is a running maximum', text: 'Each index extends the reach by its own jump, so keeping only the largest reach seen so far is enough to decide every later index.' },
    { name: 'Check before extending', text: 'An index is tested against the reach built by earlier indices before its own jump is added, so an index can never justify itself.' },
    { name: 'Stop at the first gap', text: 'The first index beyond the reach proves the target is unreachable, so the scan can return at once without examining the rest.' },
  ],
};
