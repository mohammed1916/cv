// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 740, title: "Delete and Earn", relation: "similar_to", pattern: "group equal values and skip neighbours" },
  { number: 198, title: "House Robber", relation: "general_pattern", pattern: "take or skip with a running best" },
];

const CODE = "def max_damage(power):\n    freq = Counter(power)\n    keys = sorted(freq)\n    take, skip = 0, 0\n    prev = None\n    for k in keys:\n        gain = k * freq[k]\n        if prev is not None and k - prev <= 2:\n            new_take = max(skip, take)\n            new_skip = max(skip, take)\n            take, skip = new_take + gain, new_skip\n        else:\n            take, skip = max(take, skip) + gain, max(take, skip)\n        prev = k\n    return max(take, skip)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Sorted groups with skip rule",
  templateName: "sorted-group-skip-dp",
  title: "Maximum Total Damage With Spell Casting",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Spell", text: "Each spell value is a damage choice." },
    { name: "Gap rule", text: "Values within two of each other cannot both be used." },
    { name: "Group", text: "All spells of one value are taken together." },
  ],
  patterns: [
    { name: "Group by value", text: "Equal values share one decision." },
    { name: "Take or skip", text: "Compare keeping the value with dropping it." },
    { name: "Sort keys", text: "Sorted keys make neighbour checks simple." },
  ],
};
