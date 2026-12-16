// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// A substring is beautiful when its vowels equal its consonants and their product is divisible by k; prefix balances turn each check into a lookup.

const SIMILAR = [
  { number: 1297, title: "Maximum Number of Occurrences of a Substring", relation: "general_pattern", pattern: "count substrings by a key" },
  { number: 3306, title: "Count of Substrings Containing Every Vowel and K Consonants II", relation: "similar_to", pattern: "vowel and consonant bookkeeping" },
  { number: 560, title: "Subarray Sum Equals K", relation: "general_pattern", pattern: "prefix values in a hash table" },
];

const CODE = `def beautiful_substrings(s, k):
    vowels = set("aeiou")
    balance = 0
    vc = 0
    seen = {(0, 0): 1}
    count = 0
    for ch in s:
        if ch in vowels:
            balance += 1
        else:
            balance -= 1
        vc += 1
        key = (balance, vc % k)
        count += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    return count
`;

export const template = {
  category: "String",
  pattern: "Prefix balances turn checks into lookups",
  templateName: "prefix-balance-lookup",
  title: "Count beautiful substrings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Divisibility", text: "Change the check when the product rule differs." },
    { name: "Letter set", text: "Change the vowel set for another alphabet." },
    { name: "Output", text: "Return the longest instead of a count when asked." },
  ],
  patterns: [
    { name: "Balance key", text: "Equal vowels and consonants is a balance of zero." },
    { name: "Prefix lookup", text: "An earlier matching prefix gives a valid substring." },
    { name: "Count as you go", text: "The table is updated after each lookup." },
  ],
};
