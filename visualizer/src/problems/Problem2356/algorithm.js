// Groups assignment rows by teacher and counts the distinct subjects in each group.
// Reading: each row is [teacher_id, subject_id, dept_id]. A repeated (teacher, subject) pair must count once,
// so every teacher keeps a set of subjects and the answer is the set size.

export const code = [
  { line: 1, text: 'create an empty group for each teacher_id' },
  { line: 2, text: 'for each row of Teacher' },
  { line: 3, text: '  add subject_id to the set of its teacher_id' },
  { line: 4, text: 'for each teacher group' },
  { line: 5, text: '  report teacher_id and the size of its set' },
]

export const python = `def unique_subjects(Teacher):
    groups = {}
    for teacher_id, subject_id, dept_id in Teacher:
        groups.setdefault(teacher_id, set()).add(subject_id)
    return [[t, len(subjects)] for t, subjects in sorted(groups.items())]
`

const PY = { start: 2, row: 4, report: 5 }

export function parseInput(text) {
  const input = JSON.parse(text)
  const rows = input?.Teacher
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 12) throw new Error('Teacher is a list of 1 to 12 [teacher_id, subject_id, dept_id] rows.')
  if (!rows.every(r => Array.isArray(r) && r.length === 3 && r.every(Number.isInteger) && r.every(x => x >= 1 && x <= 99))) {
    throw new Error('Each row is three integers from 1 to 99.')
  }
  return { Teacher: rows }
}

export function buildTrace({ Teacher }) {
  const groups = new Map()
  const snapshot = () => [...groups.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([teacher, set]) => ({ teacher, subjects: [...set].sort((a, b) => a - b) }))
  const frames = []
  frames.push({
    phase: 'start', activeLine: 1, pythonLine: PY.start, row: -1, groups: snapshot(), compare: null,
    why: 'Each teacher needs a bucket that remembers which subjects it has already seen.',
    message: 'No teachers are grouped yet.',
  })
  Teacher.forEach((row, index) => {
    const [teacher, subject] = row
    const before = groups.has(teacher) ? groups.get(teacher).size : 0
    if (!groups.has(teacher)) groups.set(teacher, new Set())
    const set = groups.get(teacher)
    set.add(subject)
    const after = set.size
    const repeat = after === before
    frames.push({
      phase: 'add', activeLine: 3, pythonLine: PY.row, row: index, groups: snapshot(),
      why: repeat
        ? 'The set already holds this subject, so adding it changes nothing. That is how duplicates vanish.'
        : 'The subject is new for this teacher, so the set grows by one.',
      compare: {
        left: { label: 'Set size after adding', value: after },
        right: { label: 'Set size before', value: before },
        op: '=',
        verdict: repeat ? 'Equal, so this row is a duplicate and adds nothing.' : null,
      },
      message: `Row ${index + 1}: teacher ${teacher} teaches subject ${subject}.${repeat ? ' Already counted.' : ' New subject.'}`,
    })
  })
  const result = [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([t, set]) => [t, set.size])
  frames.push({
    phase: 'report', activeLine: 5, pythonLine: PY.report, row: -1, groups: snapshot(), compare: null,
    why: 'The size of each set is the number of distinct subjects for that teacher.',
    message: 'Each group reports the size of its subject set.',
  })
  frames.push({
    phase: 'done', activeLine: 5, pythonLine: PY.report, row: -1, groups: snapshot(), compare: null,
    why: 'Reporting every teacher in order gives the final table.',
    message: `Result: ${result.map(([t, c]) => `teacher ${t} has ${c}`).join(', ')}.`,
  })
  return { input: { Teacher }, result, frames }
}
