import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import WarehouseBarsView from './WarehouseBarsView'
import { buildTrace, parseInput, code, python, phases, examples } from './algorithm'

const definition = {
  question: "Put as many boxes as possible into a warehouse of varying heights.",
  approaches: [
    { name: "Sort and greedy fill", intuition: "Sort the boxes and the room heights, then place the smallest boxes first in the rooms that fit.", time: "O(n log n)", space: "O(n)" },
  ],
  number: '1564', phases, parse: parseInput, build: buildTrace, code, python, examples,
  inputLabel: 'Object with boxes and warehouse (JSON)',
  url: 'https://leetcode.com/problems/put-boxes-into-the-warehouse-i/',
  complexity: 'O(n log n) time for the sorts, and O(n) extra space for the capacities.',
}

const renderVisualStep = ({ run, step }) => {
    const s = step.snapshot
    return <>
      <WarehouseBarsView warehouse={run.input.warehouse} effective={s.caps} room={s.room ?? -1}
        sortedBoxes={[...run.input.boxes].sort((a, b) => a - b)} placed={s.count ?? 0} box={s.box} />
      <IndexedSequence label="Room capacities (from the entrance)" length={s.caps.length}
        valueAt={i => s.caps[i]} active={s.room ?? -1} roleAt={i => (i === s.room ? 'l' : '')} />
      <StackLane title="Boxes placed" items={[String(s.count ?? 0)]} note={s.box !== undefined ? `next box ${s.box}` : undefined} />
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function WarehouseOneVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p><strong>Two pointers:</strong> the smallest unplaced box is matched with the first room whose capacity can hold it; both pointers only move forward.</p>
    <p>{step.message}</p>
  </>} />
}
