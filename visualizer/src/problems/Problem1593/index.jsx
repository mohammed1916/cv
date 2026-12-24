import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no pieces and a best count of zero.' },
    { id: 'choose', label: 'Take piece', description: 'Add a new unused piece and split the rest.' },
    { id: 'duplicate', label: 'Duplicate', description: 'This piece is already used, so skip it.' },
    { id: 'record', label: 'Record', description: 'The text is fully split, so compare the count with the best.' },
    { id: 'backtrack', label: 'Backtrack', description: 'Remove the piece and try a longer one.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum number of unique pieces.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a lowercase string s (JSON)',
  url: 'https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/',
  complexity: 'Exponential in the length of s in the worst case. The visualization caps s at 12 characters.',
  question: "Split a string into the largest number of unique non-empty pieces.",
  approaches: [
    { name: "Backtracking over splits", intuition: "Try each next piece that is still unused, and keep the largest count found.", time: "Exponential in the length of s", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"ababccc"}' },
    { label: 'Example 2', input: '{"s":"aba"}' },
    { label: "Single letter", input: "{\"s\":\"a\"}" },
    { label: "All letters equal", input: "{\"s\":\"aaaa\"}" },
    { label: "Mixed repeats", input: "{\"s\":\"abcabcab\"}" },
    { label: "Twelve distinct letters", input: "{\"s\":\"abcdefghijkl\"}" },
    { label: "Long run: 12 letters", input: "{\"s\":\"acacbccaebde\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const inPiece = index => step.piece !== null && index >= step.start && index < step.end
    return <>
      <IndexedSequence label="Text" length={run.input.s.length} active={step.start < run.input.s.length ? step.start : -1}
        valueAt={index => run.input.s[index]}
        roleAt={index => (inPiece(index) ? 'piece' : '')} />
      <output aria-label="Pieces">{`Pieces: ${step.pieces.join(' | ') || '(none)'} · best ${step.best}`}</output>
      <RecursiveCallTree
        nodes={run.tree.slice(0, step.treeSize)}
        activeNodeId={step.activeNodeId}
        getTitle={node => (node.choice === null ? 'start' : node.choice === 'end' ? 'end' : `piece "${node.choice}"`)}
        getSubtitle={node => node.subtitle}
        emptyLabel="No choices yet."
      />
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function UniqueSplit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every cut position is a choice, so the search tries each split and backtracks when a piece repeats.</p>
    <p>A split is recorded only when the text is fully consumed, and the largest count among recorded splits is the answer.</p>
  </>} />
}
