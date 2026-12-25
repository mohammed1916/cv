import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import ScatterView from './ScatterView'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Focus on the point that the path must contain.' },
    { id: 'visit', label: 'Explore', description: 'Look for points beyond this one in the chosen direction.' },
    { id: 'reuse', label: 'Memo hit', description: 'Reuse the chain length already stored for this point.' },
    { id: 'store', label: 'Store', description: 'Save the longest chain for this point and direction.' },
    { id: 'done', label: 'Complete', description: 'Join the two chains through the chosen point.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with coordinates (1 to 10 distinct [x, y] points) and k',
  url: 'https://leetcode.com/problems/length-of-the-longest-increasing-path/',
  complexity: 'O(n^2) time for the two memoized searches over n points. The visualization caps input at 10 points.',
  question: "Find the length of the longest increasing path through a set of points, where each step moves to a point that is larger in both coordinates.",
  approaches: [
    { name: "Memoised search from each point", intuition: "From each point, search for the longest path with memoisation, then take the largest result.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Invented staircase', input: '{"coordinates":[[1,4],[3,1],[6,2],[2,6],[8,8],[5,5]],"k":5}' },
    { label: 'Invented pair', input: '{"coordinates":[[2,1],[7,0],[5,6]],"k":1}' },
    { label: 'Single point', input: '{"coordinates":[[5,5]],"k":0}' },
    { label: 'Equal distances tie', input: '{"coordinates":[[0,0],[3,4],[4,3]],"k":0}' },
    { label: 'Corners and centre', input: '{"coordinates":[[0,0],[100,100],[100,0],[0,100],[50,50]],"k":4}' },
    { label: 'Long run: ten generated points', input: '{"coordinates":[[49,85],[64,93],[64,76],[5,33],[26,53],[73,66],[27,21],[32,31],[44,45],[55,71]],"k":9}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { coordinates, k } = run.input
    const values = new Map(step.memo.map(e => [e.index, e]))
    return <>
      <ScatterView run={run} step={step} />
      <table aria-label="Points">
        <thead><tr><th>Index</th><th>Point</th><th>Rising</th><th>Falling</th></tr></thead>
        <tbody>{coordinates.map((p, i) => {
          const row = values.get(i)
          return <tr key={i} className={`${i === k ? 'is-kth ' : ''}${step.index === i ? 'is-active' : ''}`.trim()}>
            <td>{i}{i === k ? ' (required)' : ''}</td><td>({p[0]}, {p[1]})</td>
            <td>{row?.rising ?? '-'}</td><td>{row?.falling ?? '-'}</td>
          </tr>
        })}</tbody>
      </table>
      <output aria-label="Current step">{step.message}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestIncreasingPath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A path is strictly increasing in both coordinates, so the path through a fixed point splits into a chain rising from it and a chain falling into it.</p>
    <p>Each direction is memoized per point. Adding the two chains and subtracting one counts the required point once.</p>
  </>} />
}
