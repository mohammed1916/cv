import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HashMapView from '../../components/shared/HashMapView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with zero valid pairs.' },
    { id: 'group', label: 'Group', description: 'Collect suffixes under each first letter.' },
    { id: 'pair', label: 'Compare letters', description: 'Count suffixes unique to each of two groups.' },
    { id: 'done', label: 'Total', description: 'Report the number of valid ordered pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Names as JSON: {"ideas": [...]}',
  url: 'https://leetcode.com/problems/naming-a-company/',
  complexity: 'O(n * L + k^2 * n) time for n names of length L and k distinct first letters. The visualization caps input at 30 names.',
  question: "Given startup ideas as pairs of words, count valid name pairs where swapping the first letters gives two names that are not already ideas.",
  approaches: [
    { name: "Group by first letter", intuition: "Group the ideas by first letter and count pairs of groups whose suffixes do not overlap.", time: "O(n * L + k^2 * n)", space: "O(n * L)" },
  ],
  examples: [
    { label: 'Own: three drinks', input: '{"ideas":["tea","latte","mocha"]}' },
    { label: 'Own: four short names', input: '{"ideas":["ox","box","fox","cox"]}' },
    { label: 'Two names, anagram', input: '{"ideas":["ab","ba"]}' },
    { label: 'Three names, repeated letters', input: '{"ideas":["aa","ab","ba"]}' },
    { label: 'Thirty names, length 8', input: '{"ideas":["mbbyoeif","pzzucegg","jfykmoyi","cvkpwyyc","prgpnmxz","szvmcfds","rtkmgzbb","hpvssvna","prgvtrbs","qwpddwgt","ayvsmctx","qgpvcsns","bgljftti","cpatroxu","dyjtaira","qlaodetn","eadgexsx","vcjdamsu","hjbmcecs","xvvkwmcm","vzrwhojm","vemyiolg","idaghkbi","eyiqbptd","kpjungxd","copmpgdf","usinmwkf","gefglcdn","asnahqfa","uxjbuuci"]}' },
    { label: 'Long run: 20 names', input: '{"ideas":["aagdb","begg","abbbcbg","ddgc","fc","gggaee","edd","gfgfdaba","efcdbg","ac","ffffda","ebffea","egeaaf","fag","fdafgeb","fafdea","dcb","fcaeafe","gfagc","aceaeda"]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Valid pairs so far">{`Valid ordered pairs so far: ${step.result}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function NamingCompany() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Swapping first letters only changes two names, and only the suffix set of each group matters. Two groups contribute the suffixes that appear in one group but not the other.</p>
    <p>A pair is counted in both orders, so each unordered letter pair adds twice its product of unique suffix counts.</p>
  </>} />
}
