// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the level-by-level breadth-first search: each level holds the states reachable in the same number of steps, and a state is removed from the pool the first time it is produced.

const SIMILAR = [
  { number: 433, title: 'Minimum Genetic Mutation', relation: 'variation_of', pattern: 'the same one-position change search, over a fixed gene alphabet' },
  { number: 752, title: 'Open the Lock', relation: 'similar_to', pattern: 'shortest path over states where each move changes one position' },
  { number: 126, title: 'Word Ladder II', relation: 'variation_of', pattern: 'the same neighbour search, but it keeps every shortest path' },
];

const CODE = `def ladder_length(begin_word, target, dictionary):
    if target not in dictionary:
        return 0
    pool = set(dictionary)
    level = [begin_word]
    steps = 1
    while level:
        next_level = []
        for word in level:
            if word == target:
                return steps
            for i in range(len(word)):
                for letter in "abcdefghijklmnopqrstuvwxyz":
                    candidate = word[:i] + letter + word[i + 1:]
                    if candidate in pool:
                        pool.remove(candidate)
                        next_level.append(candidate)
        level = next_level
        steps += 1
    return 0
`;

export const template = {
  category: 'Breadth-First Search',
  pattern: 'Level-by-level shortest path over one-step neighbours',
  templateName: 'bfs-level-neighbours',
  title: 'Word ladder',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Move rule', text: 'Change what counts as one step, such as wrap-around digits or a different alphabet; only the neighbour generation changes.' },
    { name: 'Blocked states', text: 'States that are not allowed are placed in the pool up front or excluded before queuing, so the search never enters them.' },
    { name: 'Answer form', text: 'Return the distance, the path, or every shortest path; returning paths needs a parent record per state instead of a single removal.' },
  ],
  patterns: [
    { name: 'Level order gives shortest', text: 'Every state of one level is processed before the next, so the first time the target appears its step count is the minimum.' },
    { name: 'Remove on first sight', text: 'A state is taken out of the pool when it is queued, so it is never queued again and the search stays linear in the pool size.' },
    { name: 'Generate neighbours', text: 'Instead of comparing every pair of words, each word is changed one position at a time, which keeps the work proportional to length times alphabet size.' },
  ],
};
