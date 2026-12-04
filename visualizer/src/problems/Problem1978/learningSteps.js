// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Rows are [employee_id, name, manager_id or null, salary]. All examples are authored for this visualizer.

export const edgeExamples = {
  threshold: [[1, 'Mira', 40, 30000], [2, 'Wren', 40, 29999], [3, 'Ilse', null, 10000]],
  nullManager: [[4, 'Pax', null, 12000], [5, 'Rune', 60, 20000]],
  presentHigh: [[6, 'Vera', 7, 15000], [7, 'Juno', null, 95000]],
  selfManager: [[8, 'Odin', 8, 10000]],
  negative: [[10, 'Kit', 70, -500], [11, 'Lio', 10, 0]],
  ordered: [[20, 'Nia', 99, 5000], [3, 'Eli', 98, 8000], [12, 'Zed', 1, 50000], [15, 'Sol', 77, 1000]],
}

// Which example each edge scene displays.
export const edgeSceneExample = {
  'edge-threshold': 'threshold',
  'edge-below-threshold': 'threshold',
  'edge-null-manager': 'nullManager',
  'edge-manager-present': 'presentHigh',
  'edge-self-manager': 'selfManager',
  'edge-negative-salary': 'negative',
  'edge-ordering': 'ordered',
}

// The answer for a list of rows, written the same way as the SQL filter and anti-join.
export function departedManagerIds(rows) {
  const ids = new Set(rows.map(row => row[0]))
  return rows
    .filter(([, , manager, salary]) => salary < 30000 && manager !== null && !ids.has(manager))
    .map(row => row[0])
    .sort((a, b) => a - b)
}

const PHASE_TEXT = {
  source: 'Each row is read as stored, with its manager ID still attached.',
  filter: 'Only rows with a salary below 30000 and a recorded manager stay in the working set.',
  join: 'A row stays only when its manager ID is missing from the set of employee IDs.',
  order: 'The surviving IDs are sorted ascending, which is the order the answer requires.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with an employees list. Each row holds employee_id, name, manager_id or null, and salary. The answer is the list of employee IDs whose salary is below 30000 and whose manager is no longer in the table.',
  'expected-answer': 'The answer is an ascending list of employee IDs. It is empty when no employee has a departed manager. The filters and the manager check below decide which IDs appear.',
  'manager-lookup': 'Each employee row names a manager ID. The question for that row is whether that manager ID appears as an employee_id anywhere in the table. If it does not, the manager has left.',
  'id-set': 'Collecting every employee_id into a set lets each check be a single membership lookup. The table is read once to build the set, then each row is checked against it. The set holds IDs only, not names.',
  'filter-first': 'The salary and manager filters are cheap and remove most rows before any lookup. Applying them first means the membership check runs only on rows that could qualify. The answer is the same in either order.',
  'correlated-scan': 'For each row, a scan of the whole table can look for the manager. This is correct but repeats the scan for every row. The work then grows with the square of the table size.',
  'left-join-null': 'A left join pairs each employee with the manager row, and a missing manager shows up as an empty match. Keeping those empty matches gives the same answer. It needs a join rather than a direct membership check.',
  'not-exists': 'A NOT EXISTS check asks whether any row has the manager ID, and keeps the employee when none does. It states the rule directly, which is the same idea as the set check. Many databases plan it as an anti-join.',
  'chosen-strategy': 'Build the ID set once, filter on salary and manager, then keep rows whose manager is not in the set. The SQL version uses NOT IN over the table, which is the same test. Each row is checked once against the set.',
  'edge-empty': 'The input needs at least one employee row, and the parser rejects an empty list before any step runs. An empty table has no manager to check, so there is no answer to trace. The visualizer reports that instead of drawing a trace.',
}

const EDGE = {
  'edge-threshold': 'The rule is salary strictly below 30000, so a salary of exactly 30000 is excluded. The example has two rows whose manager is missing, one at 30000 and one at 29999. Only the second is returned.',
  'edge-below-threshold': 'A salary of 29999 is still below the threshold, so it qualifies. Its manager ID 40 is absent from the table, so the employee is listed.',
  'edge-null-manager': 'A null manager is not a departed manager, because there is no manager to have left. The filter drops null before the membership check. Only the row with manager 60, which is absent, is returned.',
  'edge-manager-present': 'A manager who is still in the table counts as present, whatever that manager earns. Vera reports to Juno, who earns 95000 and is still listed. So nobody in this example is returned.',
  'edge-self-manager': 'An employee can name their own ID as manager. That ID is in the table, so the manager is present and the row is not returned. This example has one row whose manager is itself.',
  'edge-negative-salary': 'Negative and zero salaries are still below 30000, so they pass the salary filter. Kit reports to manager 70, which is absent, so Kit is returned. Lio reports to Kit, who is present, so Lio is not.',
  'edge-ordering': 'Several employees can qualify, and the result is sorted by employee_id ascending, not by input order. The example lists IDs 20, 3, 12, and 15. IDs 3, 15, and 20 qualify, and 12 is excluded for its salary.',
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: step.phase, narration: `${PHASE_TEXT[step.phase] ?? ''} ${step.message}`.trim(), step }))
  }
  if (PHASE_TEXT[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
