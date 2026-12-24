import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2828",
  phases: [
    { id: "length", label: "Length", description: "Compare the word count with the length of s." },
    { id: "scan", label: "Scan", description: "Visit each word in order." },
    { id: "compare", label: "Compare", description: "Compare the first letter with s." },
    { id: "result", label: "Result", description: "Report the answer." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "words and s (e.g. {\"words\": [\"alice\",\"bob\",\"charlie\"], \"s\": \"abc\"})",
  url: "https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/",
  complexity: "O(n) time and O(1) extra space, where n is the number of words.",
  question: "Check whether a string equals the first letters of a list of words, in order.",
  approaches: [
    { name: "Compare first letters", intuition: "Build the initials and compare with the string.", time: "O(n)", space: "O(n)" },
    { name: "Walk both in lockstep", intuition: "Compare each word's first character with the string position without building anything.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: "{\"words\": [\"alice\", \"bob\", \"charlie\"], \"s\": \"abc\"}" },
    { label: "Example 2", input: "{\"words\": [\"an\", \"apple\"], \"s\": \"a\"}" },
    { label: "Example 3", input: "{\"words\": [\"never\", \"gonna\", \"give\", \"up\", \"on\", \"you\"], \"s\": \"ngguoy\"}" },
    { label: "Single word", input: "{\"words\":[\"a\"],\"s\":\"a\"}" },
    { label: "Repeated word", input: "{\"words\":[\"ab\",\"ab\"],\"s\":\"abab\"}" },
    { label: "Longest word", input: "{\"words\":[\"abcdefghij\"],\"s\":\"j\"}" },
    { label: "Long run: 100 seeded words", input: "{\"words\":[\"j\",\"kz\",\"nob\",\"ofaz\",\"ruzaf\",\"slydgd\",\"vaxghmt\",\"wrwjgtkz\",\"zivmhczox\",\"axupilobaf\",\"d\",\"ed\",\"hur\",\"ijqz\",\"lapcl\",\"mpofmj\",\"pgninqt\",\"qvmlozil\",\"tmlopixad\",\"ubkpqpmpgz\",\"x\",\"yh\",\"byh\",\"engb\",\"fefet\",\"itehun\",\"jkditwr\",\"mzclufgz\",\"nqbovmvmj\",\"qfarwvkbmt\",\"r\",\"un\",\"vcx\",\"ytwb\",\"zivez\",\"czuhat\",\"dotkbap\",\"gfsncjel\",\"hurqdstyr\",\"klqtczinul\",\"l\",\"or\",\"pgn\",\"sxmd\",\"tmlgh\",\"wdkjgx\",\"xsjmhgn\",\"ajinipcx\",\"byhqjwrmx\",\"epgtkfizaf\",\"f\",\"iv\",\"jkd\",\"mbcf\",\"nqbgn\",\"qhajod\",\"ryzmpml\",\"unypotaj\",\"xexspcpyd\",\"ytwvqjglgz\",\"b\",\"cz\",\"fqt\",\"gfsf\",\"jwrit\",\"klqluh\",\"ncpovqj\",\"ororwzyv\",\"rinsxgpkj\",\"sxmvypezmt\",\"v\",\"wd\",\"zuj\",\"ajih\",\"dahkb\",\"epgncn\",\"hgfobwh\",\"ivercdwj\",\"lmdudmnwr\",\"mdcxevclul\",\"p\",\"qj\",\"tyz\",\"upyh\",\"xexkh\",\"yvwnit\",\"bkvqjaf\",\"cbutkjwv\",\"fqtwlqlkx\",\"ghszkzaxaf\",\"j\",\"kn\",\"ncp\",\"otoj\",\"rinmp\",\"uzmpox\",\"volspgf\",\"yfktqnuh\",\"zujwrwjwd\",\"clizsfyjgz\"],\"s\":\"kzctcvurafihsjaxqnmhkrulstyhktgbwfczslozmjurqbivgjwvirkfohilibwnknwhkvabofijibqtutifmlqzufmpsfaxcvot\"}" },
  ],
};

const cell = { padding: "4px 8px", borderBottom: "1px solid var(--surface2)", color: "var(--text)" };

// Each word's first letter lined up against the matching letter of s.
function PairTable({ words, s, step }) {
  const rows = words.map((word, i) => ({ word, first: word[0], target: s[i] ?? "-", state: step.roles?.[i] ?? "" }));
  return <table aria-label="Word first letters against s" style={{ borderCollapse: "collapse", width: "100%" }}>
    <thead><tr>{["index", "word", "first letter", "s letter", "match"].map(h => <th key={h} scope="col" style={{ ...cell, textAlign: "left", borderBottom: "2px solid var(--border, currentColor)" }}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i} data-current={step.active === i} style={{ background: step.active === i ? "var(--surface2)" : "transparent" }}>
      <td style={cell}>{i}</td><td style={cell}>{r.word}</td><td style={cell}><strong>{r.first}</strong></td><td style={cell}><strong>{r.target}</strong></td>
      <td style={cell}>{r.state === "mismatch" ? "no" : r.state === "match" ? "yes" : step.active === i ? "checking" : "-"}</td>
    </tr>)}</tbody>
  </table>
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="words"
            length={step.values.length}
            valueAt={i => String(step.values[i])}
            active={step.active ?? -1}
            roleAt={i => step.roles?.[i] ?? ""}
          />
          <PairTable words={step.values} s={run.input.s} step={step} />
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2828Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => <p>{step.detail}</p>}
    />
  );
}
