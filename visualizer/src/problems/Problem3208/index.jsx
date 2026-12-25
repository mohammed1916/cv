import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at tile 0 with a run of one tile.' },
    { id: 'scan', label: 'Scan', description: 'Move around the circle and extend or reset the alternating run.' },
    { id: 'count', label: 'Count', description: 'A run of at least k tiles is one alternating group.' },
    { id: 'done', label: 'Complete', description: 'Report the number of groups.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with colors (0 and 1 values in a circle, up to 40) and k, for example {"colors":[0,1,0,1,0],"k":3}',
  url: 'https://leetcode.com/problems/alternating-groups-ii/',
  complexity: 'O(n + k) time by reading the circle once around, with the run kept as a single number. The visualization caps colors at 40 entries.',
  question: "Count alternating groups of length k on a circle of coloured tiles.",
  approaches: [
    { name: "Run count on the circle", intuition: "Read the circle once around plus k minus two extra tiles so every wrapping block becomes an ordinary run.", time: "O(n + k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: seven tiles, k 4', input: '{"colors":[1,1,0,1,1,0,0],"k":4}' },
    { label: 'Eight colors, k four', input: '{"colors":[1,0,1,1,0,1,0,0],"k":4}' },
    { label: 'Smallest array', input: '{"colors":[0,0,0],"k":3}' },
    { label: 'All ones with k four', input: '{"colors":[1,1,1,1],"k":4}' },
    { label: 'Largest k equals length', input: '{"colors":[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],"k":40}' },
    { label: 'Long run: 40 entries, k 12', input: '{"colors":[0,1,0,1,0,0,1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,0,0,0,1,0,0,1,1,1,1,1,0,0,1,0,0,1,0],"k":12}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Tiles (circular)" length={run.input.colors.length} valueAt={index => run.input.colors[index]} active={step.at}
      roleAt={index => (step.members.includes(index) ? 'group' : '')} />
    <output aria-label="Alternating run">{`Current run: ${step.run} of ${run.input.k} needed. Groups counted: ${step.count}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AlternatingGroups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A group is a block of k neighbouring tiles on the circle in which each neighbouring pair differs.</p>
    <p>Walking one lap plus k-2 extra tiles lets every block that wraps past the last tile be seen as an ordinary run.</p>
  </>} />
}
