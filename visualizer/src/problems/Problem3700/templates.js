// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def number_of_zigzag_arrays_ii(n, l, r):\n    MOD = 10**9 + 7\n    m = r - l + 1\n    size = 2 * m\n    # States 0..m-1 are \"last step up\" for values l..r; states m..2m-1 are \"last step down\".\n    T = [[0] * size for _ in range(size)]\n    for w in range(m):\n        for v in range(m):\n            if v < w:\n                T[w][m + v] = 1\n            if v > w:\n                T[m + w][v] = 1\n\n    def mul(A, B):\n        C = [[0] * size for _ in range(size)]\n        for i in range(size):\n            Ci = C[i]\n            for k in range(size):\n                a = A[i][k]\n                if a:\n                    Bk = B[k]\n                    for j in range(size):\n                        Ci[j] += a * Bk[j]\n            for j in range(size):\n                Ci[j] %= MOD\n        return C\n\n    P = [[int(i == j) for j in range(size)] for i in range(size)]\n    base = T\n    e = n - 2\n    while e:\n        if e & 1:\n            P = mul(P, base)\n        base = mul(base, base)\n        e >>= 1\n    init = [v - l for v in range(l, r + 1)] + [r - v for v in range(l, r + 1)]\n    total = 0\n    for i in range(size):\n        for j in range(size):\n            total += P[i][j] * init[j]\n    return total % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic Programming + Math",
  templateName: "number-of-zigzag-arrays-ii",
  title: "Number of ZigZag Arrays II",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "The same up and down counts as a linear recurrence, raised to the power n minus 2 by matrix exponentiation." }],
};
