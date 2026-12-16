// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Left join, group, then label.
const CODE = `def member_category(members, visits, purchases):
    visit_owner = {visit_id: member for visit_id, member in visits}     # visit -> member
    visit_count = {m: 0 for m in members}
    bought = {m: 0 for m in members}
    for visit_id, member in visits:
        visit_count[member] += 1
    for visit_id in purchases:                                          # visits with a purchase
        bought[visit_owner[visit_id]] += 1
    out = []
    for m in sorted(members):
        if visit_count[m] == 0:
            label = 'Inactive'
        elif 100 * bought[m] >= 50 * visit_count[m]:
            label = 'Premium'
        elif bought[m] > 0:
            label = 'Regular'
        else:
            label = 'Casual'
        out.append((m, label))
    return out
`;

export const template = {
  category: 'Joins',
  pattern: 'Left join, group, then label',
  templateName: 'outer-join-label',
  title: 'Label every member by a grouped total',
  similarProblems: [
    { number: 1407, title: 'Top Travellers', relation: 'similar_to', pattern: 'left join, sum per key, then order' },
    { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'keep the rows with no partner' },
  ],
  code: CODE,
  commonChanges: [
  {
    "name": "Label bands",
    "text": "Change the thresholds that set each category."
  },
  {
    "name": "Join type",
    "text": "Use an inner join when members without a visit must be left out."
  },
  {
    "name": "Sum or count",
    "text": "Count purchases instead of summing their amounts when the rule asks for a count."
  }
],
  patterns: [
  {
    "name": "Start from the full list",
    "text": "Begin with every member, so a missing match gives a zero, not a missing row."
  },
  {
    "name": "Map the link",
    "text": "Look up each purchase's member through its visit before adding it to the total."
  },
  {
    "name": "Label last",
    "text": "Compute the total first, then map it to the label in one step."
  }
],
};
