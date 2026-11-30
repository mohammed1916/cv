// The one place that names the visualisation modes. Every algorithm workspace imports these values, so changing
// a label, adding a mode, or changing the default happens here and applies to every problem at once.
export const MODE_OFF = 'off';
export const MODE_STEPS = 'steps';

// Shown in the mode switch, in order. `value` is stored by the workspace; `label` is what the learner reads.
export const MODE_OPTIONS = [
  { value: MODE_OFF, label: 'Visuals & custom inputs' },
  { value: MODE_STEPS, label: 'Step-by-step' },
];

export const DEFAULT_MODE = MODE_OFF;

// The step-by-step mode plays one explanation beat per operation. The workspace turns it into the "why" sequence.
export const modeIsDirected = mode => mode !== MODE_OFF;
