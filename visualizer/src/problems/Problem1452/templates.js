// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template turns each list into a set and tests subset containment with set operations.

const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'convert to sets and use set membership' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set answers membership in constant time' },
];

const CODE = `def people_indexes(favorite_companies):
    sets = [set(c) for c in favorite_companies]
    result = []
    for i, mine in enumerate(sets):
        contained = False
        for j, other in enumerate(sets):
            if i != j and len(mine) <= len(other) and mine <= other:
                contained = True
                break
        if not contained:
            result.append(i)
    return result
`;

export const template = {
  category: 'Hashing',
  pattern: 'Subset test with sets',
  templateName: 'set-subset-filter',
  title: 'Keep lists that are not a subset of another',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Which side is tested', text: 'Swap the roles to test whether each list is contained in any other, or whether two lists overlap.' },
    { name: 'Duplicate lists', text: 'Keep the index check so two identical lists do not count as subsets of each other.' },
    { name: 'Faster filter', text: 'Sort the lists by size and test only longer sets as containers.' },
  ],
  patterns: [
    { name: 'Set per row', text: 'Build one set for each row so each membership test is constant time.' },
    { name: 'Pairwise containment', text: 'Compare every pair; the subset check needs only the size and one set operation.' },
    { name: 'Index, not value', text: 'Return indexes, because the problem asks for positions rather than the lists themselves.' },
  ],
};
