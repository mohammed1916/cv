import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--68.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TextJustificationScene from './TextJustificationScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '68',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: {"words": [...], "maxWidth": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ words: example.words, maxWidth: example.maxWidth }),
  })),
  complexity: 'Time is O(total characters) for the packing plus the output size, which is O(number of lines × maxWidth). Space is O(output) for the finished lines.',
  question: 'Arrange a list of words into lines of exactly maxWidth characters. Pack as many words per line as fit with one space between them, spread extra spaces evenly with the leftmost gaps wider, and left-justify the last line.',
  approaches: [
    { name: 'Greedy packing, then justify each line', intuition: 'Fill each line with as many words as fit, close it when the next word would overflow, then distribute the spare spaces across the gaps. A single-word line and the last line are left-justified.', time: 'O(total characters + lines × maxWidth)', space: 'O(lines × maxWidth)' },
  ],
}

const renderVisual = ({ run, step }) => <TextJustificationScene run={run} step={step} />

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

export default function TextJustificationVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

