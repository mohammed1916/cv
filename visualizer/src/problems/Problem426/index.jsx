import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/collection--426.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/structureCanonicalBatch.js';
import edgeCaseData from './edgeCaseData.json';

const definition = { ...definitions[426], examples: authoredExamples0 };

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

export default function Problem426Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"An in-order walk visits nodes in sorted order. Linking each node to its predecessor and successor, then closing the two ends, forms the circular list."}</p></>} />
}
