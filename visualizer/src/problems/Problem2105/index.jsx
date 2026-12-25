import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2105',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with plants, capacityA and capacityB',
  url: 'https://leetcode.com/problems/watering-plants-ii/',
  complexity: 'O(n) time with two pointers and O(1) extra space.',
  question: "Alice and Bob start at opposite ends of a row of plants, water them on their way, and refill when a can runs short; count the refills.",
  approaches: [
    { name: "Two pointers from both ends", intuition: "Walk Alice rightward and Bob leftward, refilling whenever the water in hand is too little, and when they meet let the fuller can water the plant.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single plant', input: '{"plants":[4],"capacityA":4,"capacityB":4}' },
    { label: 'Exact empties', input: '{"plants":[2,2,2,2],"capacityA":4,"capacityB":4}' },
    { label: 'Middle uses fuller can', input: '{"plants":[2,3,2],"capacityA":5,"capacityB":3}' },
    { label: 'Odd middle refill', input: '{"plants":[2,5,2],"capacityA":5,"capacityB":5}' },
    { label: 'Both refill', input: '{"plants":[3,3,3,3],"capacityA":3,"capacityB":3}' },
    { label: 'Long run', input: '{"plants":[10,28,8,18,49,17,11,10,10,35,9,40,5,14,6,42,23,48,1,28,44,43,24,30,50,31,3,33,15,41,21,41,18,9,4,32,4,7,25,10],"capacityA":50,"capacityB":100}' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Plants (Alice from the left, Bob from the right)" length={run.input.plants.length} valueAt={i => run.input.plants[i]} active={step.l} roleAt={i => step.marks[i] ?? ''} />
          <RecordStateTable label="Water and refills" columns={['who', 'water', 'refills']} rows={[{ who: 'Alice', water: step.a, refills: step.count }, { who: 'Bob', water: step.b, refills: step.count }]} />
        </>
      )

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

export default function Problem2105Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Walk Alice rightward and Bob leftward, refilling whenever the water in hand is too little, and when they meet let the fuller can water the plant."}</p>}
    />
  );
}
