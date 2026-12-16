// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an unpivot: each wide row becomes one long row per measured column.

const SIMILAR = [
  { number: 2891, title: 'Method Chaining', relation: 'similar_to', pattern: 'reshape table data step by step' },
  { number: 2880, title: 'Select Data', relation: 'similar_to', pattern: 'build rows from chosen fields' },
];

const CODE = `def melt_table(report):
    out = []
    for row in report:
        for key, value in row.items():
            if key == "id":
                continue
            out.append({"id": row["id"], "variable": key, "value": value})
    return out
`;

export const template = {
  category: 'Data',
  pattern: 'Melt wide to long',
  templateName: 'melt-wide-to-long',
  title: 'Reshape data: melt',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Id columns', text: 'Change which columns stay fixed as identifiers.' },
    { name: 'Value columns', text: 'Choose which columns become rows.' },
  ],
  patterns: [
    { name: 'One row per value', text: 'Each measured column becomes its own long row.' },
    { name: 'Keep identifiers', text: 'The id field is copied onto every new row.' },
  ],
};
