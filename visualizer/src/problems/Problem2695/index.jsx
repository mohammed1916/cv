import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { parseInput, buildTrace, code } from './algorithm'

const definition = {
  phases: [
    { id: 'create', label: 'Create', description: 'Wrap each array.' },
    { id: 'number', label: 'To number', description: 'Sum the values for numeric use.' },
    { id: 'add', label: 'Add', description: 'Combine the two numbers.' },
    { id: 'string', label: 'To string', description: 'Print in bracket form.' },
  ],
  parse: parseInput, build: buildTrace, code,
  inputLabel: 'Object with a and b (two integer lists)',
  url: 'https://leetcode.com/problems/array-wrapper/',
  complexity: 'O(length of each list) to sum, plus constant work for the conversions.',
  question: "Write an array-like wrapper class whose values can be summed and converted to strings.",
  approaches: [
    { name: "Sum on demand", intuition: "Add the stored values when asked, and format them into the string form.", time: "O(length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two wrappers', input: '{"a":[1,2],"b":[3]}' },
    { label: 'Negative values', input: '{"a":[],"b":[-4,1]}' },
    { label: 'Single values cancel', input: '{"a":[7],"b":[-7]}' },
    { label: 'Equal lists', input: '{"a":[5,5],"b":[5,5]}' },
    { label: 'Largest values', input: '{"a":[1000,1000,1000,1000,1000,1000,1000,1000],"b":[-1000,-1000,-1000,-1000,-1000,-1000,-1000,-1000]}' },
    { label: 'Long run: 16 items', input: '{"a":[138,-219,-293,144,115,480,-848,678],"b":[-897,863,-891,-205,-151,279,-189,-993]}' },
    { label: 'Single values cancel', input: '{"a":[7],"b":[-7]}' },
    { label: 'Equal lists', input: '{"a":[5,5],"b":[5,5]}' },
    { label: 'Largest values', input: '{"a":[1000,1000,1000,1000,1000,1000,1000,1000],"b":[-1000,-1000,-1000,-1000,-1000,-1000,-1000,-1000]}' },
    { label: 'Long run: 16 items', input: '{"a":[138,-219,-293,144,115,480,-848,678],"b":[-897,863,-891,-205,-151,279,-189,-993]}' },
  ],
}

const renderVisual = ({ step }) => <>
    <output aria-label="Conversion result" style={{ display: 'block', fontSize: 22, fontWeight: 700 }}>{step.shown ?? 'Two wrappers, not yet converted.'}</output>
    <p>Each wrapper converts on demand, so the same stored array can serve as a sum or as text.</p>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ArrayWrapper() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>JavaScript calls a conversion hook when an object meets an arithmetic or string operator. The class supplies the hook; the stored array never changes.</p>
  </>} />
}
