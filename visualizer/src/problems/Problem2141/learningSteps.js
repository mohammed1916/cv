// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
// Each entry notes its answer; the node test checks these against buildTrace.
export const edgeExamples = {
  single: { n: 1, batteries: [4] },              // answer 4
  shortage: { n: 3, batteries: [1, 1] },         // answer 0
  capped: { n: 2, batteries: [10, 1, 1] },       // answer 2
  equal: { n: 3, batteries: [5, 5, 5] },         // answer 5
  mixed: { n: 3, batteries: [7, 5, 4, 2] },      // answer 5
  large: { n: 2, batteries: [100000, 100000] },  // answer 100000
}

// Teaching text for the non-trace scenes. Each entry is two to four sentences.
const TEXT = {
  'input-output': 'The input is a number of computers n and a list of battery packs, each with a capacity in minutes. The output is the longest time, in whole minutes, that all n computers can run at the same moment. Packs can be swapped between computers, but a pack cannot be split.',
  'expected-answer': 'For the current input, the answer is the largest time T that still passes the energy check. The visualizer computes it with the same steps the code will use. The walkthrough at the end shows every check that led to it.',
  'requirement-rule': 'Each pack can power only one computer at a time, and it can be moved to another computer later. So for a target time T, a pack can contribute at most T minutes to the total. The total of these capped contributions must be at least n times T.',
  'edge-one-computer': 'With one computer, the packs are used one after another, so the answer is the total of all capacities. In the example, the single pack of 4 minutes gives an answer of 4. The energy check still applies, but nothing competes for the energy.',
  'edge-not-enough': 'When the total energy is less than n minutes, no target of at least one minute can be met. The search range top is zero, so the answer is 0. In the example, two minutes of energy cannot keep three computers running for even one minute.',
  'edge-huge-battery': 'One large pack cannot be used by two computers at the same time, so its contribution is capped at the target. In the example, the pack of 10 gives only 2 minutes toward a target of 2 for two computers. The answer is 2, not the total divided by n.',
  'edge-exact-fit': 'Sometimes the capped energy equals n times T exactly, with nothing to spare. In the example, three packs of 5 minutes give exactly 15 minutes for three computers, so the answer is 5. A smaller shortage would make the check fail.',
  'edge-floor-bound': 'The search starts at the total energy divided by n, rounded down. That bound is not always reachable, because a large pack cannot be fully used. In the example, the bound is 6, but the largest feasible time is 5.',
  'edge-large-values': 'Capacities can be as large as 100000 minutes, so the totals can be large. The check still uses plain arithmetic on whole minutes. In the example, two packs of 100000 minutes run two computers for 100000 minutes each.',
  'edge-one-pack-per-computer': 'When every computer has exactly one pack, each pack must last the whole run. The answer is then the smallest capacity, because every pack is capped at the target. In the example, three packs of 5 minutes give 5 minutes.',
  'edge-empty-input': 'The problem needs at least one battery pack. The visualizer rejects an empty list before any step runs, so there is no energy to check.',
  'intuition-cap': 'Think about a target time T first. Each pack is capped at T because no computer can use it for longer than T without another pack taking over. The capped total must cover n computers for T minutes each.',
  'intuition-monotone': 'If a target T is feasible, every smaller target is feasible too. Shorter runs need less energy from each pack. This means the feasible targets form a range that starts at zero, which allows a search.',
  'intuition-search': 'Because feasibility only goes one way, a binary search finds the largest feasible target quickly. Test the middle of the range, keep the half that can still contain the answer, and repeat.',
  'alt-no-cap': 'A tempting shortcut is to divide the total energy by n. That ignores the cap, so it overestimates. In the example with packs of 10, 1 and 1 for two computers, the shortcut gives 6, but the true answer is 2.',
  'alt-linear-scan': 'Another approach tests every target from the top of the range downward and returns the first one that passes. It is correct, but the number of targets can be large. With capacities up to 100000 and many packs, this scan is too slow.',
  'alt-pairwise': 'Pairing the largest pack with one computer and giving the rest to the others looks natural. It cannot move energy between computers, so a long pack can be stranded. The method is not used here because swapping is the core rule.',
  'chosen-strategy': 'Use a binary search on the target time. For each test time, cap every pack, add the capped values, and compare with n times the target. Each test halves the range, so the work is small even for large capacities.',
}

// Trace-phase text used when a frame kind does not occur for the current input.
const FALLBACK = {
  'implement-range': 'The search range is set before any test.',
  'implement-probe': 'This input never reaches a test, because the range already has a single value.',
  'implement-feasible': 'No test in this input passes the energy check.',
  'implement-infeasible': 'No test in this input fails the energy check.',
  'implement-done': 'The answer is returned after the search.',
}

// The trace has no 'probe' phase: every test frame is labelled feasible or infeasible and carries a probe value.
// The probe scene therefore selects frames by their probe value, not by phase name.
const MATCH_FOR_SCENE = {
  'implement-range': frame => frame.phase === 'range',
  'implement-probe': frame => frame.probe !== null && frame.probe !== undefined,
  'implement-feasible': frame => frame.phase === 'feasible',
  'implement-infeasible': frame => frame.phase === 'infeasible',
  'implement-done': frame => frame.phase === 'done',
}

// One beat per trace frame for implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const match = MATCH_FOR_SCENE[scene.id]
  if (match) {
    const frames = run?.frames?.filter(match) ?? []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
