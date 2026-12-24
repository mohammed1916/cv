import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'search', label: 'Search range', description: 'Set the binary search range for k.' },
    { id: 'probe', label: 'Probe k', description: 'Count the operations for the middle k.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest valid k.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/',
  complexity: 'O(n log(max + n)) time. The visualization caps n at 12.',
  question: "Find the smallest k for which the total ceiling-division cost is at most k squared.",
  approaches: [
    { name: "Binary search on k", intuition: "The condition only gets easier as k grows, so binary search finds the smallest valid k.", time: "O(n log(max + n))", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[3,7,5]}' },
    { label: 'Example 2', input: '{"nums":[1]}' },
    { label: 'One value', input: '{"nums":[60]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5]}' },
    { label: 'Largest values alternate', input: '{"nums":[60,1,60,1,60,1,60,1,60,1,60,1]}' },
    { label: 'Long run: 12 values', input: '{"nums":[45,42,12,26,58,18,22,14,50,24,51,35]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    const k = step.k || 1
    return <IndexedSequence label="Operations per number" length={nums.length} valueAt={i => nums[i]} active={-1}
      roleAt={i => `needs ${Math.ceil(nums[i] / k)} at k = ${k}`} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumKToReduceArrayWithinLimit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Making a number non-positive by subtracting k takes ceil(x / k) operations. The condition holds for every k above some threshold, so binary search applies.</p>
  </>} />
}
