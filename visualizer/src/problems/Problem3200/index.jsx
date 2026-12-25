import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no rows.' },
    { id: 'row', label: 'Row', description: 'This row fits the balls left.' },
    { id: 'stop', label: 'Stop', description: 'The next row needs more balls than remain.' },
    { id: 'done', label: 'Result', description: 'The tallest triangle over both starting colors.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with red and blue ball counts (0 to 100)',
  url: 'https://leetcode.com/problems/maximum-height-of-a-triangle/',
  complexity: 'O(h) time, where h is the height reached, for each starting color.',
  question: "Find the maximum height of a triangle of coloured balls where each row uses one colour and adjacent rows differ.",
  approaches: [
    { name: "Try both starting colours", intuition: "Odd rows take the chosen colour and even rows the other, so each starting colour is grown row by row while the totals fit.", time: "O(h)", space: "O(1)" },
  ],
  examples: [
    { label: 'Red and blue, uneven', input: '{"red":7,"blue":4}' },
    { label: 'Blue heavy', input: '{"red":1,"blue":9}' },
    { label: 'Equal small counts', input: '{"red":4,"blue":4}' },
    { label: 'Many red, two blue', input: '{"red":12,"blue":2}' },
    { label: 'Both empty', input: '{"red":0,"blue":0}' },
    { label: 'Only blue', input: '{"red":0,"blue":5}' },
    { label: 'Maximum counts', input: '{"red":100,"blue":100}' },
    { label: 'Long run: 197 total', input: '{"red":97,"blue":100}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <output aria-label="Current start">{step.first ? `starting with ${step.first}` : 'choosing a start'}</output>
    <output aria-label="Height">{`height ${step.height}, used red ${step.usedA ?? '-'} and blue ${step.usedB ?? '-'}, best ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumHeightTriangle() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Row r has r balls, all of one colour, and adjacent rows differ. Odd rows take the chosen starting colour and even rows take the other, so each row is paid from that colour's remaining balls.</p>
    <p>Trying both starting colors and growing the triangle while the totals fit gives the answer.</p>
  </>} />
}
