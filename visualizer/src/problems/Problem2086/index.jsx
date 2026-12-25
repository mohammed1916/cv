import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HamsterRowVisual from './HamsterRowVisual';
import { definition } from './definition';
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => <HamsterRowVisual step={step} />
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <><p>Scan left to right. Place a bucket on the right whenever that cell is empty, since it can also feed the next hamster.</p><p>Use the left cell only when the right one is blocked, and return -1 when neither neighbour is empty.</p></>}
    />
  )
}
