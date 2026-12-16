// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Row-profile bitmask DP.
const CODE = "def max_grid_happiness(m, n, introverts, extroverts):\n    EMPTY, INTRO, EXTRO = 0, 1, 2\n\n    def base(s):\n        return 120 if s == INTRO else 40 if s == EXTRO else 0\n\n    def effect(s):\n        return -30 if s == INTRO else 20 if s == EXTRO else 0\n\n    states = {((0,) * n, 0, 0): 0}\n    for r in range(m):\n        for c in range(n):\n            nxt = {}\n            for (profile, intro, extro), score in states.items():\n                for s in (EMPTY, INTRO, EXTRO):\n                    if s == INTRO and intro >= introverts:\n                        continue\n                    if s == EXTRO and extro >= extroverts:\n                        continue\n                    up = profile[c]\n                    left = profile[c - 1] if c > 0 else EMPTY\n                    gain = base(s)\n                    if s != EMPTY:\n                        if up != EMPTY:\n                            gain += effect(s) + effect(up)\n                        if left != EMPTY:\n                            gain += effect(s) + effect(left)\n                    new_profile = profile[:c] + (s,) + profile[c + 1:]\n                    key = (new_profile, intro + (s == INTRO), extro + (s == EXTRO))\n                    value = score + gain\n                    if key not in nxt or value > nxt[key]:\n                        nxt[key] = value\n            states = nxt\n    return max(states.values())\n";

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Row-profile bitmask DP',
  templateName: 'maximize-grid-happiness',
  title: 'Maximize Grid Happiness',
  similarProblems: [
    { number: 1349, title: 'Maximum Students Taking Exam', relation: 'similar_to', pattern: 'row-by-row mask DP with neighbour conflicts' },
    { number: 1411, title: 'Number of Ways to Paint N × 3 Grid', relation: 'general_pattern', pattern: 'profile of the previous row' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Larger grid', text: 'Memoise on the position, the profile and the two counts left.' },
    { name: 'Another neighbour rule', text: 'Change the score when two people are adjacent.' },
    { name: 'Counts of people', text: 'Add a dimension for each type of person.' },
  ],
  patterns: [
    { name: 'Profile of the last row', text: 'Only the last n cells matter for the next cell.' },
    { name: 'Count remaining people', text: 'The state tracks how many of each type remain.' },
    { name: 'Add the neighbour effect', text: 'Each new person adds its own score plus the shift for its up and left neighbours.' },
  ],
};
