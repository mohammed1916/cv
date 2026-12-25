import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  phases: [
    { id: 'start', label: 'Range', description: 'Set the range of lengths to search.' },
    { id: 'search', label: 'Try length', description: 'Keep the windows of the first path that every other path contains.' },
    { id: 'done', label: 'Complete', description: 'Report the longest shared block.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of paths, each an array of city ids',
  url: 'https://leetcode.com/problems/longest-common-subpath/',
  complexity: 'O(S log m) expected time for S total cities and shortest path m, using rolling hashes. The visualization caps input at 4 paths of 8 cities.',
  question: "Find the length of the longest sequence that appears as a contiguous path in every given country route.",
  approaches: [
    { name: "Binary search with rolling hash", intuition: "Binary search the length, and check with rolling hashes whether a shared window of that length exists in every route.", time: "O(T log L)", space: "O(T)" },
  ],
  examples: [
    { label: 'Three routes over five cities', input: '[[2,0,4],[3,1],[1,2,3,0,4]]' },
    { label: 'Alternating', input: '[[0,1,0,1],[1,0,1,0],[0,1,0,1,0]]' },
    { label: 'Single city', input: '[[3]]' },
    { label: 'Equal paths', input: '[[1,1],[1,1]]' },
    { label: 'Long run: 4 paths of 8 cities', input: '[[4,2,1,0,0,2,2,4],[3,0,0,1,4,4,0,2],[2,1,0,3,3,4,2,1],[2,2,4,3,2,0,2,1]]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="First path" length={run.input[0].length} valueAt={index => run.input[0][index]} />
    <output aria-label="Search range">{`Lengths ${step.lo} to ${step.hi}${step.mid ? `, trying ${step.mid}` : ''}`}</output>
    <output aria-label="Best so far">{`Best so far: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestCommonSubpath() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A block shared by every path is also shared by every shorter block inside it, so the length can be binary searched.</p>
    <p>Rolling hashes locate candidate windows in each path quickly. A hash hit only counts after the cities are compared.</p>
  </>} />
}
