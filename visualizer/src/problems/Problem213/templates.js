// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the cyclic-range dynamic programme: a ring cannot take both ends, so solve the straight
// line twice (leaving out the last item, then leaving out the first item) and keep the better result.

const SIMILAR = [
  { number: 198, title: 'House Robber', relation: 'variation_of', pattern: 'the same take-or-skip recurrence on a straight line, without the ring cut' },
  { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'take-or-skip decided per node, with the two results returned together' },
  { number: 309, title: 'Best Time to Buy and Sell Stock with Cooldown', relation: 'similar_to', pattern: 'a rolling state machine that keeps only the last few best values' },
];

const CODE = `def rob(nums):
    def rob_line(values):
        take = 0
        skip = 0
        for value in values:
            # take this item on top of the best that skipped the previous one
            take, skip = skip + value, max(skip, take)
        return max(take, skip)

    if len(nums) == 1:
        return nums[0]
    # the first and last houses cannot both be robbed, so solve two straight ranges
    return max(rob_line(nums[:-1]), rob_line(nums[1:]))
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Cut the ring, solve two lines',
  templateName: 'ring-two-line-dp',
  title: 'House robber II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value rule', text: 'Change how an item contributes (cost, gain, penalty). The take-or-skip pair updates the same way; only the added term changes.' },
    { name: 'Cut point', text: 'When the ring is cut at a different place or a neighbour rule is different, choose the ranges that exclude the conflicting pair of ends and compare them.' },
    { name: 'Return form', text: 'Return the best total, the chosen items, or a count of ways. The two running values stay the same; only the final combination or the stored choice changes.' },
  ],
  patterns: [
    { name: 'Break the cycle', text: 'A ring with a forbidden adjacent pair becomes two straight problems: one that drops the last item and one that drops the first.' },
    { name: 'Two running values', text: 'Each step needs only the best total that ended one step back and the best total that ended two steps back, so no full table is kept.' },
    { name: 'Compare the cases', text: 'The answer is the larger of the two independent cases, because every valid ring selection avoids at least one of the two cut ends.' },
  ],
};
