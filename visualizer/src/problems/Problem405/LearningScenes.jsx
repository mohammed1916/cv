// Guided-story scenes for Convert to Hex. Every picture is drawn from frames of the same trace the walkthrough uses.
import HexConversionScene from './HexConversionScene';
import { buildTrace, parseInput } from './algorithm';

// Own sample inputs for scenes that need a case the current run may not reach.
const NEGATIVE_SAMPLE = '-2';
const POSITIVE_SAMPLE = '255';
const EDGE_INPUTS = {
  'edge-zero': '0',
  'edge-negative': '-2',
  'edge-min-int': '-2147483648',
};

// Frame phases each implementation scene walks through.
const IMPLEMENTATION_PHASES = {
  'impl-start': 'init',
  'impl-digit': 'digit',
  'impl-shift': 'shift',
  'impl-done': 'done',
};

const TEXT = {
  'input-output': 'The input is a 32-bit signed integer. The output is its hexadecimal text in lowercase, with no leading zeros, and "0" when the number is zero.',
  'expected-answer': 'Every hex digit stands for four bits. The answer is the sequence of these digits, most significant first, for the 32-bit pattern of the number.',
  'req-two-complement': 'A negative number is written in two\'s complement. Adding 2^32 gives the unsigned value with the same 32 bits, so the same digit method works for it.',
  'req-nibble': 'The lowest four bits of the working value give the next digit. Dividing by 16 then removes those four bits, so the next digit is taken from what remains.',
  'impl-start': 'Start by reading the number and preparing the digit alphabet. Negative values are shifted into their unsigned form before any digit is taken.',
  'impl-digit': 'The lowest four bits are looked up in the digit alphabet and appended. This is the least significant digit that is still missing from the answer.',
  'impl-shift': 'Dividing by 16 removes the four bits just used. The loop keeps going while the working value is above zero.',
  'impl-done': 'The collected digits are in reverse order, so they are reversed before the string is returned.',
  'edge-zero': 'Zero has no set bits to walk through, so the loop never runs and the answer is the single digit "0". Without this check the loop would produce an empty string.',
  'edge-negative': 'The number -2 becomes 2^32 - 2 in its unsigned form. Its bits are all ones except the last one, so every digit is f except the final e.',
  'edge-min-int': 'The smallest 32-bit value has only its top bit set. Its unsigned form is 2^31, so the answer starts with 8 and has seven zeros after it.',
  'chosen-strategy': 'The method takes one nibble per loop step, for at most eight steps because a 32-bit value has eight hex digits. It needs no bit-by-bit scan and no string arithmetic.',
};

// Finds the first frame of the given phase in the run, or in an authored sample run when the run never reaches it.
function pickFrame(run, phase, fallbackInput) {
  const own = run.frames.find(frame => frame.phase === phase);
  if (own) return { run, frame: own };
  const sample = traceFor(fallbackInput);
  return { run: sample, frame: sample.frames.find(frame => frame.phase === phase) };
}

function traceFor(input) {
  return buildTrace(parseInput(input));
}

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const phase = IMPLEMENTATION_PHASES[scene.id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    return frames.map(frame => ({ title: scene.title, narration: `${TEXT[scene.id]} ${frame.message}`, frame }));
  }
  const text = TEXT[scene.id];
  return text ? [{ title: scene.title, narration: text }] : [];
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (!run) return null;

  const phase = IMPLEMENTATION_PHASES[id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    if (!frames.length) return <p>This step does not run for the current input.</p>;
    return <ol>{frames.map((frame, index) => <li key={index}>
      <HexConversionScene run={run} step={frame} />
    </li>)}</ol>;
  }

  if (id === 'req-two-complement') {
    const { run: sample, frame } = pickFrame(run, 'twos', NEGATIVE_SAMPLE);
    return <HexConversionScene run={sample} step={frame} />;
  }

  if (id === 'req-nibble') {
    const { run: sample, frame } = pickFrame(run, 'digit', POSITIVE_SAMPLE);
    return <HexConversionScene run={sample} step={frame} />;
  }

  if (EDGE_INPUTS[id]) {
    const sample = traceFor(EDGE_INPUTS[id]);
    const done = sample.frames[sample.frames.length - 1];
    return <section aria-label="Edge example">
      <p>Input <output>{sample.input}</output> gives <output>{sample.result}</output>.</p>
      <HexConversionScene run={sample} step={done} />
    </section>;
  }

  return null;
}
