// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template takes the lower of the left and right prefix minimums as each room's usable height, then matches boxes greedily.

const SIMILAR = [
  { number: 1564, title: 'Put Boxes Into the Warehouse I', relation: 'variation_of', pattern: 'prefix minimum of room heights, then greedy placement' },
  { number: 826, title: 'Most Profit Assigning Work', relation: 'similar_to', pattern: 'sort and greedily match items to slots' },
];

const CODE = `from bisect import bisect_left

def max_boxes_in_warehouse(boxes, warehouse):
    n = len(warehouse)
    left = []
    cur = float("inf")
    for h in warehouse:
        cur = min(cur, h)
        left.append(cur)           # shortest room on the path from the left
    right = []
    cur = float("inf")
    for h in reversed(warehouse):
        cur = min(cur, h)
        right.append(cur)          # shortest room on the path from the right
    right.reverse()
    usable = sorted(min(left[i], right[i]) for i in range(n))
    count = 0
    for box in sorted(boxes):
        j = bisect_left(usable, box)   # smallest usable room that fits this box
        if j == len(usable):
            break                      # no room fits, so no larger box fits either
        usable.pop(j)
        count += 1
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Prefix minimum and greedy fit',
  templateName: 'prefix-min-greedy-fit',
  title: 'Put boxes into a warehouse from both ends',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'One-sided', text: 'Use only the left prefix minimum when boxes may enter from one side.' },
    { name: 'Box order', text: 'Sort boxes ascending so the smallest box is tried first in each room.' },
    { name: 'Return value', text: 'Return the count or the list of used rooms, depending on what is requested.' },
  ],
  patterns: [
    { name: 'Effective heights', text: 'A room is only as tall as the shortest room on the path in.' },
    { name: 'Two ends', text: 'Take the smaller of the two prefix bounds for each room.' },
    { name: 'Smallest fit first', text: 'Use the smallest room that fits each box so larger rooms stay free.' },
  ],
};
