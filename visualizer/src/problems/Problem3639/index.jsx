import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import ActivationView from './ActivationView'
import { buildTrace, parseInput, code, python, phases, inputLabel, complexity, examples, url } from './algorithm'
import { meta } from './meta'

const definition = {
  question: "Given a sequence of time steps, count the valid substrings that appear between stars and walls.",
  approaches: [
    { name: "Nearest blocker counting", intuition: "Activate positions in the given order, and count substrings using the nearest star or wall on each side.", time: "O(n log n)", space: "O(n)" },
  ],
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, inputLabel, complexity, examples, url }

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <ActivationView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumTimeToActivateString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderStateVisual}
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>Stars are never removed, so the count of valid substrings only grows and the first time it reaches k is the answer. There is no need to recount from scratch: only substrings that had no star before can become valid now.</p>
      <p>Such a substring must include the new star and must stay strictly between the nearest stars or walls on each side. Its start and end can be chosen independently, so the gain is the number of starts times the number of ends, the rectangle in the view.</p>
      <p>A string of length n has n(n+1)/2 substrings in all, and once every character is a star they are all valid. If k is larger than that, the answer is -1.</p>
    </>} />
}
