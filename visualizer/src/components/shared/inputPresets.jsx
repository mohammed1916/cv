// Input presets: each preset recognises one shape of problem input and draws it with an existing shared component.
// A problem gets an overview by naming its input shape here, not by writing its own picture. Presets reuse the shared
// visuals (IndexedSequence, which already carries the layout and motion styling), so no preset adds CSS.
import IndexedSequence from './IndexedSequence';

const isScalarList = value => Array.isArray(value) && value.length > 0
  && value.every(item => typeof item === 'number' || typeof item === 'string');

export const INPUT_PRESETS = [
  {
    id: 'array',
    // The first list of numbers or strings in the input object (for example { nums: [...] }).
    match(input) {
      const key = Object.keys(input ?? {}).find(name => isScalarList(input[name]));
      return key ? { label: key, values: input[key] } : null;
    },
  },
  {
    id: 'string',
    // A bare string is shown one character per cell.
    match(input) {
      return typeof input === 'string' && input.length > 0 ? { label: 's', values: [...input] } : null;
    },
  },
];

// The overview for a problem's first example: the first preset that recognises its input, or null.
export function presetOverview(definition) {
  let input;
  try { input = JSON.parse(definition.examples?.[0]?.input ?? 'null'); } catch { return null; }
  for (const preset of INPUT_PRESETS) {
    const shape = preset.match(input);
    if (shape) return <IndexedSequence label={shape.label} length={shape.values.length} valueAt={i => shape.values[i]} />;
  }
  return null;
}
