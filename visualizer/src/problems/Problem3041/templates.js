// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_consecutive(nums):
    values = sorted(nums)
    best = {}                        # best chain length ending at each value
    for v in values:
        best_here = 0
        for w in (v - 1, v):         # v may stay the same or step up from v - 1
            best_here = max(best_here, best.get(w, 0) + 1)
        best[v] = max(best.get(v, 0), best_here)
    return max(best.values())
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Sorted chain with a step limit',
  templateName: 'sorted-chain-step',
  title: 'Maximize consecutive elements after modification',
  similarProblems: [
    { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'chains of values that differ by one' },
    { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best chain ending at each value' },
    { number: 1218, title: 'Longest Arithmetic Subsequence of Given Difference', relation: 'similar_to', pattern: 'extend a chain by a fixed step' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Larger raise', text: 'If a value can grow by more than one, a run can reach across bigger gaps.' },
    { name: 'Also shrink', text: 'Allowing decreases adds a second candidate value per element.' },
  ],
  patterns: [
    { name: 'Sort then chain', text: 'Sorting puts each element next to the values it can extend.' },
    { name: 'Two states', text: 'Track the run length ending at the value itself and at the value plus one.' },
  ],
};
