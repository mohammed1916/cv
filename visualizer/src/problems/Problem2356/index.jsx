import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem2356Scene from './Problem2356Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Groups', description: 'Start with no teacher buckets.', why: 'Each teacher needs a bucket that remembers which subjects it has already seen.' },
    { id: 'add', label: 'Add rows', description: 'Put each subject in its teacher set.', why: 'A set ignores repeats, so duplicates are counted once.' },
    { id: 'report', label: 'Report', description: 'Count each set.', why: 'The set size is the distinct count.' },
    { id: 'done', label: 'Result', description: 'The answer table.', why: 'Reporting in teacher order gives the final table.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with Teacher: list of [teacher_id, subject_id, dept_id] rows',
  url: 'https://leetcode.com/problems/number-of-unique-subjects-taught-by-each-teacher/',
  complexity: 'One pass over the rows with a set per teacher, so O(n) time and O(n) space.',
  question: 'From teacher assignment rows, count how many different subjects each teacher covers.',
  approaches: [
    { name: 'Group with distinct count', intuition: 'Bucket rows by teacher and count the distinct subjects in each bucket.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Repeats per teacher', input: '{"Teacher":[[7,3,2],[7,5,2],[7,3,6],[8,4,1],[8,9,1],[9,2,5],[9,2,5]]}' },
    { label: 'Single row', input: '{"Teacher":[[1,1,1]]}' },
  ],
}

export default function Problem2356Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ run, step }) => <Problem2356Scene run={run} step={step} />}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>{step.why}</p>
    </>} />
}
