// Scene-to-trace mapping for the guided story. Kept free of JSX so the node test can import it directly.

export const PLATFORMS = ['Android', 'IOS', 'Web']
export const NAMES = ['Reading', 'Sports', 'Programming']

// Authored teaching inputs (rows are [experiment_id, platform, experiment_name]). None of them is copied from a statement.
export const edgeExamples = {
  empty: [],
  single: [[1, 'Web', 'Sports']],
  sameCell: [[11, 'IOS', 'Reading'], [12, 'IOS', 'Reading'], [13, 'IOS', 'Reading']],
  everyCombo: [
    [41, 'Android', 'Reading'], [42, 'Android', 'Sports'], [43, 'Android', 'Programming'],
    [44, 'IOS', 'Reading'], [45, 'IOS', 'Sports'], [46, 'IOS', 'Programming'],
    [47, 'Web', 'Reading'], [48, 'Web', 'Sports'], [49, 'Web', 'Programming'],
  ],
  onePlatform: [[21, 'Android', 'Programming'], [22, 'Android', 'Programming'], [23, 'Android', 'Reading']],
  crossName: [[31, 'Web', 'Reading'], [32, 'IOS', 'Reading']],
}

// The nine [platform, name, count] rows that the query must return for any table.
export function countCells(rows) {
  const cells = []
  for (const platform of PLATFORMS) {
    for (const name of NAMES) {
      cells.push([platform, name, rows.filter(r => r[1] === platform && r[2] === name).length])
    }
  }
  return cells
}

const EDGE_TEXT = {
  'edge-empty': 'With no experiments, the left join keeps all nine combinations and every count is 0. The answer is nine zero rows, not an empty result. The grid shows this for the empty table.',
  'edge-single-row': 'One experiment fills exactly one combination with a count of 1. The other eight combinations still appear, each with 0. The example is one Web experiment named Sports.',
  'edge-same-cell': 'Several experiments in the same combination add up in that one cell. Here three IOS experiments are named Reading, so that cell counts 3. The other cells stay at 0.',
  'edge-every-combination': 'When every combination occurs exactly once, every cell counts 1. Nothing is missing, so the left join matches every combination. The grid is all ones.',
  'edge-one-platform': 'If only Android appears, the Web and IOS rows still exist with counts of 0. Android shows its own counts: two Programming and one Reading. The total is three.',
  'edge-same-name-two-platforms': 'The same experiment name on two platforms is two different combinations. Reading on Web and Reading on IOS each count 1 and never merge. Every other cell is 0.',
  'edge-unknown-category': 'The parser accepts only the three platforms and three names from the problem. A row with any other value stops the visualizer before the trace runs, so no count is produced.',
  'edge-duplicate-id': 'Each experiment_id must be a unique integer. A repeated id is rejected before counting, because the same experiment cannot be counted twice.',
  'cross-first': 'Before any experiment is read, the query makes the full grid of platforms and names. That grid is the list of rows the answer must contain. Experiments only fill in the cells afterward.',
  'left-join-keeps-empty': 'A left join keeps every row from the left side even when nothing matches. Combinations with no experiment therefore survive the join with an empty match, which is what makes their zero count possible.',
  'count-matched': 'Counting the matched experiment ids gives each cell its number. An empty match counts 0 rather than disappearing, so every cell in the grid has a value.',
  'filter-per-cell': 'For each of the nine combinations, filter the table for rows that match both platform and name, then take the length. This is easy to read and correct, though it scans the table nine times.',
  'conditional-sums': 'A single pass can add 1 to a cell for every row, using a case expression per combination. It is one scan of the table, but the code lists each combination explicitly.',
  'group-then-fill': 'Group the rows by platform and name, which yields only the combinations that occur. Then fill in 0 for each missing combination from the full grid. The result matches the left join approach.',
  'chosen-strategy': 'Build the full grid, left join the experiments onto it, then group and count. This keeps every combination without special cases, because the grid supplies the zeros.',
  'input-output': 'The input is a list of experiment rows: an id, a platform, and an experiment name. The output has one row for each platform and name combination, with the number of experiments in it.',
  'expected-answer': 'The answer always has nine rows, even when the input is empty. Each row shows the platform, the name, and the count, and a count of 0 is a valid answer.',
}

// Narration text for any non-implementation scene.
export function sceneText(id, fallback = id) {
  return EDGE_TEXT[id] ?? fallback
}

const PHASE_NOTE = {
  start: 'The grid is built from the category lists, not from the experiments.',
  join: 'The left join attaches only the matching experiments, and unmatched combinations stay empty.',
  group: 'Each empty group keeps a count of 0, so no combination is dropped.',
  done: 'The final output lists every combination once with its count.',
}

const IMPLEMENTATION = ['start', 'join', 'group', 'done']

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({
      title: scene.title,
      narration: `${step.message} ${PHASE_NOTE[scene.id]} This run has ${step.snapshot.rows.length} experiment row(s).`,
      step,
    }))
  }
  return [{ title: scene.title, narration: sceneText(scene.id, scene.title) }]
}
