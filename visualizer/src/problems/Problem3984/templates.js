const templateCode = `def best_over_candidates(nums, candidates, weight, finish):
    if not nums or not candidates:
        return None
    best_score = None
    best_c = None
    for c in candidates:
        cur = None
        cur_best = None
        for v in nums:
            w = weight(v, c)
            cur = w if cur is None else max(w, cur + w)
            cur_best = cur if cur_best is None else max(cur_best, cur)
        if best_score is None or cur_best > best_score:
            best_score = cur_best
            best_c = c
    return finish(best_score, best_c)
`

export const template = {
  category: 'Subarrays',
  pattern: 'Best contiguous slice per candidate',
  templateName: 'candidate-sweep-best-slice',
  title: 'Best contiguous slice for each candidate parameter',
  similarProblems: [
    { number: '53', title: 'Maximum Subarray', relation: 'variation_of', pattern: 'Same inner loop with one fixed weight (the value itself); no outer candidate sweep.' },
    { number: '121', title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'The prefix-minimum form of the same best-slice idea, with one pass and no outer sweep.' },
    { number: '152', title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'Same sweep over slices, but the running value is a product and both a minimum and a maximum must be carried.' },
    { number: '918', title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'Same best-slice inner loop, plus a second case for slices that wrap around the end.' },
  ],
  code: templateCode,
  commonChanges: [
    { name: 'The weight function', text: 'weight(v, c) decides how one element counts for candidate c. In 3984 it is v when c divides v, otherwise -v.' },
    { name: 'The candidate range', text: 'candidates is every value the outer loop tries, in ascending order. In 3984 it is range(2, max(nums) + 2).' },
    { name: 'The finish step', text: 'finish(best_score, best_c) turns the winning score into the answer. In 3984 it returns (best_score * best_c) % 1000000007.' },
    { name: 'The tie rule', text: 'The strict > comparison keeps the first candidate that reaches the best score. Change it to >= to keep the last one.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'The outer for c in candidates loop sweeps the parameter, and the inner for v in nums loop runs one Kadane-style pass per candidate.' },
    { name: 'Recursive call', text: 'The same work can be written as a recursion where f(i, c) returns the best slice ending at index i, and calls f(i - 1, c). The template stays iterative so that long inputs do not hit the recursion limit.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'When a variant indexes the array, the first element uses index 0 and the previous index is i - 1, so guard with i > 0 before reading it. Reading i + 1 needs i + 1 < len(nums). The template avoids both by iterating over values.' },
    { name: 'Null checks', text: 'if not nums or not candidates returns None before any loop runs, so an empty array or empty candidate range never reaches max().' },
    { name: 'Fallback', text: 'If no candidate is given, the function returns None. Callers must treat None as no answer rather than a score of zero.' },
  ],
}
