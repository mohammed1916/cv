import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Copy array', description: 'Work on a copy with a budget of one change.' },
    { id: 'scan', label: 'Compare pair', description: 'Check each adjacent pair from left to right.' },
    { id: 'fix', label: 'Spend the change', description: 'Lower the left value or raise the right one.' },
    { id: 'fail', label: 'Second descent', description: 'Two descents cannot be fixed by one change.' },
    { id: 'done', label: 'Answer', description: 'The array can be made non-decreasing.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Array (JSON array of integers)',
  url: 'https://leetcode.com/problems/non-decreasing-array/',
  complexity: 'O(n) time and O(n) space for the working copy.',
  question: "Decide whether one change to an array can make it non-decreasing.",
  approaches: [
    { name: "Single violation check", intuition: "Count the places where a value drops below its predecessor and decide whether one adjustment repairs them.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Fixable', input: '[5,7,3,9]' },
    { label: 'Early drop', input: '[2,1,4,6]' },
    { label: 'Two drops', input: '[8,5,2]' },
    { label: 'Single value', input: '[1]' },
    { label: 'Equal values', input: '[3,3,3]' },
    { label: 'Largest drop', input: '[100000,-100000]' },
    { label: 'Long run: 500 values', input: '[-97011,9316,79897,84300,38109,-71261,-8215,35116,66520,-12844,9853,31861,-63451,-27635,25199,-42231,92309,46245,86161,59312,14609,-35240,-66808,-51170,4060,-16097,6820,12316,-89673,5478,20398,47729,-75255,-19244,92158,-58658,-44195,88283,90174,-47222,-38545,-9483,40059,75350,-13190,88580,31034,17241,39860,88780,67640,18643,-79304,-74181,28454,79482,66179,93953,-17732,76627,48707,-98320,3369,34806,-80930,37021,30041,-88326,56396,60889,-46279,66167,-90892,-43013,-76270,-28468,49453,-58928,84828,98022,-13336,76970,4075,95007,59369,-37203,-31956,64883,-29856,16912,-41090,-24956,-45331,38765,27422,73995,16989,58721,95089,29988,-63218,19281,-82756,98710,4594,-33634,46377,66847,-55532,11105,64961,97759,-77904,-92599,-3789,-92269,-71738,-65763,-43755,-96808,12,-4256,-42484,48775,19482,13947,42868,61756,15316,-66444,82260,-70687,94466,-75301,-50206,-80459,-26358,66623,-76685,-47308,-15741,-48683,38109,-62971,-48248,13957,92759,-30781,-32559,-45056,-77958,-67842,32591,-17013,-35886,-27444,54343,-41041,-65802,67343,-79626,-24282,90331,-44761,-65635,-52936,-63743,91323,33809,-6141,-49524,25032,-70999,27981,76727,47125,-17323,-12727,33990,-54137,-32132,-44832,-82479,66509,48347,-68972,49100,79271,93416,47554,78279,-7561,27715,46590,-54457,-68208,-30347,-65226,-99618,-52857,-56709,33156,81326,55990,84625,-73569,-51602,-46532,62994,-33389,73512,84496,79939,-93037,32025,82118,97586,-51816,-13176,-22292,-44141,85415,58393,74691,-23336,-52540,61862,-96961,33193,35005,-99400,91916,76724,-77237,-67852,-56152,-94562,34147,90237,-77,96313,-88143,91358,99038,35782,35265,84950,-2321,-22591,-72288,22946,7551,71517,-16499,845,-26146,-80373,-81450,-34788,-57617,-19427,47746,-44448,65110,85803,-14245,-33494,11939,-88390,-59186,36236,-45762,15174,47490,-21465,81651,-58722,24903,-94488,8754,-20461,-58770,-80484,-9543,-37423,-34583,74934,-80800,-63016,-53334,-69305,2177,-97063,-86922,-11672,-6308,-90723,-62240,11492,-72091,-79412,-78655,70277,-98696,65918,-65415,-18431,-80774,-19469,-3150,-39121,12859,-83763,-79676,-4151,11752,67069,77116,62754,-20086,13958,-22697,-6733,-25140,83280,-2971,-6672,-40340,-27864,6784,71589,61414,97558,16524,9439,45312,28972,85763,67241,-38061,-34278,-2499,-46305,24521,52670,1234,-56638,47285,89961,-99494,-61723,-17908,-51538,1449,-38942,58269,92750,-83865,-14630,10750,91854,42665,93798,-81706,-11365,25560,22559,-37524,66491,-20156,47258,-12865,2747,21003,14150,42385,-55664,59295,12488,-1181,-14258,-21270,98427,-57666,-2470,-37415,-43606,-87653,-73853,45215,-25445,-43352,-11332,-18760,50339,95208,-30312,19613,-75386,51945,44887,-53612,-83890,-28115,82963,-89357,72906,24454,2149,-90218,-96081,75474,-3328,-23584,-6670,27881,45620,-88059,-88186,6969,6015,-31850,-35103,-34477,-10738,63244,50673,29061,515,71016,1293,8414,-65728,53846,8849,-47177,-45778,75996,-10587,-61350,1448,-94800,-47368,-68475,62112,15451,31667,-23070,-8179,-28023,89853,62428,56589,-18231,-10658,-51692,-25850,12011,2034,-33412,-8234,-85114,-93922,92577,-42541,99787,-10957,74104,80193,-10319,87354,32193,-29193,41416,3478,83202,30653,58189,38737,56484,-89092,81050,-69713,89644,-25072,-44724,-71518,-34949,-23114,50303,-39518,24439,72839,-19050,57828,12622,93149,-22045,93730,6921]' },
  ],
}

export default function NonDecreasing() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Working copy (changes spent so far)" length={step.a.length} active={step.index}
      valueAt={i => step.a[i]}
      roleAt={i => (step.fixed === i ? 'changed' : i === step.index - 1 ? 'l' : i === step.index ? 'r' : '')} />
    <output aria-label="Changes spent">{`Changes spent: ${step.changes} of 1`}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why the choice:</strong> lowering the left value helps when the value before it is small; otherwise raising the right value is the only change that keeps the order.</p>
  </>} />
}
