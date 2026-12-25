import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/word-abbreviation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import WordAbbreviationScene from './WordAbbreviationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '527',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'words (JSON array of distinct lowercase words)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.dict) })),
  complexity: 'Time is roughly O(rounds × n × L) for n words of length up to L, where each round rebuilds every abbreviation. Space is O(n × L) for the values and groups.',
  question: 'Abbreviate each word as first letter, omitted-letter count, last letter, using the shortest prefix that keeps every abbreviation unique. Keep a word whole when its abbreviation would not be shorter.',
  approaches: [
    { name: 'Lengthen clashing prefixes until unique', intuition: 'Abbreviate every word with a one-letter prefix, group equal abbreviations, lengthen the prefix of every word in a clash, and repeat until no group has two members.', time: 'O(rounds × n × L)', space: 'O(n × L)' },
  ],
}

const renderVisual = ({ run, step }) => <WordAbbreviationScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function WordAbbreviationVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Each word starts with a one-letter prefix. Words whose abbreviations clash get a longer prefix until every abbreviation is unique."}</p></>} />
}
