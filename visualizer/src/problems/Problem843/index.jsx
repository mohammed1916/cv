import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, matchCount } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'All words are candidates for the secret.' },
    { id: 'choose', label: 'Pick guess', description: 'Choose the word with the smallest worst-case bucket.' },
    { id: 'ask', label: 'Ask master', description: 'Receive the match count and filter the candidates.' },
    { id: 'done', label: 'Complete', description: 'Report whether the secret was found in time.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Words, secret and guess budget (JSON)',
  url: 'https://leetcode.com/problems/guess-the-word/',
  complexity: 'Each round costs O(W^2 * L) to score all candidates and the candidate list shrinks every round. Reduced version: the hidden master is simulated by supplying the secret in the input.',
  question: "Find a secret word from a list using a guess oracle that reports how many letters match, within a limited number of guesses.",
  intuition: "We pick the guess that splits the candidates most evenly, ask the master, and repeat with the matching words until the secret is found or guesses run out.",
  approaches: [
    { name: "Minimise the worst bucket", intuition: "Guess the candidate whose worst-case group of remaining words is smallest, then keep only words that match the reply.", time: "O(w^2 * L) for w words", space: "O(w)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"words":["acckzz","ccbazz","eiowzz","abcczz"],"secret":"acckzz","allowedGuesses":10}' },
    { label: 'Larger list', input: '{"words":["gaxckt","trlccr","jxwtrh","xzsxuw","xjzcrf","pzvnqn","brnrbz","ydcmxe","wyqwck","edfrch"],"secret":"xjzcrf","allowedGuesses":10}' },
    { label: 'Tight budget', input: '{"words":["abcdef","abcdez","abcdzz","abczzz","abzzzz","azzzzz"],"secret":"azzzzz","allowedGuesses":2}' },
    { label: 'Single word', input: '{"words":["a"],"secret":"a","allowedGuesses":1}' },
    { label: 'Equal match counts', input: '{"words":["ab","cd","ef"],"secret":"ef","allowedGuesses":3}' },
    { label: 'Thirty words, full budget', input: '{"words":["uiijfy","hngnte","tzdumu","cxofek","dpdvtd","dhxifw","xayqfa","qtiual","smvpzf","zmmuwe","udubxg","hkfwwv","zrskah","gpqfby","dcrxfp","rngrel","cahgss","hdpsza","akqkcf","cfdcfh","zapwqb","julgfa","reduau","dwizhj","mkdxvi","ymfxxg","nhljxc","vjaaoh","cvvhow","haigbz"],"secret":"uiijfy","allowedGuesses":30}' },
    { label: 'Long run: ten words', input: '{"words":["bech","hgdh","adfh","bedc","cfff","bcdc","hdcg","ehab","cbha","efde"],"secret":"cfff","allowedGuesses":10}' },
  ],
}
export default function GuessTheWord() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Candidate words" length={step.cand.length} active={step.guess ? step.cand.indexOf(step.guess) : -1} valueAt={i => step.cand[i]}
      roleAt={i => (step.guess && step.m !== undefined && step.cand[i] !== step.guess ? `${matchCount(step.cand[i], step.guess)} match` : '')} />
    {step.worst && <IndexedSequence label="Largest bucket per candidate (smaller is better)" length={step.worst.length} active={step.cand.indexOf(step.guess)} valueAt={i => step.worst[i]} />}
    <output aria-label="Guesses">Guesses used: {step.guesses} / {run.input.allowed}{step.m !== undefined ? ` | last match count ${step.m}` : ''}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why minimax:</strong> a guess partitions candidates by match count with it. The worst case is the biggest group, so choosing the guess with the smallest largest group shrinks the candidates fastest even with unlucky answers.</p>
    <p><strong>Why filtering is exact:</strong> the secret has the observed match count with the guess, so it can only be among words with that same count against the guess.</p>
  </>} />
}
