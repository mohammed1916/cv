import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1964',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of obstacle heights (e.g. [5,2,6,3,7])',
  url: 'https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/',
  complexity: 'O(n log n) time: one binary search per obstacle over the tails list.',
  question: "For each position, find the longest chain of non-decreasing obstacle heights ending there.",
  approaches: [
    { name: "Patience sorting tails", intuition: "Keep the smallest tail of each length and replace the first tail taller than the current obstacle with binary search.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Dip and rise', input: '[5,2,6,3,7]' },
    { label: 'Mixed', input: '[5,1,5,5,1]' },
    { label: 'Single obstacle', input: '[1]' },
    { label: 'Equal heights', input: '[3,3,3]' },
    { label: 'Long run: fourteen heights', input: '[694,491,116,921,290,919,496,669,686,811,452,161,274,975]' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <IndexedSequence label="Obstacles" length={run.input.obstacles.length} valueAt={i => run.input.obstacles[i]} active={step.i} roleAt={i => (i === step.i ? 'l' : '')} />
      <IndexedSequence label="Tails (smallest last height for each course length)" length={Math.max(1, step.tails.length)} valueAt={i => step.tails[i] ?? '·'} active={step.pos ?? -1} roleAt={i => (i === step.pos ? 'window' : '')} />
      <IndexedSequence label="Longest course ending here" length={step.ans.length || 1} valueAt={i => step.ans[i] ?? '·'} active={step.i} roleAt={i => (i === step.i ? 'written' : '')} />
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1964Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
