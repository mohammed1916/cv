// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the filter-then-count query: keep candidates who meet every rule, then return the matches.

const SIMILAR = [
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'filter rows by conditions, then pick from the result' },
];

const CODE = `# Sketch in Python: each candidate is a dict with skills and project counts.
def candidates(rows, required, min_projects):
    out = []
    for r in rows:
        if required <= set(r["skills"]) and r["projects"] >= min_projects:
            out.append(r["id"])
    return sorted(out)
`;

export const template = {
  category: 'SQL',
  pattern: 'Filter by all required conditions',
  templateName: 'filter-all-conditions',
  title: 'Find candidates for data scientist position',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Required set', text: 'Change the required items when the role needs a different set.' },
    { name: 'Threshold', text: 'Change the minimum count to the value in the statement.' },
  ],
  patterns: [
    { name: 'All conditions', text: 'A row qualifies only when every rule holds.' },
    { name: 'Subset test', text: 'Check that the required set is contained in the candidate set.' },
  ],
};
