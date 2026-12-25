import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyguide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1916',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON prevRoom array, prevRoom[0] = -1 (e.g. [-1,0,0,2])',
  url: 'https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/',
  complexity: 'O(n) time for the subtree sizes and O(n log MOD) for the modular inverses. The visualization caps n at 12.',
  question: "Count the number of orders in which rooms of an ant colony can be built when each room needs its parent built first.",
  approaches: [
    { name: "Tree DP with subtree sizes", intuition: "Multiply factorial-style counts by inverse subtree sizes, combining children bottom-up.", time: "O(n log MOD)", space: "O(n)" },
  ],
  examples: [
    { label: 'Small fork', input: '[-1,0,0,2]' },
    { label: 'Two siblings under the root', input: '[-1,0,0]' },
    { label: 'Chain from the root', input: '[-1,0,1,2]' },
    { label: 'Parent listed after its child', input: '[-1,3,3,0]' },
    { label: 'Balanced tree of seven rooms', input: '[-1,0,0,1,1,2,2]' },
    { label: 'Long run: twelve rooms', input: '[-1,0,0,0,1,1,2,2,3,3,4,5]' },
  ],
}

export default function Problem1916Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
      const roles = {}
      if (step.room !== null && step.room >= 0) roles[step.room] = 'focus'
      return <>
        <RootedTreeDiagram root={run.tree} roles={roles} title="Rooms as a tree (room numbers in the circles)" />
        <table aria-label="Prerequisite map" style={{ borderCollapse: 'collapse' }}>
          <thead><tr><th>Room</th><th>Prerequisite</th><th>Subtree size</th></tr></thead>
          <tbody>{step.map.map(({ room, prereq }) => <tr key={room} style={{ background: step.room === room ? 'color-mix(in srgb, var(--primary) 18%, transparent)' : 'transparent' }}>
            <td>{room}</td><td>{prereq < 0 ? 'none (start)' : prereq}</td><td>{step.size[room]}</td>
          </tr>)}</tbody>
        </table>
        {step.factor !== null && <p>Dividing by {step.factor}.</p>}
        {step.result !== null && <output aria-label="Build orders">Build orders (mod 1000000007): {step.result}</output>}
      </>
    }}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
