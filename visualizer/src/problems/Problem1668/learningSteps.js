// Pure scene logic for the guided story. No JSX here; every beat is drawn from the same run the walkthrough uses.

// Authored example inputs. None is copied from a problem statement.
export const EXAMPLES = [
  { id: 'absent', label: 'Word absent', input: { sequence: 'mnopqr', word: 'ab' } },
  { id: 'overlap', label: 'Overlapping copies', input: { sequence: 'xabaabax', word: 'aba' } },
  { id: 'longer', label: 'Word longer than sequence', input: { sequence: 'abc', word: 'abcd' } },
  { id: 'single', label: 'Single letter', input: { sequence: 'q', word: 'q' } },
  { id: 'whole', label: 'Whole sequence repeated', input: { sequence: 'dodo', word: 'do' } },
  { id: 'worked', label: 'Worked run', input: { sequence: 'mqmqmqzmq', word: 'mq' } },
];

// The edge cases named in the requirement scenes.
export const EDGE_EXAMPLES = EXAMPLES.filter(example => ['absent', 'overlap', 'longer', 'single', 'whole'].includes(example.id));

const IMPLEMENTATION_PHASE = { 'impl-start': 'start', 'impl-try': 'try', 'impl-found': 'found', 'impl-done': 'done' };

const copies = (word, k) => (k === 0 ? 'no copies (the empty text)' : `${k} back-to-back cop${k === 1 ? 'y' : 'ies'} of "${word}"`);

function frameNarration(frame, { word, sequence }) {
  const k = frame.snapshot?.k ?? 0;
  switch (frame.phase) {
    case 'start':
      return `${frame.message} The loop begins at this top count and moves down one copy at a time. No string search has happened yet.`;
    case 'try':
      return `${frame.message} The candidate is ${copies(word, k)}, and the check is a plain substring search of "${sequence}". A yes ends the search, while a no moves the count down by one.`;
    case 'found':
      return `${frame.message} The loop returns at once, so no smaller count is tested. Every count above this one was already missing.`;
    case 'done':
      return `${frame.message} This value is the largest count that fits, which is what the problem asks for.`;
    default:
      return frame.message;
  }
}

const TEXT = (run, { top, result, hit }) => {
  const { sequence, word } = run.input;
  return {
    'input-output': `The input is a sequence of ${sequence.length} letters and a word of ${word.length} letters, both lowercase. The output is the largest number of times the word can be repeated back to back and still appear inside the sequence. For this input the answer is ${result}.`,
    'expected-output': `The answer for this input is ${result}. ${result > 0 ? `The text ${word.repeat(result)} appears in the sequence, and one more copy does not.` : 'No copy of the word appears, so the answer is 0.'} Zero is always a valid answer because the empty text appears everywhere.`,
    'req-absent': `Sometimes the word does not appear in the sequence at all. Then no count of one copy or more can fit, and the answer is 0. ${hit ? `Here "${word}" does appear, so the answer is ${result}.` : `Here "${word}" does not appear, so the answer is 0.`}`,
    'req-overlap': 'Copies may share letters: the end of one copy can be the start of the next. The check looks at the full repeated text, so an overlap like abaaba still counts as two copies of aba. Count the copies by the text that must appear, not by separate placements.',
    'req-longer': `A word longer than the sequence cannot fit even once. The top count is the sequence length divided by the word length, rounded down, which is ${top} here. With a top of 0 the loop goes straight to the empty candidate and the answer is 0.`,
    'req-single': 'With a one-letter sequence and a one-letter word, the top count is 1. The only test is whether the two letters match. A match gives 1, and no match gives 0.',
    'req-whole': 'The whole sequence can be one repeated word, as in dodo built from do. Then the top count equals the sequence length divided by the word length exactly, and the very first test already succeeds.',
    'req-contiguous': 'The copies must sit next to each other with no letters in between. Text such as abxab does not contain abab, even though both a and b appear in order, so the check is a substring check and not a subsequence check.',
    'req-largest-first': 'The problem asks for the largest count, so the search starts there. Because a count that is missing rules out every larger count, the first one found while counting down is the maximum.',
    'req-zero': 'The empty candidate is always found, so the search always returns an answer. In the worst case the loop runs down to zero and returns 0.',
    'intuition-grow': 'Think of the candidates as word, then word twice, then word three times. Each candidate is the previous one with one more copy added at the end, so the candidates only get longer.',
    'intuition-count-down': 'Start from the most copies that could possibly fit and go down. The first candidate that appears is the largest one that appears at all, so the search can end there.',
    'intuition-stop': 'A candidate that is missing proves that every longer candidate is missing too, since a longer one contains the shorter one. That is why the search does not need to test the counts below the first hit.',
    'alt-count-up': 'Count up from one copy and remember the last count that appears. A missing count rules out all larger counts, so stopping at the first miss is safe. The method is correct, but it tests the small counts first and needs one extra failed check at the end.',
    'alt-every-start': 'Try every start position in the sequence and count how many copies follow it. This is correct, but several start positions can rescan the same letters, so the work repeats. The count-down method avoids that by asking one question per count.',
    'alt-test-all': 'Test every count from the top down to one and keep the largest one that appears. This checks the same candidates as the chosen method, but it keeps going after the answer is already known. The extra checks change nothing.',
    'chosen-count-down': 'Choose the count-down search. It tries the largest count first, stops at the first match, and needs only the string checks between the top count and the answer. Each check is one substring search of the sequence.',
  }[run.scene];
};

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const { sequence, word } = run.input;
  const top = Math.floor(sequence.length / word.length);
  const result = run.result;
  const hit = sequence.includes(word);

  const implementation = IMPLEMENTATION_PHASE[scene.id];
  if (implementation) {
    const frames = run.frames.filter(frame => frame.phase === implementation);
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: frameNarration(step, { word, sequence }), step }));
    return [{ title: scene.title, narration: `This step does not run for this input. The loop ${implementation === 'found' ? 'never found a matching count' : 'did not need this phase'}, so the answer is ${result}.` }];
  }

  const text = TEXT({ ...run, scene: scene.id }, { top, result, hit });
  if (!text) return [{ title: scene.title, narration: scene.title }];
  return [{ title: scene.title, narration: text }];
}
