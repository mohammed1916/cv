import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import FrequencyWindowView from './FrequencyWindowView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3960,
  phases: [
    { id: 'start', label: 'Start', description: 'No balanced subarray is recorded yet.' },
    { id: 'start-index', label: 'Start index', description: 'Begin a window at this index.' },
    { id: 'extend', label: 'Extend', description: 'Add the next value and read the frequency levels.' },
    { id: 'record', label: 'Record', description: 'The window qualifies and may set a new best.' },
    { id: 'done', label: 'Result', description: 'Report the longest qualifying length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of integers (e.g. [1,1,2,2,2])',
  url: 'https://leetcode.com/problems/frequency-balance-subarray/',
  complexity: 'O(n^2) for the visual scan. The frequency check is O(distinct values) per window.',
  question: "Find the longest subarray that either repeats one value, or whose distinct values come in exactly two frequency levels, one double the other.",
  approaches: [
    { name: "Window frequency check", intuition: "Check each window and test its frequency pattern.", time: "O(n^2)", space: "O(distinct values)" },
  ],
  examples: [
    { label: 'Levels one and two', input: '[1,1,2,2,2]' },
    { label: 'Single value', input: '[7,7,7,3]' },
    { label: 'Single value', input: '[5]' },
    { label: 'Equal counts tie', input: '[4,4,9,9]' },
    { label: 'Largest values', input: '[1000000000,1000000000,1,1000000000]' },
    { label: 'Long run: 12 items', input: '[3,7,3,3,11,7,7,3,11,7,11,3]' },
  ],
}

const renderTrace = ({ run, step }) => <FrequencyWindowView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function FrequencyBalanceSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ run, step }) => (
    <p>{step.message} {run ? `Longest qualifying length: ${run.result}.` : ''}</p>
  )} />
}
