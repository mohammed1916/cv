import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no values held.' },
    { id: 'add', label: 'Add', description: 'Move a value up one count.' },
    { id: 'deleteOne', label: 'Delete one', description: 'Move a held value down one count.' },
    { id: 'hasFrequency', label: 'Query', description: 'Ask whether any value has exactly this count.' },
    { id: 'done', label: 'Complete', description: 'All commands have been answered.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of [op, value] commands (op: add, deleteOne or hasFrequency; values 1 to 5)',
  url: 'https://leetcode.com/problems/frequency-tracker/',
  complexity: 'O(1) per operation with a count map and a count-of-counts map. The visualization caps input at 12 commands.',
  question: "Design a frequency tracker that adds and removes values and reports whether any value occurs a given number of times.",
  approaches: [
    { name: "Two maps", intuition: "Keep count per value and the number of values with each count, so checks are constant time.", time: "O(1)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '[["add",3],["add",3],["hasFrequency",2],["hasFrequency",1],["deleteOne",3],["hasFrequency",2]]' },
    { label: 'Absent delete', input: '[["deleteOne",4],["hasFrequency",1]]' },
    { label: 'Single add', input: '[["add",1],["hasFrequency",1]]' },
    { label: 'Equal values', input: '[["add",2],["add",2],["hasFrequency",2],["deleteOne",2],["hasFrequency",2]]' },
    { label: 'Largest value 5, 12 commands', input: '[["add",5],["add",5],["add",5],["hasFrequency",3],["deleteOne",5],["hasFrequency",2],["deleteOne",5],["deleteOne",5],["hasFrequency",1],["add",1],["hasFrequency",1],["deleteOne",1]]' },
    { label: 'Long run: 12 commands', input: '[["add",3],["deleteOne",5],["hasFrequency",2],["add",5],["deleteOne",1],["hasFrequency",4],["add",1],["deleteOne",3],["deleteOne",1],["add",3],["add",1],["hasFrequency",2]]' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="commands" length={run.input.length} valueAt={i => run.input[i][0]} active={step.index ?? -1}
      roleAt={i => (i < step.index ? 'done' : '')} />
    <p aria-label="Counts">{`Counts: ${Object.entries(step.counts ?? {}).map(([v, c]) => `${v} x${c}`).join(', ') || '(none)'}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FrequencyTracker() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Two tables answer every command in constant time: one maps each value to its count, and one maps each count to how many values have it.</p>
    <p>A query asks whether the count-of-counts table has any entry for the requested frequency.</p>
  </>} />
}
