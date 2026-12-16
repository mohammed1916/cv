// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy build of groups: each new group needs more total usage than the group before.

const SIMILAR = [
  { number: 1647, title: 'Minimum Deletions to Make Character Frequencies Unique', relation: 'similar_to', pattern: 'greedy counts that must strictly increase' },
  { number: 1296, title: 'Divide Array in Sets of K Consecutive Numbers', relation: 'similar_to', pattern: 'greedy group building after sorting' },
];

const CODE = `def max_groups(usageLimits):
    usageLimits = sorted(usageLimits)
    groups = 0
    total = 0
    need = 1                        # every new group needs at least one more than the previous
    for limit in usageLimits:
        total += limit
        if total >= need * (need + 1) // 2:
            groups += 1
            need += 1
    return groups
`;

export const template = {
  category: 'Greedy',
  pattern: 'Growing group sizes',
  templateName: 'growing-group-greedy',
  title: 'Maximum number of groups with increasing length',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Growth rule', text: 'Change the required size growth for each next group.' },
    { name: 'Limit rule', text: 'Change how each element contributes to the group total.' },
  ],
  patterns: [
    { name: 'Smallest groups first', text: 'Build the earliest groups from the smallest usable totals.' },
    { name: 'Track the needed size', text: 'Each group must be one size larger than the last.' },
  ],
};
