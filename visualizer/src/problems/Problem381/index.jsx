import authoredExamples0 from '../../config/examples/collection--381.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/earlyCanonicalBatch.js';
import edgeCaseData from './edgeCaseData.json';
import OverviewVisual from './OverviewVisual';

const definition = { ...definitions[381], examples: authoredExamples0 };

// The family's own picture (renderSequenceVisual) is drawn at each recorded frame; the guided stages supply the rest.
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderSequenceVisual(run.frames.at(-1), definition),
}

export default function Problem381Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Keep a dense array and a value-to-index map. A removal swaps the last element into the freed slot, so only the affected index sets change."}</p></>} />
}
