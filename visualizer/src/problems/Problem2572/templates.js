// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each square-free number is a set of primes, so a DP over prime bitmasks counts subsets whose primes never repeat.

const SIMILAR = [
  { number: 78, title: "Subsets", relation: "general_pattern", pattern: "enumerate subsets with a bit per item" },
  { number: 1994, title: "The Number of Good Subsets", relation: "similar_to", pattern: "prime bitmasks in a subset count" },
  { number: 2305, title: "Fair Distribution of Cookies", relation: "general_pattern", pattern: "bitmask state over items" },
];

const CODE = `def count_square_free(nums):
    MOD = 10**9 + 7
    primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
    dp = [0] * (1 << len(primes))
    dp[0] = 1
    ones = 0
    for x in nums:
        if x == 1:
            ones += 1
            continue
        mask, ok, n = 0, True, x
        for i, p in enumerate(primes):
            if n % (p * p) == 0:
                ok = False
                break
            if n % p == 0:
                mask |= 1 << i
                n //= p
        if not ok:
            continue
        nxt = dp[:]
        for m in range(len(dp)):
            if dp[m] and m & mask == 0:
                nxt[m | mask] = (nxt[m | mask] + dp[m]) % MOD
        dp = nxt
    total = sum(dp) % MOD
    return (total * (1 << ones) - 1) % MOD
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Subset DP over prime bitmasks",
  templateName: "bitmask-prime-subsets",
  title: "Count square-free subsets",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Prime list", text: "Extend the primes list when values go past the largest prime used." },
    { name: "Ones", text: "Ones are handled by a power of two; keep that step." },
    { name: "Empty subset", text: "Subtract the empty subset when it is not counted." },
  ],
  patterns: [
    { name: "Primes as bits", text: "Each prime is one bit, so a subset is a mask." },
    { name: "Disjoint masks", text: "A new value may join only when its primes are unused." },
    { name: "Ones double the count", text: "Each one may be in or out freely." },
  ],
};
