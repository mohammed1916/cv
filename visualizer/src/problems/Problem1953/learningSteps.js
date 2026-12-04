// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every input below is authored for teaching. None is copied from a problem statement.

export const edgeExamples = {
  dominant: [9, 2, 1],
  single: [30],
  exactFit: [5, 4],
  justOver: [6, 4],
  tie: [3, 3],
  ones: [1, 1, 1],
}

// Each requirement edge case has its own scene. The example and the answer the scene describes are declared here
// so the node test can check them against the solver trace.
export const edgeScenes = {
  'edge-dominant': { example: 'dominant', answer: 7, text: 'One project dominates every separator. Its 9 milestones can only be spread across the 3 other milestones plus one extra week, so the cap is 2 times 3 plus 1, which is 7. The answer is 7.' },
  'edge-single-project': { example: 'single', answer: 1, text: 'With a single project there are no separators at all. Only one milestone can be worked before a repeat would be needed, so the answer is 1. The answer is 1.' },
  'edge-exact-fit': { example: 'exactFit', answer: 9, text: 'The largest project has 5 milestones and the rest have 4 together. Five is exactly rest plus one, so every milestone fits and the answer is the total, 9. The answer is 9.' },
  'edge-just-over': { example: 'justOver', answer: 9, text: 'The largest project has 6 milestones and the rest have 4. Six is one more than rest plus one, so one milestone must be left out and the cap gives 2 times 4 plus 1, which is 9. The answer is 9.' },
  'edge-tie': { example: 'tie', answer: 6, text: 'Two projects share the largest count of 3. Neither dominates, because 3 is not more than the other 3 plus one, so every milestone counts and the answer is 6. The answer is 6.' },
  'edge-all-ones': { example: 'ones', answer: 3, text: 'Every project has one milestone, so the largest is 1 and it cannot dominate. All three milestones can be worked in separate weeks, so the answer is 3. The answer is 3.' },
  'edge-balanced-total': { example: 'tie', answer: 6, text: 'When no project dominates, the answer is simply the total number of milestones. The check is that the largest project is at most the rest plus one. Here that check passes, so the answer is the total, 6. The answer is 6.' },
  'edge-capped-formula': { example: 'dominant', answer: 7, text: 'When the largest project is too big, the cap is rest plus rest plus one. Each of the rest milestones separates two weeks of the big project, and one more week fits at the start or end. The answer is 7.' },
}

const TEXT = {
  'input-output': 'The input is a list of projects, and each project has a number of milestones from 1 to 30. The answer is the largest number of weeks you can work, where no two consecutive weeks may use the same project.',
  'expected-answer': 'For the current input the answer is the number shown in the result. It depends only on the total milestones and on the largest project.',
  'intuition-separators': 'Every milestone outside the largest project can separate two weeks of the largest project. Those other milestones are the separators that let the big project continue.',
  'intuition-cap': 'The largest project can occupy at most one more week than the other projects combined. Once it outnumbers them by more than one, some of its milestones have to stay unfinished.',
  'intuition-fill': 'When the largest project is not too big, you can interleave all projects so every milestone gets a week. In that case the answer is simply the total number of milestones.',
  'alt-brute-force': 'One approach tries every order of projects week by week and keeps the longest valid one. It is correct but the number of orders grows very quickly with the number of milestones.',
  'alt-heap-simulation': 'Another approach simulates the weeks one at a time, always picking the project with the most milestones left that was not used last week. It is correct and runs in time proportional to the total milestones times the log of the project count.',
  'alt-add-everything': 'A tempting shortcut adds every milestone without checking the largest project. It fails when one project dominates, because that project cannot fill more than rest plus one of the weeks.',
  'chosen-formula': 'Find the total and the largest project. If the largest exceeds the rest by more than one, the answer is 2 times the rest plus one; otherwise it is the total. Each value is read once, so the work is linear.',
}

const PHASE_NOTE = {
  measure: 'These two numbers are all the rule needs from the list.',
  decide: 'This comparison decides whether the cap applies.',
  done: 'This value is returned for the whole input.',
}

// Trace frames have a phase field; each implementation scene takes the frames for its phase.
const PHASE_SCENES = ['measure', 'decide', 'done']

// One beat per frame for the implementation scenes; a text or edge beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES.includes(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[step.phase]}`, step }))
  }
  if (edgeScenes[scene.id]) {
    const { text } = edgeScenes[scene.id]
    return [{ title: scene.title, narration: text }]
  }
  if (scene.id === 'walkthrough') return []
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
