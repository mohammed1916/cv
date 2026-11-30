// The one place that names the visualisation modes. Every algorithm workspace imports these values, so changing
// a label, adding a mode, or changing the default happens here and applies to every problem at once.
export const MODE_OFF = 'off';
export const MODE_STEPS = 'steps';

// Shown in the learning-mode selector, in order. `value` is stored by the workspace; `label` and
// `subtitle` are what the learner reads, and `icon` names an inline SVG in LearningModeSwitch.
export const MODE_OPTIONS = [
  { value: MODE_OFF, label: 'Interactive Lab', subtitle: 'Explore & experiment', icon: 'lab' },
  { value: MODE_STEPS, label: 'Guided Walkthrough', subtitle: 'Watch & understand', icon: 'guided' },
];

export const DEFAULT_MODE = MODE_OFF;

// The step-by-step mode plays one explanation beat per operation. The workspace turns it into the "why" sequence.
export const modeIsDirected = mode => mode !== MODE_OFF;
