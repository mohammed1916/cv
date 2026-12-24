import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import KeyboardTripView from './KeyboardTripView'
import { buildTrace, parseInput, code, python } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Rest', description: 'The finger rests on a.' },
    { id: 'move', label: 'Move', description: 'Travel to the next letter and add the steps.' },
    { id: 'done', label: 'Result', description: 'Report the total distance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters, up to 40)',
  url: 'https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/',
  complexity: 'O(n) time for a string of length n, with a fixed 26-key lookup table.',
  question: "Total the keyboard distance of typing a string with one finger on a three-row keyboard.",
  approaches: [
    { name: "Coordinates and Manhattan steps", intuition: "Give each key a row and column, then add the steps between consecutive letters.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Short word', input: '{"s":"gnome"}' },
    { label: 'Corner keys', input: '{"s":"zpqm"}' },
    { label: 'One letter', input: '{"s":"a"}' },
    { label: 'Repeated letters', input: '{"s":"aaaa"}' },
    { label: 'Forty letters, repeating block', input: '{"s":"zpqmzpqmzpqmzpqmzpqmzpqmzpqmzpqmzpqmzpqm"}' },
    { label: 'Long run: 40 letters', input: '{"s":"wfqvypmcfnqdzxailnpduolpxatlpewsoyunibec"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <><IndexedSequence label="typed text" length={run.input.s.length} valueAt={i => run.input.s[i]} roleAt={i => i === step.step - 1 ? 'current' : i < step.step - 1 ? 'typed' : ''} /><KeyboardTripView run={run} step={step} /></>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TotalDistanceToTypeAStringUsingOneFinger() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p>Each key has a fixed row and column, so the distance between two letters is the Manhattan distance of their coordinates. The finger's position after each letter is the next letter's key.</p>
    {run ? <p>Final answer: {run.result}.</p> : null}
  </>} />
}
