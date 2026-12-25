import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin reading at the first character.' },
    { id: 'leaf', label: 'Literal', description: 'A t or f is a value by itself.' },
    { id: 'combine', label: 'Combine', description: 'An operator combines the values of its operands.' },
    { id: 'done', label: 'Complete', description: 'Report the value of the whole expression.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with expression (JSON)',
  url: 'https://leetcode.com/problems/parsing-a-boolean-expression/',
  complexity: 'O(n) time and O(n) stack depth for n characters. The visualization caps input at 60 characters.',
  intuition: "We read one character at a time, combine each operator once its operands are ready, and repeat until the expression closes.",
  question: "Evaluate a boolean expression using and, or, not and nested parentheses.",
  approaches: [
    { name: "Stack evaluation", intuition: "Push operands and operators; at each closing parenthesis, reduce the group using its operator.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"expression":"!(f)"}' },
    { label: 'Nested', input: '{"expression":"|(&(t,f,t),!(t))"}' },
    { label: 'Single true', input: '{"expression":"t"}' },
    { label: 'Both operands false', input: '{"expression":"|(f,f)"}' },
    { label: 'Long nested expression', input: '{"expression":"|(&(t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),!(f),f)"}' },
    { label: 'Long run: mixed operators', input: '{"expression":"&(!(&(|(t,f,t),!(|(f,f)))),t,|(f,&(t,f)))"}' },
  ],
}

export default function ParseBooleanExpression() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Expression characters" length={run.input.expression.length} valueAt={i => run.input.expression[i]}
      active={step.at} roleAt={i => (i === step.at ? 'reading' : '')} />
    <output aria-label="Current value">{step.value === null ? 'No value yet' : `Value so far: ${step.value ? 'true' : 'false'}`}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each operator needs all of its operands evaluated first, so the recursion reads the operands inside the brackets before combining them.</p>
  </>} />
}
