// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort the numbers, slide a window that keeps only values within twice the newest one, and use a counted trie to find the best XOR partner.

const SIMILAR = [
  { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "variation_of", pattern: "a binary trie of values" },
  { number: 1707, title: "Maximum XOR With an Element From Array", relation: "similar_to", pattern: "a trie with a limit" },
  { number: 2932, title: "Maximum Strong Pair XOR I", relation: "general_pattern", pattern: "a strong pair rule" },
];

const CODE = `def max_strong_xor(nums):
    nums.sort()
    trie = {}
    best = 0
    left = 0
    def add(x, delta):
        node = trie
        for b in range(20, -1, -1):
            bit = (x >> b) & 1
            node = node.setdefault(bit, {})
            node["n"] = node.get("n", 0) + delta
    def query(x):
        node, value = trie, 0
        for b in range(20, -1, -1):
            want = 1 - ((x >> b) & 1)
            if want in node and node[want].get("n", 0) > 0:
                value |= 1 << b
                node = node[want]
            else:
                node = node[1 - want]
        return value
    for right, x in enumerate(nums):
        while nums[left] * 2 < x:
            add(nums[left], -1)
            left += 1
        add(x, 1)
        if left < right + 1 and trie:
            best = max(best, query(x))
    return best
`;

export const template = {
  category: "Sliding Window",
  pattern: "Sorted window with a binary trie",
  templateName: "sorted-window-trie-xor",
  title: "Maximum strong pair XOR",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Strong rule", text: "Change the factor when the pair rule is not 2x." },
    { name: "Bit width", text: "Change the top bit for larger values." },
    { name: "Pair output", text: "Return the pair when the statement asks for it." },
  ],
  patterns: [
    { name: "Sorted window", text: "Sorted values let one window hold every candidate partner." },
    { name: "Counted trie", text: "Counts let removed values leave the trie." },
    { name: "Best xor by bits", text: "The trie picks the opposite bit at each level." },
  ],
};
