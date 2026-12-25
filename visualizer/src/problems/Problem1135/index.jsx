import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with cities and roads [a, b, cost] (JSON)',
  intuition: 'We do this step and repeat it for each road, cheapest first, until every city is connected or the roads run out.',
  url: 'https://leetcode.com/problems/connecting-cities-with-minimum-cost/',
  complexity: 'O(m log m) time to sort m roads, plus near-constant union-find work per road. The visualization caps the input at 8 cities and 20 roads.',
  question: "Choose roads that connect all cities at the smallest total cost.",
  approaches: [
    { name: "Kruskal with union-find", intuition: "Sort roads by cost and add each road that joins two separate components.", time: "O(m log m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Triangle', input: '{"cities":3,"roads":[[1,2,4],[2,3,2],[1,3,9]]}' },
    { label: 'Unreachable city', input: '{"cities":4,"roads":[[1,2,3],[3,4,4]]}' },
    { label: 'Single city', input: '{"cities":1,"roads":[]}' },
    { label: 'Two cities one road', input: '{"cities":2,"roads":[[1,2,5]]}' },
    { label: 'Equal costs', input: '{"cities":3,"roads":[[1,2,7],[2,3,7],[1,3,7]]}' },
    { label: 'Zero cost roads', input: '{"cities":3,"roads":[[1,2,0],[2,3,0]]}' },
    { label: 'Long run: 8 cities, 14 roads', input: '{"cities":8,"roads":[[6,7,970],[6,5,462],[1,8,537],[7,1,900],[1,4,920],[6,2,262],[1,6,143],[5,7,287],[3,4,338],[2,3,198],[4,6,741],[5,8,405],[8,4,477],[3,6,808]]}' },
  ],
}

export default function ConnectingCities() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const { cities, roads } = run.input
    const { parent, joined, total, current } = step.snapshot
    const rootOf = c => { let x = c; while (parent[x - 1] !== x) x = parent[x - 1]; return x }
    const tags = Object.fromEntries(Array.from({ length: cities }, (_, i) => [i, `group ${rootOf(i + 1)}`]))
    const built = new Set(joined.flat())
    return <>
      <GraphTraversalView title="Road network (Kruskal)" n={cities}
        edges={roads.map(([a, b]) => [a - 1, b - 1])}
        labels={Array.from({ length: cities }, (_, i) => `City ${i + 1}`)}
        current={current ? current[0] - 1 : null} neighbour={current ? current[1] - 1 : null}
        done={[...built].map(c => c - 1)} tags={tags} showFrontier={false} />
      <p>{joined.length ? `Built roads: ${joined.map(([a, b]) => `${a}-${b}`).join(', ')}` : 'No roads built yet.'}</p>
      <output aria-label="Total cost">{`Total cost ${total}`}</output>
    </>
  }} renderReasoning={({ step }) => <>
    <p><strong>Cheapest first:</strong> the cheapest road that joins two separate groups is always safe to build.</p>
    <p><strong>Skip loops:</strong> a road whose ends are already connected would only add cost, so it is skipped.</p>
  </>} />
}
