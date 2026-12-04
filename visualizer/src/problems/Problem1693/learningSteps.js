// Narration and edge examples for the guided story. Pure JS: no JSX, no DOM.
// Implementation beats come from the trace frames, so the picture and the words always match.

// Original example inputs, one per edge scene. None is taken from a LeetCode statement.
export const edgeExamples = [
  { id: 'req-duplicate-rows', label: 'The same sale three times', input: '[{"date_id":"2027-02-01","make_name":"kiwi","lead_id":4,"partner_id":2},{"date_id":"2027-02-01","make_name":"kiwi","lead_id":4,"partner_id":2},{"date_id":"2027-02-01","make_name":"kiwi","lead_id":4,"partner_id":2}]' },
  { id: 'req-partner-many-leads', label: 'One partner, three leads', input: '[{"date_id":"2027-03-10","make_name":"mango","lead_id":1,"partner_id":5},{"date_id":"2027-03-10","make_name":"mango","lead_id":2,"partner_id":5},{"date_id":"2027-03-10","make_name":"mango","lead_id":3,"partner_id":5}]' },
  { id: 'req-same-date-two-makes', label: 'Two makes on one date', input: '[{"date_id":"2027-04-04","make_name":"kiwi","lead_id":1,"partner_id":1},{"date_id":"2027-04-04","make_name":"quince","lead_id":1,"partner_id":1}]' },
  { id: 'req-same-make-two-dates', label: 'One make on two dates', input: '[{"date_id":"2027-05-01","make_name":"quince","lead_id":8,"partner_id":3},{"date_id":"2027-05-02","make_name":"quince","lead_id":8,"partner_id":3}]' },
  { id: 'req-independent-counts', label: 'Leads and partners differ', input: '[{"date_id":"2027-06-06","make_name":"mango","lead_id":1,"partner_id":4},{"date_id":"2027-06-06","make_name":"mango","lead_id":2,"partner_id":4},{"date_id":"2027-06-06","make_name":"mango","lead_id":3,"partner_id":5}]' },
];

const TEXT = {
  'sales-table': 'Each row of DailySales is one sale, with a date_id, a make_name, a lead_id and a partner_id. The lead and partner are ids, so the same person can appear in many rows. The table is the only input, and the answer is built from it alone.',
  'expected-output': 'The answer has one row per (date_id, make_name) group. Each output row reports unique_leads and unique_partners, the number of different lead ids and partner ids in that group.',
  'req-one-output-row': 'The output has one row for each distinct (date_id, make_name) pair that appears in the sales table. Every sale in that pair feeds the same output row. A pair that never appears in the table produces no row.',
  'req-distinct-leads': 'unique_leads counts how many different lead_id values a group contains. Seeing the same lead twice in one group counts once. A second, different lead in the same group counts again.',
  'req-distinct-partners': 'unique_partners counts the different partner_id values in a group, using the same rule as leads. The partner count never reads lead_id. Each of the two counts is its own tally.',
  'req-duplicate-rows': 'Duplicate rows do not inflate distinct counts. A row that repeats an earlier date, make, lead and partner changes nothing, because a set keeps one copy of each value. The example has the same sale three times and reports one lead and one partner.',
  'req-partner-many-leads': 'One partner can work with several leads on the same day and make. Each new lead joins the lead set, while the partner set still holds that partner once. The example shows three unique leads and one unique partner.',
  'req-same-date-two-makes': 'A date can have several makes, and each make is its own group. Two rows on one date with different makes produce two output rows, never one. Each group reports its own counts.',
  'req-same-make-two-dates': 'The same make on two different dates is also two groups. Dates separate groups just as makes do. The example shows one make on two days, giving two output rows.',
  'req-empty-table': 'If the sales table has no rows, there are no groups, so the output is empty. The visual parser needs at least one row, so this scene explains the rule instead of running an input. The SQL query behaves the same way and returns no rows.',
  'req-independent-counts': 'The lead count and the partner count are computed separately, so they can differ inside one group. The example has leads 1, 2, 3 and partners 4, 4, 5, giving three unique leads and two unique partners. Neither count is used to compute the other.',
  'intuition-bucket': 'Think of each (date_id, make_name) pair as a labelled bucket. Every sale row is dropped into the bucket that matches its date and make. Rows in different buckets never affect each other.',
  'intuition-remember-once': 'Inside a bucket, keep a set of lead ids and a set of partner ids. A set stores each value only once, so a repeated lead or partner adds nothing. Two sets per bucket keep the two counts independent.',
  'intuition-count-sets': 'When every row has been read, the size of each set is the answer for its bucket. The lead set gives unique_leads and the partner set gives unique_partners. No further counting is needed.',
  'alt-rescan': 'A direct approach scans the whole table once for every (date_id, make_name) pair and counts distinct values among the matching rows. It is correct, but it reads the table once per group. The work grows quickly as the number of groups grows.',
  'alt-sort-runs': 'Another approach sorts the rows by date, make, lead and partner, then counts the changes inside each run. It is correct, but the full sort does work that a set never needs. Counting leads and partners then takes extra care to avoid mixing the two columns.',
  'alt-sql-aggregate': 'The SQL form, GROUP BY with COUNT(DISTINCT ...), describes the same idea declaratively. The database chooses how to group and remove repeats. The hand-written version makes each of those steps visible.',
  'chosen-buckets-and-sets': 'Use one pass with a map from each (date_id, make_name) key to two sets. The pass reads each row once and stores each distinct value once. At the end, the set sizes are the answer, so the time is linear in the number of rows.',
};

const IMPLEMENTATION = {
  from(step, run) {
    const row = run.input[step.index];
    return `Row ${step.index + 1} is read: date ${row.date_id}, make ${row.make_name}, lead ${row.lead_id}, partner ${row.partner_id}. The row is not placed yet. Its key is built from the date and make, and the next step decides which group it joins.`;
  },
  group(step) {
    const [date, make] = step.snapshot.current.split('|');
    return `No group exists for (${date}, ${make}), so a new group starts with an empty lead set and an empty partner set. Later rows with the same date and make will find this group and reuse it. This is the GROUP BY step: a new pair starts a new bucket.`;
  },
  aggregate(step, run) {
    const row = run.input[step.index];
    return `Lead ${row.lead_id} is added to the lead set and partner ${row.partner_id} to the partner set of (${row.date_id}, ${row.make_name}). If either value was already present, that set keeps its size. The sets track distinct values, so a repeat never counts twice.`;
  },
  done(step, run) {
    return `All rows have been read, so every group is final. Each unique_leads is the size of its lead set, and each unique_partners is the size of its partner set. The output has ${run.result.length} rows, one per group.`;
  },
};

// Each beat carries `step` only for implementation scenes, where the picture follows the trace frame.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) {
    if (!run) return [];
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: IMPLEMENTATION[scene.id](step, run), step }));
  }
  const narration = TEXT[scene.id];
  return narration ? [{ title: scene.title, narration }] : [];
}
