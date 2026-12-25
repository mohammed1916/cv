import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm'

import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON string of 0 and 1 characters (e.g. "10010")',
  url: 'https://leetcode.com/problems/maximum-score-after-splitting-a-string/',
  complexity: 'O(n) time and O(1) extra space: one pass moves the cut and keeps two running counts.',
  question: "Split a binary string to maximize zeros on the left plus ones on the right.",
  approaches: [
    { name: "Prefix counts", intuition: "Walk the cut and keep a running count of zeros on the left and ones on the right.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '"0110"' },
    { label: 'All ones', input: '"111"' },
    { label: 'All zeros', input: '"00000"' },
    { label: 'Two characters', input: '"01"' },
    { label: 'Answer is zero', input: '"10"' },
    { label: 'Empty left part is not allowed', input: '"1100"' },
  ],
}

function SplitScene({ run, step }) {
  const snap = step.snapshot
  const { input } = run
  return <>
    <IndexedSequence label="Binary string" length={input.length} valueAt={i => input[i]} active={snap.current}
      roleAt={i => (snap.current < 0 ? '' : i <= snap.current ? 'left' : 'right')} />
    <RecordStateTable label="Scores for each split" columns={['split after', 'zeros left', 'ones right', 'score']}
      activeRow={snap.current}
      rows={input.slice(0, -1).map((_, i) => {
        const zl = input.slice(0, i + 1).split('').filter(c => c === '0').length
        const or = input.slice(i + 1).split('').filter(c => c === '1').length
        return { 'split after': `position ${i}`, 'zeros left': zl, 'ones right': or, score: zl + or }
      }).slice(0, Math.max(0, snap.current + 1))} />
    <p>Left zeros: {snap.zerosLeft} · right ones: {snap.onesRight} · best: {snap.best}{snap.score !== null ? ` · this split: ${snap.score}` : ''}</p>
  </>
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => <SplitScene run={run} step={run.frames.at(-1)} />,
}

export default function SplitScore() {
  return (
    <GuidedProblemWorkspace
      edgeCases={edgeCases}
      definition={definition}
      renderOverview={() => <OverviewVisual />}
      renderVisual={({ run, step }) => <SplitScene run={run} step={step} />}
      renderReasoning={({ step }) => <>
        <p>{phases.find(p => p.id === step.phase)?.description}</p>
        <p>The cut moves one character at a time. Zeros on the left only grow as the cut moves right and ones on the right only shrink, so two running counts give every score in one pass. The final character must stay on the right side.</p>
      </>}
    />
  )
}
