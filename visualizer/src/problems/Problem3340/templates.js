// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running balance check: move through the string tracking the open count, and reject if it goes negative.

export const template = {
  category: 'Stack',
  pattern: 'Running balance',
  templateName: 'running-balance-check',
  title: 'Check balanced string',
  similarProblems: [
    { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack or counter checks matching pairs' },
    { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'similar_to', pattern: 'track the open balance' },
  ],
  code: `def is_balanced(s):
    balance = 0
    for ch in s:
        # the balance must never go negative and must end at zero
        balance += 1 if ch == "(" else -1
        if balance < 0:
            return False
    return balance == 0
`,
  commonChanges: [
    { name: 'Symbols', text: 'Change the symbols; the running balance stays the same.' },
  ],
  patterns: [
    { name: 'Running balance', text: 'A single counter replaces a stack when there is only one symbol pair.' },
  ],
};
