import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Row', description: 'Find the row that holds the label.' },
    { id: 'climb', label: 'Climb', description: 'Move to the parent, undoing the zigzag in odd rows.' },
    { id: 'done', label: 'Complete', description: 'Report the path from the root.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with label from 1 to 1000000, for example {"label":14}',
  url: 'https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/',
  complexity: 'O(log label) time and space, one step per row.',
  question: "Return the labels on the path from the root to a node in a zigzag-labelled perfect binary tree.",
  approaches: [
    { name: "Mirrored row parent", intuition: "Each row reverses label order; mirror the position in its row, then move to the parent by halving.", time: "O(log label)", space: "O(log label)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"label":14}' },
    { label: 'Example 2', input: '{"label":26}' },
    { label: 'Root label 1', input: '{"label":1}' },
    { label: 'Right child of the root', input: '{"label":3}' },
    { label: 'Largest label', input: '{"label":1000000}' },
    { label: 'Long run: label 777777', input: '{"label":777777}' },
  ],
}

export default function ZigzagPath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Path from the root" length={step.path.length} valueAt={index => step.path[index]} active={step.path.length - 1} />
    <output aria-label="Current row">{`Row: ${step.row}`}</output>
  </>} renderReasoning={() => <>
    <p>In a zigzag tree, odd rows run right to left. Undoing that reversal turns each row into ordinary heap numbering, where the parent of label x is x divided by two.</p>
    <p>Each step climbs one row, converts the parent back to its zigzag label, and repeats until the root.</p>
  </>} />
}
