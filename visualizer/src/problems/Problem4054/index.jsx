import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ShadowSkylineView from './ShadowSkylineView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '4054',
  phases: [
    { id: 'start', label: 'Start', description: 'No pairs counted yet.' },
    { id: 'anchor', label: 'Anchor', description: 'Pick a left element and scan right.' },
    { id: 'pair', label: 'Pair', description: 'A later value is larger and nothing passed is smaller.' },
    { id: 'scan', label: 'Scan', description: 'This later value does not form a pair.' },
    { id: 'block', label: 'Blocker', description: 'Track the smallest value passed so far.' },
    { id: 'stop', label: 'Stop', description: 'A smaller value ends this anchor.' },
    { id: 'done', label: 'Result', description: 'Report the pair count.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of integers, e.g. [3, 1, 4, 1, 5]',
  url: 'https://leetcode.com/problems/count-shadow-pairs-i/description/',
  complexity: 'O(n^2) time and O(1) extra space in this scan. The visualization caps the array at 16 values; the official limit is 100000.',
  question: "Count the rising index pairs whose middle values all stay at or above the left value.",
  approaches: [
    { name: "Pairwise scan", intuition: "Check each rising pair for a blocking smaller middle value.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Smaller value blocks', input: '[2, 1, 3]' },
    { label: 'Equal values pass', input: '[3, 5, 3, 7]' },
    { label: "Three values", input: "[1,2,3]" },
    { label: "Equal values", input: "[4,4,4]" },
    { label: "Largest values", input: "[1000000000,1,1000000000]" },
    { label: "Long run: 16 values", input: "[91125553,721548828,883461957,592117264,92415785,2334984,711991175,526005710,821594736,199478500,26658258,820769390,359180113,983212255,638757903,482688858]" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ShadowSkylineView run={run} step={step} />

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

export default function CountShadowPairsIVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Final count: ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
