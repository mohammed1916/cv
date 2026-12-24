import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'First window', description: 'Count the white blocks in the first k blocks.' },
    { id: 'slide', label: 'Slide', description: 'Move the window one block: the leaving block and the entering block change the count.' },
    { id: 'record', label: 'Record', description: 'Keep the smallest white count seen.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum recolors.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with blocks (letters W and B) and k, for example {"blocks":"WBBWWBBWBW","k":7}',
  url: 'https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps blocks at 40 characters.',
  question: "Find the fewest recolours needed so that a row of blocks has a run of k black blocks in a row.",
  approaches: [
    { name: "Sliding window", intuition: "Slide a window of length k and track the fewest white blocks inside it.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: eight blocks, k 4', input: '{"blocks":"WBBWBBWW","k":4}' },
    { label: 'Already black', input: '{"blocks":"WBWBBBW","k":2}' },
    { label: 'Single white block', input: '{"blocks":"W","k":1}' },
    { label: 'All white window', input: '{"blocks":"WWWW","k":4}' },
    { label: 'Longest string, full window', input: '{"blocks":"WBWBWBWBWBWBWBWBWBWBWBWBWBWBWBWBWBWBWBWB","k":40}' },
    { label: 'Long run: 40 blocks', input: '{"blocks":"BWBBBBWWBWBWBBBBWBWWWBWWWBWBBBBBBBBBWWBW","k":17}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Blocks" length={run.input.blocks.length} valueAt={index => run.input.blocks[index]} active={step.start}
      roleAt={index => (step.start >= 0 && step.start <= index && index < step.start + run.input.k ? 'window' : '')} />
    <output aria-label="White count">{`Window of ${run.input.k} blocks has ${step.white} white. Best recolors: ${step.best}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MinimumRecolors() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each white block in a window of k needs one recolor, so the task is to find the window with the fewest white blocks.</p>
    <p>Moving the window by one block changes the count by at most two, so each step updates the count in constant time.</p>
  </>} />
}
