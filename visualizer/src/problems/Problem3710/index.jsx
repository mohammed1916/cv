import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Candidates', description: 'List the distinct pairwise Manhattan distances.' },
    { id: 'probe', label: 'Probe', description: 'Test whether a candidate factor can be achieved.' },
    { id: 'done', label: 'Result', description: 'Report the largest factor that passes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with points (2 to 8 integer [x, y] pairs)',
  url: 'https://leetcode.com/problems/maximum-partition-factor/',
  complexity: 'Binary search over distinct distances with a bipartiteness check per probe. The visualization caps the point count at 8.',
  question: "Find the largest partition factor, the minimum distance between two groups of points, over all splits.",
  approaches: [
    { name: "Binary search with bipartite check", intuition: "Binary search the distance and check whether the points can be split into two groups.", time: "O(n^2 log n)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Four points', input: '{"points":[[0,0],[3,1],[1,4],[4,4]]}' },
    { label: 'Three points', input: '{"points":[[1,1],[1,4],[7,2]]}' },
    { label: 'Two points', input: '{"points":[[0,0],[5,5]]}' },
    { label: 'Collinear points', input: '{"points":[[0,0],[1,1],[2,2]]}' },
    { label: 'Extreme coordinates', input: '{"points":[[100,100],[-100,-100],[100,-100]]}' },
    { label: 'Long run: 8 points', input: '{"points":[[-48,-39],[-74,-6],[89,1],[-63,-53],[-40,-63],[38,-87],[53,66],[2,50]]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Points" length={step.points.length} valueAt={i => `${step.points[i][0]},${step.points[i][1]}`}
      active={-1} roleAt={i => (step.colors ? (step.colors[i] === 0 ? 'group A' : 'group B') : '')} />
    <output aria-label="Partition status">{step.probe === null
      ? `${step.candidates.length} candidate factors`
      : `factor ${step.probe}: ${step.ok === false ? 'two groups are impossible' : step.phase === 'done' ? 'maximum found' : 'two groups are possible'}`}</output>
  </>

const renderReasoning = () => <>
    <p>A split with factor at least d is exactly a split where every pair closer than d goes across the two groups. That is a two-coloring of the closeness graph, so each probe is a bipartiteness test.</p>
    <p>The best factor is a pairwise distance, and a larger candidate can only be harder to achieve, so binary search finds the largest candidate that still passes.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumPartitionFactor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
