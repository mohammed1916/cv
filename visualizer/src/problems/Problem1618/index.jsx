import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import FontFitView from './FontFitView'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Set the search range to every size.' },
    { id: 'loop', label: 'Range', description: 'Check that the range is not empty.' },
    { id: 'mid', label: 'Probe', description: 'Pick the middle size.' },
    { id: 'measure', label: 'Measure', description: 'Add every glyph width and compare the height.' },
    { id: 'fit', label: 'Fit', description: 'The size works; keep the answer and go larger.' },
    { id: 'miss', label: 'Miss', description: 'The size is too large; go smaller.' },
    { id: 'done', label: 'Result', description: 'Return the largest fitting size or -1.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with text, sizes, w and h (e.g. {"text":"tiny words","sizes":[6,8],"w":50,"h":18})',
  url: 'https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/',
  complexity: 'O(log k) probes for k font sizes, each probe measuring n characters, so O(n log k) time. The visualization uses a stand-in glyph metric (narrow letters are cheaper) and caps the text at 20 characters and the sizes at 10 entries.',
  question: "Find the largest font size at which a sentence still fits inside a given width and height.",
  approaches: [
    { name: "Binary search on size", intuition: "Fit is monotone in size, so search over sizes and measure the text at each probe.", time: "O(n log k)", space: "O(1)" },
    { name: "Linear scan of sizes", intuition: "Try sizes from the largest downward until one fits.", time: "O(n k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Width limit', input: '{"text":"screen fit","sizes":[6,8,10,12,14,18,24],"w":60,"h":40}' },
    { label: 'Height limit', input: '{"text":"tall","sizes":[4,8,12,16,20],"w":200,"h":10}' },
    { label: 'Nothing fits', input: '{"text":"mmmm","sizes":[10,20,30],"w":5,"h":40}' },
    { label: "Single letter", input: "{\"text\":\"a\",\"sizes\":[5],\"w\":10,\"h\":10}" },
    { label: "Fits only at the smallest size", input: "{\"text\":\"big box\",\"sizes\":[3,9,20],\"w\":60,\"h\":20}" },
    { label: "Ten sizes, widest screen", input: "{\"text\":\"a b c d e f g h i j\",\"sizes\":[1,4,8,12,16,20,24,28,32,40],\"w\":200,\"h\":200}" },
    { label: "Long run: ten sizes", input: "{\"text\":\"himdkui zhetanhjtlfp\",\"sizes\":[2,4,6,8,10,12,14,16,18,20],\"w\":120,\"h\":60}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
      const { sizes } = run.input
      const low = step.lo >= 0 && step.lo < sizes.length ? sizes[step.lo] : sizes[sizes.length - 1]
      const high = step.hi >= 0 && step.hi < sizes.length ? sizes[step.hi] : sizes[0]
      return <>
        <AnswerRangeBar title="Font size search" min={sizes[0]} max={sizes[sizes.length - 1]} low={Math.min(low, high)} high={Math.max(low, high)}
          probe={step.size ?? null} verdict={step.verdict === 'fit'} />
        <FontFitView run={run} step={step} />
      </>
    }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxFontToFit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderVisualStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>The width and height both grow with the font size, so a size that fits makes every smaller size fit too, and the search can halve the range each probe.</p>
    </>}
  />
}
