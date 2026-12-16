// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def count_rearrangeable(n):
    MOD = 10**9 + 7
    # counts of the letters l, e, t that the string needs, capped at 2 for l and e
    # dp[a][b][c]: ways with a l, b e, c t placed so far, using the 26 other letters freely
    dp = {(0, 0, 0): 1}
    for _ in range(n):
        nxt = {}
        for (a, b, c), ways in dp.items():
            for letter in ("l", "e", "t", "other"):
                na, nb, nc = a, b, c
                if letter == "l": na = min(2, a + 1)
                if letter == "e": nb = min(2, b + 1)
                if letter == "t": nc = min(1, c + 1)
                nxt[(na, nb, nc)] = (nxt.get((na, nb, nc), 0) + ways) % MOD
        dp = nxt
    return dp.get((2, 2, 1), 0)
`;

export const template = {
  category: 'Counting',
  pattern: 'State of required letter counts',
  templateName: 'capped-letter-count-dp',
  title: 'Count strings that can be rearranged to contain a substring',
  similarProblems: [
    { number: 1220, title: "Count Vowel Permutation", relation: "similar_to", pattern: "count strings of a given length by state" },
    { number: 1641, title: "Count Sorted Vowel Strings", relation: "similar_to", pattern: "counting strings under a letter rule" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Target word", text: "Change the capped counts to the letters of the target." },
    { name: "Alphabet size", text: "Change the number of free letter choices to match the alphabet." },
  ],
  patterns: [
    { name: "Capped state", text: "Cap each count at the number needed so the state space stays small." },
    { name: "Letter choice", text: "Each position either adds a needed letter or a free letter." },
    { name: "Track l, e, t", text: "Count how many l, e and t letters are used, with e capped at 2 and l and t at 1." },
  ],
};
