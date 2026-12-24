import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1638',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with strings s and t (lowercase letters)',
  url: 'https://leetcode.com/problems/count-substrings-that-differ-by-one-character/',
  question: 'Count substring pairs of equal length, one from s and one from t, that differ in exactly one position.',
  intuition: 'Fix a start in each string and grow both substrings together. Track the mismatches, count the pairs with exactly one, and stop once a second mismatch appears.',
  approaches: [
    { name: 'Expand from each start pair', intuition: 'Pick each start pair, extend both substrings together, and stop after the second mismatch.', time: 'O(n * m * min(n, m))', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <View run={run} step={step} />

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

export default function Problem1638Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Each pair of start positions i and j defines a family of substrings, one per length.</p>
      <p>Growing the length keeps the number of mismatches or increases it. Stop once it passes one mismatch.</p>
      <p><strong>Edge notes:</strong> identical strings have no one-difference pair, and single letters differ in exactly one place only when they are unequal.</p>
    </>}
  />
}
