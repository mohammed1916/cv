import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2235',
  phases: [
    { id: 'setup', label: 'Read', description: 'Read the two integers.' },
    { id: 'done', label: 'Sum', description: 'Return their sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"num1": 7, "num2": -3}',
  url: 'https://leetcode.com/problems/add-two-integers/',
  complexity: 'O(1) time and O(1) space.',
  question: "Return the sum of two integers.",
  approaches: [
    { name: "Direct addition", intuition: "Add the two numbers.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Positive', input: '{"num1":7,"num2":-3}' },
    { label: 'Mixed signs', input: '{"num1":-8,"num2":3}' },
    { label: 'Zero and negative', input: '{"num1":0,"num2":-100}' },
    { label: 'Equal magnitudes', input: '{"num1":100,"num2":-100}' },
    { label: 'Long run: mixed signs', input: '{"num1":-97,"num2":64}' },
  ],
}

export default function AddTwoIntegers() {
  return <AlgorithmWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <>
    <output aria-label="Addition">{`${run.input.num1} + ${run.input.num2}${step.sum === null ? '' : ` = ${step.sum}`}`}</output>
    <p role="status">{step.message}</p>
  </>} renderReasoning={() => <>
    <p>Addition of two signed integers is direct: the result is their sum, with a negative operand moving the total below zero.</p>
  </>} />
}
