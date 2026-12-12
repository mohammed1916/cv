// Guided-learning stages shared by every problem that has alternatives and a template.
// Pure JS (no JSX) so learning-step code can import it. Each template section is its own stage;
// the stage ids are template-similar, template-code, template-changes and template-patterns.

export const TEMPLATE_SECTIONS = [
  { section: 'similar', stageId: 'template-similar', label: 'Similar', title: 'Similar problems',
    summary: 'Problems that use the same idea, with the pattern each one shares with this template.' },
  { section: 'code', stageId: 'template-code', label: 'Template', title: 'Template code',
    summary: 'One reusable Python template. Each alternative in the earlier stages is a variant of this shape.' },
  { section: 'changes', stageId: 'template-changes', label: 'Changes', title: 'What changes between problems',
    summary: 'The parts of the template that change when a similar problem asks something slightly different.' },
  { section: 'patterns', stageId: 'template-patterns', label: 'Patterns', title: 'Common patterns',
    summary: 'Loops, recursion, index checks, null checks and fallbacks that appear in the template.' },
];

const PHASE_LABEL = { start: 'Start', prefix: 'Prefix', suffix: 'Suffix', check: 'Check', try: 'Try', done: 'Done' };

// The stages of a problem's guided pipeline: problem, alternatives, the four template stages, implementation.
// The template stages sit after the alternatives and before the implementation (and the edge cases, when present).
export function buildGuidedStages({ definition, alternatives = [] }) {
  const approaches = definition.approaches ?? [];
  return [
    { id: 'problem', label: 'Problem', title: 'Understand the problem', group: 'global',
      scenes: [{ id: 'overview', title: 'The question' }] },
    { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', group: 'branch',
      scenes: [
        { id: 'alt-main', title: approaches[0]?.name ?? 'Main approach' },
        ...alternatives.map(alt => ({ id: `alt-${alt.id}`, title: alt.name })),
      ] },
    ...TEMPLATE_SECTIONS.map(item => ({ id: item.stageId, label: item.label, title: item.title, group: 'branch',
      scenes: [{ id: item.section, title: item.title }] })),
    { id: 'implementation', label: 'Implement', title: 'Trace the algorithm', group: 'branch',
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
    approaches: buildApproaches(args),
    stages: buildGuidedStages(args),
  };
}

// The narration beats for one scene. Trace beats come from the run: one beat per recorded frame.
export function guideBeats(scene, { definition, alternatives = [], run, traceNarration }) {
  const approaches = definition.approaches ?? [];
  if (scene.id === 'overview') return [{ title: 'The question', narration: definition.question ?? '' }];
  if (scene.id === 'alt-main') return [{ title: approaches[0]?.name, narration: approaches[0]?.intuition ?? '' }];
  if (scene.id.startsWith('alt-')) {
    const alt = alternatives.find(item => `alt-${item.id}` === scene.id);
    return alt ? [{ title: alt.name, narration: alt.intuition }] : [];
  }
  const section = TEMPLATE_SECTIONS.find(item => item.section === scene.id);
  if (section) return [{ title: section.title, narration: section.summary }];
  if (scene.id === 'trace') {
    if (!run?.frames) return [];
    return run.frames.map((step, i) => ({ title: PHASE_LABEL[step.phase] ?? step.phase ?? '', narration: traceNarration?.[i] ?? (step.message || step.phase || ''), step }));
  }
  return [{ title: scene.title, narration: scene.title }];
}
