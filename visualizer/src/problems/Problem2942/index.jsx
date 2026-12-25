import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: "setup", label: "Setup", description: "Start with an empty answer list." },
    { id: "loop", label: "Scan", description: "Visit each word in order." },
    { id: "check", label: "Check", description: "Test whether x appears in the word." },
    { id: "record", label: "Record", description: "Store the index of a matching word." },
    { id: "done", label: "Result", description: "Return the collected indices." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object: {"words": ["leet", "code"], "x": "e"}',
  url: "https://leetcode.com/problems/find-words-containing-character/",
  complexity: "O(total length of words) time and O(n) space for n words. The visualization caps input at 50 words of up to 50 letters.",
  question: "Return the indices of the words that contain a given character.",
  approaches: [
    { name: "Linear scan", intuition: "Check each word for the character and record its index when found.", time: "O(total length)", space: "O(answer)" },
  ],
  examples: [
    { label: 'Letter in two of three words', input: '{"words":["abc","xyz","ax"],"x":"a"}' },
    { label: "Second example", input: '{"words": ["abc", "bcd", "aaaa", "cbc"], "x": "a"}' },
    { label: 'One letter word', input: '{"words":["q"],"x":"q"}' },
    { label: 'No match', input: '{"words":["abc","def"],"x":"z"}' },
    { label: 'Repeated letters', input: '{"words":["aaaa","aa","ba"],"x":"a"}' },
    { label: 'Long run: 50 words', input: '{"words":["iioffjbjg","uoewhz","mtciwjhipqj","imiciontf","agdaekjco","uzlcrpeigwho","qsxpnr","bpojyn","wkxipmypmyd","zrlarruzdfg","bjfyuneeca","zhtfzgifvxhc","kkvrzdnxvmmu","ihwfpg","lqhmelih","xffxhilnycfm","rhxarhxcjjf","piezbanpmczt","aqbpterhj","nmwmaserf","egohoaqdq","vkibtqcgpao","zlutijatt","alxcxjqus","zpnhxwgyz","zlxrfeoahcr","ixrrvwkpegg","ssgupuhqm","auessfmgun","upnrabcuhdc","niwvfzz","ohunzicgo","bvmkhnryhde","gsthnduogax","dedmnlgzovhw","zctrrdnlqgf","bgnexvo","sxrcaiocwqr","juidwyq","urwgnhjrmvw","urcbapk","gdqsppwbyyr","epvxusq","sqzgwgglsugp","ipugtvhcbsj","gjmqkxchjdd","dhyljmos","hdnuwbjvkksx","ddkswnmzp","kvxtripk"],"x":"q"}' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="words"
            length={run.input.words.length}
            valueAt={(i) => run.input.words[i]}
            active={step.index}
            roleAt={(i) => (step.result.includes(i) ? "match" : "")}
          />
          <p>Character x = "{run.input.x}" · answer so far: [{step.result.join(", ")}]</p>
        </>
      )

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function FindWordsContainingVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
