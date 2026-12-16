// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a filter followed by a stable sort on a fixed category order.

const SIMILAR = [
  { number: 75, title: 'Sort Colors', relation: 'similar_to', pattern: 'sort by a fixed custom order of categories' },
  { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'sort with a custom comparison key' },
];

const CODE = `def validate_coupons(codes, business_lines, is_active):
    ORDER = ["electronics", "grocery", "pharmacy", "restaurant"]
    rank = {name: i for i, name in enumerate(ORDER)}
    kept = []
    for code, line, active in zip(codes, business_lines, is_active):
        if code and all(ch.isalnum() or ch == "_" for ch in code) and line in rank and active:
            kept.append((rank[line], code))
    kept.sort()                          # by category rank, then by code text
    return [code for _, code in kept]
`;

export const template = {
  category: 'Sorting',
  pattern: 'Filter, then sort by a custom key',
  templateName: 'filter-then-rank-sort',
  title: 'Coupon code validator',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Category order', text: 'Change the order list when the ranking of categories changes.' },
    { name: 'Validity rule', text: 'Replace the character test with the new rule; the filter stays the same.' },
  ],
  patterns: [
    { name: 'Check each row', text: 'Every row is kept or dropped on its own, so the checks can be read one at a time.' },
    { name: 'Tie-break', text: 'Equal categories are ordered by the text, which keeps the output deterministic.' },
  ],
};
