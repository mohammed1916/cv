// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layered greedy method: track the end of the current jump range and the farthest index reachable so far, and spend a jump only when the scan reaches the range end.

const SIMILAR = [
  { number: 55, title: 'Jump Game', relation: 'variation_of', pattern: 'the same reach rule, but only asks whether the last index can be reached' },
  { number: 134, title: 'Gas Station', relation: 'similar_to', pattern: 'a greedy scan over a circular route that tracks where a running budget can be carried forward' },
  { number: 1306, title: 'Jump Game III', relation: 'similar_to', pattern: 'a reachability search where each cell offers a jump forward and backward' },
];

const CODE = `def jump(nums):
    jumps = 0
    cur_end = 0
    farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == cur_end:
            jumps += 1
            cur_end = farthest
            if cur_end >= len(nums) - 1:
                break
    return jumps
`;

export const template = {
  category: 'Greedy',
  pattern: 'Farthest reach in layers',
  templateName: 'greedy-jump-layers',
  title: 'Jump game II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reach rule', text: 'Change how far one step reaches (for example, a cost per cell or a limit on jump length) and only the value added to the farthest reach changes.' },
    { name: 'Goal form', text: 'Ask for reachability instead of the count, by returning whether the farthest reach ever covers the last index.' },
    { name: 'Stop condition', text: 'Stop as soon as the range covers the target, so the loop can finish early without scanning the rest of the array.' },
  ],
  patterns: [
    { name: 'Range by layers', text: 'Each committed jump defines a window of indices reachable with that many jumps; the next window starts where the previous one ended.' },
    { name: 'Commit at the boundary', text: 'A jump is counted only when the scan reaches the current range end, so the count is the fewest layers needed.' },
    { name: 'Track the best future reach', text: 'While scanning inside a window, keep the farthest index the next jump could reach, which becomes the next window end.' },
  ],
};
