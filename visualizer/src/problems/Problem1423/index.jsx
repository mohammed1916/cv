import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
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
  inputLabel: 'JSON object with "cards" and "k" (e.g. {"cards": [3, 1, 6, 8, 2, 9], "k": 3})',
  url: 'https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/',
  complexity: 'O(k) time and O(1) extra space: the window of left and right cards is updated by one swap per step.',
  question: "Take k cards from either end of a row to maximize the total points.",
  approaches: [
    { name: "Sliding window of the middle", intuition: "Taking k from the ends is the same as leaving one window in the middle.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Teaching deck', input: '{"cards": [4, 9, 2, 7, 5, 1], "k": 3}' },
    { label: 'One card', input: '{"cards": [7], "k": 1}' },
    { label: 'Take every card', input: '{"cards": [2, 6, 3], "k": 3}' },
    { label: 'Negative values', input: '{"cards": [-4, -1, -7, -2], "k": 2}' },
    { label: 'Many equal values', input: '{"cards": [4, 4, 4, 4, 4, 4], "k": 4}' },
    { label: 'Longer deck', input: '{"cards": [12, 3, 18, 7, 25, 9, 4, 31, 6, 15, 2, 22], "k": 5}' },
  ],
}

function CardsScene({ run, step }) {
  const { cards } = run.input
  const snap = step.snapshot
  const n = cards.length
  const k = run.input.k
  // The left pointer marks the rightmost card currently taken from the left; the right pointer marks the newest card taken from the right.
  const role = i => {
    if (i === snap.added) return 'r'
    if (i === snap.removed) return 'l'
    if (i < snap.leftCount || i >= n - snap.rightCount) return 'window'
    return ''
  }
  return <>
    <IndexedSequence label="Cards in a row" length={n} valueAt={i => cards[i]} active={snap.added >= 0 ? snap.added : -1}
      roleAt={role} />
    <p>Cards taken: {k}. The left pointer is on card {snap.removed >= 0 ? snap.removed : k - 1} and the right pointer is on card {snap.added >= 0 ? snap.added : n - 1}.</p>
    <p>Taken from left: {snap.leftCount} · from right: {snap.rightCount} · total: {snap.total} · best: {snap.best}</p>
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
  renderVisual: (item, run) => <CardsScene run={run} step={run.frames.at(-1)} />,
}

export default function CardPoints() {
  return (
    <GuidedProblemWorkspace
      edgeCases={edgeCases}
      definition={definition}
      renderOverview={() => <OverviewVisual />}
      renderVisual={({ run, step }) => <CardsScene run={run} step={step} />}
      renderReasoning={({ step }) => <>
        <p>{phases.find(p => p.id === step.phase)?.description}</p>
        <p>The k cards taken from the two ends leave one contiguous block in the middle of length n minus k. Making that block's sum as small as possible makes the taken total as large as possible, so a fixed-size sliding window finds the answer.</p>
      </>}
    />
  )
}
