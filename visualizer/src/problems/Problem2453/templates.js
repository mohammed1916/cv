// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Group targets by their remainder modulo the space, pick the largest group, and return its smallest member.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash table of seen keys" },
  { number: 149, title: "Max Points on a Line", relation: "general_pattern", pattern: "group items by a shared key" },
  { number: 1010, title: "Pairs of Songs With Total Durations Divisible by 60", relation: "general_pattern", pattern: "group by remainder" },
];

const CODE = `def destroy_targets(nums, space):
    groups = {}
    for x in nums:
        key = x % space
        groups.setdefault(key, []).append(x)
    best_key = max(groups, key=lambda k: (len(groups[k]), -min(groups[k])))
    return min(groups[best_key])
`;

export const template = {
  category: "Hash Table",
  pattern: "Group by remainder and pick the largest group",
  templateName: "group-remainder-largest",
  title: "Destroy sequential targets",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ties", text: "Change the tie rule when the statement picks a different member." },
    { name: "Key", text: "Group by a different key when the rule is not a remainder." },
    { name: "Output", text: "Return the count instead of the value when asked." },
  ],
  patterns: [
    { name: "Remainder key", text: "Numbers in a sequence share a remainder class." },
    { name: "Largest group", text: "The biggest class is the one to destroy." },
    { name: "Smallest member", text: "Ties resolve to the smallest value in the class." },
  ],
};
