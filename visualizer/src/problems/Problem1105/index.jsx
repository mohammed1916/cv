import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, examples, complexity, inputLabel } from './algorithm'
import { shelfTutorial } from './tutorial'
import {shelfVisuals} from './visuals'

const definition = {
  question: "Place books in order onto shelves of a fixed width so that the total height of the shelves is as small as possible.",
  approaches: [
    { name: "DP over prefixes", intuition: "For each prefix, try placing the last shelf with a range of books and keep the smallest total height.", time: "O(n^2)", space: "O(n)" },
  ],
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`, complexity, examples,
}

// Shows every legacy visual for the step, so the guided trace stage has the same picture as the old walkthrough.
const renderVisualStep = ({ run, step }) => <>{shelfVisuals.map(item => <section key={item.id} aria-label={item.title}>
  <h4>{item.title}</h4>{item.render({ run, step, focused: false, focusKeys: [] })}
</section>)}</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BookshelfVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} tutorial={shelfTutorial} visuals={shelfVisuals} renderVisual={renderVisualStep}
    renderReasoning={() => <p>Books keep their order. Price each possible last shelf using the solved prefix before it.</p>} />
}
