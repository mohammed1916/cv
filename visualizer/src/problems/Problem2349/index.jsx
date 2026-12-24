import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HashMapView from '../../components/shared/HashMapView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty tables', description: 'Start with no indices filled.' },
    { id: 'change', label: 'Change', description: 'Move the index into the set for its new number.' },
    { id: 'find', label: 'Find', description: 'Return the smallest index in the number’s set.' },
    { id: 'done', label: 'Complete', description: 'Every operation has been answered.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Operations as JSON: {"operations": [["change", index, number], ["find", number], ...]}',
  url: 'https://leetcode.com/problems/design-a-number-container-system/',
  complexity: 'O(1) time for change and O(k) time for find, where k is the number of indices holding that number. The visualization caps input at 30 operations.',
  question: "Support setting a number at an index and finding the smallest index holding a given number.",
  approaches: [
    { name: "Map of index sets", intuition: "Keep a map from each number to its indices and a map from each index to its number, then scan the indices for the smallest.", time: "O(1) change, O(k) find", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: short number container', input: '{"operations":[["change",4,7],["find",7],["change",4,9],["find",9],["find",7]]}' },
    { label: 'Find on an empty table', input: '{"operations":[["find",5]]}' },
    { label: 'One index', input: '{"operations":[["change",0,5],["find",5]]}' },
    { label: 'Equal numbers keep smallest index', input: '{"operations":[["change",3,7],["change",1,7],["find",7]]}' },
    { label: 'Largest index and number', input: '{"operations":[["change",1000,1000],["find",1000],["change",0,1000],["find",1000]]}' },
    { label: 'Long run: 30 operations', input: '{"operations":[["change",342,200],["find",914],["find",850],["find",480],["find",599],["change",261,705],["change",372,467],["change",759,693],["find",627],["find",693],["find",80],["find",472],["find",200],["find",405],["change",793,423],["change",702,54],["change",734,872],["find",60],["change",719,71],["find",266],["find",269],["find",891],["change",515,191],["change",606,576],["find",946],["find",222],["change",352,961],["find",296],["change",121,846],["find",774]]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Latest find">{step.result === null ? 'No find answer in this step' : `Find answer: ${step.result}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function NumberContainers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each index is stored under its current number, and each number keeps the set of indices holding it. A change only moves one index between two sets.</p>
    <p>Find reads the set for its number and returns the smallest index; the set is small here, so the minimum is taken directly.</p>
  </>} />
}
