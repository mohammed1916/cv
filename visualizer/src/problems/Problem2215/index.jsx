import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import VennView from './VennView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2215',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums1 and nums2, e.g. {"nums1":[1,2,3,3],"nums2":[1,4,6]}',
  url: 'https://leetcode.com/problems/find-the-difference-of-two-arrays/',
  complexity: 'O(n + m) time with hash sets and O(n + m) space. The page caps each array at 10 values from 0 to 9.',
  question: "Return two lists: the values in the first array that are missing from the second, and the values in the second that are missing from the first.",
  approaches: [
    { name: "Hash sets", intuition: "Put the values of each array in a set and take the values of one set that are not in the other.", time: "O(n + m)", space: "O(n + m)" },
  ],
  examples: [
    { label: 'Mixed repeats', input: '{"nums1":[4,4,7,8],"nums2":[8,1,1]}' },
    { label: 'Same values', input: '{"nums1":[5,5],"nums2":[5]}' },
    { label: 'Disjoint', input: '{"nums1":[0,9],"nums2":[7]}' },
    { label: 'Smallest input', input: '{"nums1":[0],"nums2":[0]}' },
    { label: 'Largest values', input: '{"nums1":[9,9,9,9,9,9,9,9,9,9],"nums2":[9,8,7,6,5,4,3,2,1,0]}' },
    { label: 'Long run: ten values', input: '{"nums1":[3,1,4,1,5,9,2,6,5,3],"nums2":[5,8,9,7,9,3,2,3,8,4]}' },
  ],
}

export default function Problem2215Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <VennView run={run} step={step} />}
    />
  )
}
