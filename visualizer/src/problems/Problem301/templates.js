// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is pruned backtracking: count the removals needed, then try keep or remove at each parenthesis while the budget and balance allow.

const SIMILAR = [
  { number: 32, title: "Longest Valid Parentheses", relation: 'similar_to', pattern: "a balance count decides which parentheses are unmatched" },
  { number: 22, title: "Generate Parentheses", relation: 'variation_of', pattern: "build strings that keep the balance non-negative" },
  { number: 1963, title: "Minimum Number of Swaps to Make the String Balanced", relation: 'similar_to', pattern: "count the unmatched closing parentheses and work from that count" },
];

const CODE = `class Solution:
    def removeInvalidParentheses(self, s: str) -> List[str]:
        left = right = 0
        for ch in s:
            if ch == '(':
                left += 1
            elif ch == ')':
                if left: left -= 1
                else: right += 1
        found = set()
        def go(i, l, r, bal, cur):
            if i == len(s):
                if l == 0 and r == 0 and bal == 0: found.add(''.join(cur))
                return
            ch = s[i]
            if ch == '(' and l: go(i + 1, l - 1, r, bal, cur)
            if ch == ')' and r: go(i + 1, l, r - 1, bal, cur)
            cur.append(ch)
            if ch not in '()': go(i + 1, l, r, bal, cur)
            elif ch == '(': go(i + 1, l, r, bal + 1, cur)
            elif bal: go(i + 1, l, r, bal - 1, cur)
            cur.pop()
        go(0, left, right, 0, [])
        return list(found)
`;

export const template = {
  category: "Backtracking",
  pattern: "Count the budget, then prune choices by balance",
  templateName: "budgeted-backtracking",
  title: "Remove invalid parentheses",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Only one answer", text: "Stop the search at the first valid result instead of collecting all of them." },
    { name: "Remove at most k", text: "Replace the exact budget with a limit and keep the balance test." },
    { name: "Other brackets", text: "Add a matching table for each bracket pair and count each kind separately." },
  ],
  patterns: [
    { name: "Count before you search", text: "A first pass finds how many parentheses must go, which bounds the search." },
    { name: "Prune by balance", text: "A branch that makes the prefix unbalanced is cut before it is explored." },
  ],
};
