import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PrefixLineView from './PrefixLineView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Record prefix zero.' },
    { id: 'prefix', label: 'Prefix', description: 'Add the next value to the running sum.' },
    { id: 'band', label: 'Close band', description: 'Find earlier prefixes too close to the goal.' },
    { id: 'add', label: 'Count', description: 'Count the distant subarrays that end here.' },
    { id: 'insert', label: 'Insert', description: 'Keep the prefix list sorted for later steps.' },
    { id: 'done', label: 'Result', description: 'Return the count.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums, goal and k, e.g. {"nums":[1,-1,2,3],"goal":2,"k":1}',
  url: 'https://leetcode.com/problems/count-subarrays-with-distant-sums/',
  complexity: 'O(n^2) worst case in this sorted-list form, from list insertion; O(n log n) with a balanced structure. The visualization caps nums at 12 values; the official limit is 100000.',
  question: "Count subarrays whose sums land in a band near the goal, by subtracting the band from the total.",
  approaches: [
    { name: "Prefix sums with a sorted list", intuition: "Turn sums into prefix differences and count the band members with a sorted list.", time: "O(n^2) in this sorted-list form", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '{"nums":[1,-1,2,3,-2],"goal":2,"k":1}' },
    { label: 'Any sum counts', input: '{"nums":[4,1,3],"goal":3,"k":0}' },
    { label: "One value, no changes", input: "{\"nums\":[5],\"goal\":5,\"k\":0}" },
    { label: "Equal values", input: "{\"nums\":[2,2,2],\"goal\":2,\"k\":0}" },
    { label: "Extremes with large k", input: "{\"nums\":[-100,100,-100,100,-100,100,-100,100,-100,100,-100,100],\"goal\":-1000,\"k\":1000}" },
    { label: "Long run: twelve values", input: "{\"nums\":[-82,-7,-85,84,-63,-13,-67,-34,-94,94,52,-72],\"goal\":0,\"k\":12}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PrefixLineView run={run} step={step} />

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

export default function CountSubarraysWithDistantSums() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
