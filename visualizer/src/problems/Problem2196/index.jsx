import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BuildTreeView from './BuildTreeView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2196',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON descriptions as [parent, child, isLeft], e.g. [[1,2,1],[1,3,0],[2,4,1]]',
  url: 'https://leetcode.com/problems/create-binary-tree-from-descriptions/',
  complexity: 'O(n) time and O(n) space for n descriptions. The page caps descriptions at 9 and values at 15.',
  question: "Build a binary tree from a list of parent, child, and left-or-right descriptions, and return its root.",
  approaches: [
    { name: "Node map and parentless root", intuition: "Create each node once in a map, attach children as described, and the root is the only node that never appears as a child.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three levels', input: '[[1,2,1],[1,3,0],[2,4,1]]' },
    { label: 'Single link', input: '[[5,6,0]]' },
    { label: 'Chain up', input: '[[3,1,1],[1,2,0]]' },
    { label: 'Long run: nine descriptions', input: '[[8,3,1],[8,10,0],[3,1,1],[3,2,0],[10,15,1],[15,12,0],[12,9,1],[9,4,0],[4,6,1]]' },
    { label: 'Two children of root', input: '[[7,3,1],[7,9,0]]' },
    { label: 'Right-leaning chain', input: '[[2,4,0],[4,6,0],[6,8,0]]' },
  ],
}

export default function Problem2196Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <BuildTreeView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
