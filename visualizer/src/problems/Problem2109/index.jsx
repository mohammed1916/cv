import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2109',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with s and spaces',
  url: 'https://leetcode.com/problems/adding-spaces-to-a-string/',
  complexity: 'O(n + m) time for a string of length n and m insert positions; the output string is built once.',
  question: "Insert a space character at each of several given positions in a string.",
  approaches: [
    { name: "Copy slices between insertion points", intuition: "Walk the sorted insertion points once, copying each slice of the string followed by a space.", time: "O(n + k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two spaces', input: '{"s":"Greenhouse","spaces":[5]}' },
    { label: 'Start and end cuts', input: '{"s":"abcdef","spaces":[0,3]}' },
    { label: 'Single gap', input: '{"s":"Hello","spaces":[2]}' }, { label: "Single letter", input: "{\"s\":\"A\",\"spaces\":[0]}" }, { label: "Adjacent spaces", input: "{\"s\":\"abcdef\",\"spaces\":[1,2,3]}" }, { label: "Every position", input: "{\"s\":\"abcdefghijklmnopqrstuvwxyzABCD\",\"spaces\":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]}" }, { label: "Long run: 15 spaces", input: "{\"s\":\"heyalgkljmurmfnaoeiqbyfofsxyny\",\"spaces\":[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28]}" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="String s (the highlighted cut is the next space position)" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.r >= 0 ? step.r : -1} roleAt={i => (i === step.l ? 'from' : i === step.r ? 'space' : '')} />
          <p>Built so far: <code>{step.built}</code></p>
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

export default function Problem2109Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Walk the sorted insertion points once, copying each slice of the string followed by a space."}</p>}
    />
  );
}
