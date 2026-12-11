// Reusable template: the longest subsequence in which each kept item is compatible with the
// kept item just before it. Items can be column indices, values, or pairs.
export const template = {
  category: 'Dynamic programming',
  pattern: 'Longest compatible chain',
  templateName: 'longest-chain-table',
  title: 'Longest compatible chain',
  similarProblems: [
    { number: '300', title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'Same table: length at j extends the best compatible earlier index i, with compatible meaning a smaller value.' },
    { number: '1027', title: 'Longest Arithmetic Subsequence', relation: 'similar_to', pattern: 'Same table, where the compatibility test is an equal difference between neighbouring picks.' },
    { number: '646', title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'Same chain idea, where a pair can follow another only when its start is past the previous end.' },
    { number: '376', title: 'Wiggle Subsequence', relation: 'similar_to', pattern: 'Same chain idea, where neighbouring picks must alternate in sign.' },
  ],
  code: `def longest_compatible_chain(items, compatible):
    if not items:
        return 0
    length = [1] * len(items)
    for j in range(1, len(items)):
        for i in range(j):
            if compatible(items[i], items[j]):
                length[j] = max(length[j], length[i] + 1)
    return max(length)`,
  commonChanges: [
    { name: 'The items', text: 'For this problem pass the column indices, list(range(cols)), and let compatible(a, b) check every row of the grid between columns a and b.' },
    { name: 'The compatibility test', text: 'Replace compatible with the rule of the problem: a difference limit, an ordering, an equal step, or an alternating sign.' },
    { name: 'The answer', text: 'Return max(length) for a non-empty list. Use a result of 0 for an empty list, as the template does.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'Outer loop j from 1 to n - 1 chooses the item that ends the chain. Inner loop i from 0 to j - 1 looks at every earlier candidate. Each length[j] starts at 1, so a lone item is always a valid chain.' },
    { name: 'Recursive call', text: 'Write chain_from(j) as the longest chain that starts at j and continues to the right. Its result is 1 plus the best chain_from(k) over each later k that is compatible with j, or 1 when none is. Store each answer in a memo dictionary so each j is computed once; the answer is the maximum over all starts.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'When the rule looks at neighbours, the previous kept item is at i - 1 and the next is at i + 1 in a list of picks. Guard both ends with bounds checks such as i - 1 >= 0 and i + 1 < n before reading them. The template avoids the neighbour form by checking every earlier index instead.' },
    { name: 'Null checks', text: 'Return 0 before building the table when there are no items. Without this check, max(length) raises an error on an empty list.' },
    { name: 'Fallback', text: 'If no pair is compatible, every length stays 1 and the answer is 1 for any non-empty input. A single item is always a valid chain, so the fallback never needs a special case.' },
  ],
}
