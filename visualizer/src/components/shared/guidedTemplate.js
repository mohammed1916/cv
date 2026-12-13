// Guided-learning stages shared by every problem that has alternatives and a template.
// Pure JS (no JSX) so learning-step code can import it. Each template section is its own stage;
// the stage ids are template-similar, template-code, template-changes and template-patterns.

export const TEMPLATE_SECTIONS = [
  { section: 'similar', stageId: 'template-similar', label: 'Similar', title: 'Similar problems',
    summary: 'Problems that use the same idea, with the pattern each one shares with this template. Compare one to see its solution against the template.' },
  { section: 'code', stageId: 'template-code', label: 'Template', title: 'Compare with a similar problem',
    summary: 'This problem beside a similar one, grouped into boxes by step. Select a problem on the right to compare; the steps that are the same and the steps that change show side by side.' },
  { section: 'patterns', stageId: 'template-patterns', label: 'Patterns', title: 'What changes in meaning',
    summary: 'The shared pattern, and what the update steps change in meaning between this problem and the one you compared.' },
];

// The template's section names for each trace phase, so the trace reads with the same tags as the Template stage.
export const PHASE_SECTION = {
  start: 'Setup & bounds', init: 'Setup & bounds', setup: 'Setup & bounds',
  try: 'Forward pass', scan: 'Forward pass', check: 'Forward pass', prefix: 'Forward pass', suffix: 'Forward pass',
  found: 'Candidate update', add: 'Candidate update', update: 'Candidate update',
  done: 'Return',
};

const PHASE_LABEL = { start: 'Start', prefix: 'Prefix', suffix: 'Suffix', check: 'Check', try: 'Try', done: 'Done' };

// The stages of a problem's guided pipeline: problem, alternatives, the four template stages, implementation.
// The template stages sit after the alternatives and before the implementation (and the edge cases, when present).
export function buildGuidedStages({ definition, alternatives = [], edgeCases, stateFlow }) {
  const approaches = definition.approaches ?? [];
  return [
    { id: 'problem', label: 'Problem', title: 'Understand the problem', group: 'global',
      scenes: [{ id: 'overview', title: 'The question' }] },
    // Patterns come right after the problem: the shared idea is named before any approach is explored.
    ...TEMPLATE_SECTIONS.filter(item => item.section === 'patterns').map(item => ({ id: item.stageId, label: item.label, title: item.title, group: 'branch',
      scenes: [{ id: item.section, title: item.title }] })),
    { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', group: 'branch',
      scenes: [
        { id: 'alt-main', title: approaches[0]?.name ?? 'Main approach' },
        ...alternatives.map(alt => ({ id: `alt-${alt.id}`, title: alt.name })),
      ] },
    // Edge cases sit between the approaches and the template, when the problem supplies them.
    ...(edgeCases ? [{ id: 'edge-cases', label: 'Edge cases', title: 'Check the edge cases', group: 'branch',
      scenes: [{ id: 'edge-cases', title: 'Check the edge cases' }] }] : []),
    ...TEMPLATE_SECTIONS.filter(item => item.section !== 'patterns').map(item => ({ id: item.stageId, label: item.label, title: item.title, group: 'branch',
      scenes: [{ id: item.section, title: item.title }] })),
    // The state flow sits after the changes and before the patterns, when the problem supplies a flow.
    ...(stateFlow ? [{ id: 'template-state-flow', label: 'State flow', title: 'Follow the state flow', group: 'branch',
      scenes: [{ id: 'state-flow', title: 'Follow the state flow' }] }] : []),

    // timeline: the trace stage shows the run's timeline beside the learning input, as in the interactive view.
    { id: 'implementation', label: 'Implement', title: 'Trace the algorithm', group: 'branch', timeline: true,
      scenes: [{ id: 'trace', title: 'Step through the trace' }] },
  ];
}

// The approach list drives the shutter picker, the approach menu and the stage tags. Each approach id is the
// id of its alternative scene (alt-main for the main approach), so picking one lands on its stage.
export function buildApproaches({ definition, alternatives = [] }) {
  const approaches = definition.approaches ?? [];
  const main = approaches[0];
  return [
    { id: 'alt-main', label: main?.name ?? 'Main approach', complexity: main?.time },
    ...alternatives.map(alt => ({ id: `alt-${alt.id}`, label: alt.name, complexity: alt.time })),
  ];
}

export function buildGuidedTutorial(args) {
  return {
    layout: 'split',
    navigation: { type: 'connected-chain', allowStageJump: true, rememberProgress: true },
    // The learning input appears on the problem and trace stages; the template stages do not depend on it.
    inputStages: ['problem', 'implementation'],
    approaches: buildApproaches(args),
    stages: buildGuidedStages(args),
  };
}

// The narration beats for one scene. Trace beats come from the run: one beat per recorded frame.
export function guideBeats(scene, { definition, alternatives = [], approach = null, run, traceNarration }) {
  const approaches = definition.approaches ?? [];
  if (scene.id === 'overview') return [{ title: 'The question', narration: definition.question ?? '' }];
  if (scene.id === 'alt-main') return [{ title: approaches[0]?.name, narration: approaches[0]?.intuition ?? '' }];
  if (scene.id.startsWith('alt-')) {
    const alt = alternatives.find(item => `alt-${item.id}` === scene.id);
    return alt ? [{ title: alt.name, narration: alt.intuition }] : [];
  }
  if (scene.id === 'state-flow') {
    // The chosen alternative names the caption; its diagram is still the main approach's state flow.
    const chosen = approach && alternatives.find(item => `alt-${item.id}` === approach.id);
    if (chosen) return [{ title: chosen.name, narration: chosen.intuition }];
    return [{ title: 'Follow the state flow', narration: definition.stateFlow?.summary ?? 'Hover or click a state or an arrow to see what the solver does there.' }];
  }
  if (scene.id === 'edge-cases') return [{ title: 'Check the edge cases', narration: 'Each case below comes from a requirement or from the chosen strategy. Pick one to see its input, its expected answer and what the solver does with it.' }];
  const section = TEMPLATE_SECTIONS.find(item => item.section === scene.id);
  // Template sections carry static information, shown behind the stage's ℹ button rather than as a caption.
  if (section) return [{ title: section.title, narration: section.summary, info: true }];
  if (scene.id === 'trace') {
    if (!run?.frames) return [];
    return run.frames.map((step, i) => ({ title: PHASE_LABEL[step.phase] ?? step.phase ?? '', narration: traceNarration?.[i] ?? (step.message || step.phase || ''), step }));
  }
  return [{ title: scene.title, narration: scene.title }];
}
