// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy order: attack the monster with the best damage-to-time ratio first, which minimises total damage.

export const template = {
  category: 'Greedy',
  pattern: 'Order by ratio',
  templateName: 'ratio-sort-greedy',
  title: 'Minimum amount of damage dealt to Bob',
  similarProblems: [
    { number: 2589, title: 'Minimum Time to Complete All Tasks', relation: 'similar_to', pattern: 'sort by a deadline or weight then take greedily' },
    { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort by a key and keep the best choice' },
  ],
  code: `def min_damage(power, damage, health):
    # kill the enemies with the highest damage per turn to needed turns first
    order = sorted(range(len(damage)), key=lambda i: -damage[i] / ((health[i] + power - 1) // power))
    total = 0
    elapsed = 0
    for i in order:
        elapsed += (health[i] + power - 1) // power
        total += damage[i] * elapsed
    return total
`,
  commonChanges: [
    { name: 'Weight', text: 'Change the sort key when the cost per turn changes.' },
    { name: 'Power', text: 'Ceiling division turns health into the number of attacks needed.' },
  ],
  patterns: [
    { name: 'Exchange ratio', text: 'Taking the larger ratio first is never worse for a sum of weighted finish times.' },
  ],
};
