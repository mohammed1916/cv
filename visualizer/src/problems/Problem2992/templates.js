// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def count_self_divisible(n):
    count = 0
    used = [False] * (n + 1)
    perm = [0] * (n + 1)
    def place(pos):
        nonlocal count
        if pos > n:
            count += 1
            return
        for v in range(1, n + 1):
            if used[v]:
                continue
            if v % pos != 0 and pos % v != 0:   # the rule for position pos
                continue
            used[v] = True
            perm[pos] = v
            place(pos + 1)
            used[v] = False                     # undo the choice
    place(1)
    return count
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Permutation with a position rule',
  templateName: 'permutation-position-rule',
  title: 'Count permutations that satisfy a divisibility rule at each position',
  similarProblems: [
    { number: 526, title: "Beautiful Arrangement", relation: "similar_to", pattern: "backtracking placement with a divisibility rule" },
    { number: 46, title: "Permutations", relation: "prerequisite", pattern: "generate all orderings" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Rule", text: "Change the divisibility test to the rule in the problem." },
    { name: "Counting", text: "Count only the permutations that satisfy a final check rather than every one." },
    { name: "Size", text: "Use bitmask memory for the used values when n grows." },
  ],
  patterns: [
    { name: "Fill positions in order", text: "Position by position, each choice is a value not yet used." },
    { name: "Prune early", text: "A failed rule removes a whole branch before it grows." },
    { name: "Undo after recursion", text: "Each choice is reversed before the next value is tried." },
  ],
};
