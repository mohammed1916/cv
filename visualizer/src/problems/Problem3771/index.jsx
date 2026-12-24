import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start room', description: 'Begin with full health at this room.' },
    { id: 'point', label: 'Point', description: 'Health after the room meets its requirement.' },
    { id: 'miss', label: 'No point', description: 'Health after the room is below its requirement.' },
    { id: 'sum', label: 'Add score', description: 'Add this start’s points to the total.' },
    { id: 'done', label: 'Result', description: 'The total over all starting rooms.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with hp, damage and requirement (equal-length lists)',
  url: 'https://leetcode.com/problems/total-score-of-dungeon-runs/',
  complexity: 'O(n^2) time with O(1) extra space for the simulation shown. A prefix-sum and Fenwick approach can be faster for large n.',
  question: "Sum the points from every starting room of a dungeon run, where health changes as rooms are entered.",
  approaches: [
    { name: "Simulate each starting room", intuition: "Walk the rooms from each start, updating health and scoring a point when the requirement is met.", time: "O(n^2)", space: "O(1)" },
    { name: "Prefix sums with a Fenwick tree", intuition: "Turn each start into a threshold count over prefix values.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"hp":10,"damage":[2,3,4],"requirement":[5,4,1]}' },
    { label: 'One room', input: '{"hp":3,"damage":[5],"requirement":[1]}' },
    { label: "One room, exact fit", input: "{\"hp\":1,\"damage\":[1],\"requirement\":[1]}" },
    { label: "Equal rooms", input: "{\"hp\":5,\"damage\":[2,2,2],\"requirement\":[2,2,2]}" },
    { label: "Largest values at the limit", input: "{\"hp\":100,\"damage\":[100,1,100,1,100,1,100,1,100,1],\"requirement\":[100,100,100,100,100,100,100,100,100,100]}" },
    { label: "Long run: 10 rooms", input: "{\"hp\":100,\"damage\":[81,71,36,45,19,30,23,38,97,7],\"requirement\":[4,88,5,19,38,94,45,41,65,65]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="damage" length={run.input.damage.length} valueAt={i => run.input.damage[i]} active={step.at >= 0 ? step.at : step.start}
      roleAt={i => (step.start >= 0 && i >= step.start ? 'window' : '')} />
    <output aria-label="Dungeon run state">{`start room ${step.start >= 0 ? step.start + 1 : '-'}, health ${step.health ?? '-'}, score ${step.score ?? '-'}, total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TotalScoreOfDungeonRuns() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each starting room is a separate run, so the simulation restarts health at hp and walks forward through the rooms that follow.</p>
    <p>A room earns a point only when the health left after its damage is still at least its requirement. Health can go negative, and the run continues anyway.</p>
  </>} />
}
