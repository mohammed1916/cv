import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sorted values', description: 'An in-order walk lists the BST values in increasing order.' },
    { id: 'move', label: 'Move a pointer', description: 'A small sum moves l right; a large sum moves r left.' },
    { id: 'hit', label: 'Pair found', description: 'The two pointers sum to k.' },
    { id: 'done', label: 'Answer', description: 'Report whether a pair exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'BST and target (JSON object with root and k)',
  url: 'https://leetcode.com/problems/two-sum-iv-input-is-a-bst/',
  complexity: 'O(n) time and O(n) space for the in-order list; O(h) stack space for the walk.',
  question: "Decide whether two different nodes of a binary search tree sum to a target.",
  intuition: "We read the BST in sorted order and move two pointers inward, repeating until the pointers meet or a pair sums to the target.",
  approaches: [
    { name: "In-order with two pointers", intuition: "Flatten the tree in sorted order and move two pointers inward.", time: "O(n)", space: "O(n)" },
    { name: "Hash set during traversal", intuition: "Store seen values and check each complement.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Pair', input: '{"root":[4,2,6,1,3,null,7],"k":9}' },
    { label: 'No pair', input: '{"root":[4,2,6,1,3,null,7],"k":20}' },
    { label: 'Single node', input: '{"root":[3],"k":6}' },
    { label: 'Pair across the root', input: '{"root":[3,1,5],"k":6}' },
    { label: 'Extreme values sum to zero', input: '{"root":[0,-10000,10000],"k":0}' },
    { label: 'No pair, large negative k', input: '{"root":[4,2,6],"k":-100000}' },
    { label: 'Long run: 511 nodes', input: '{"root":[-9707,-9844,524,-9894,-9814,-5557,3665,-9924,-9875,null,-9737,-8499,-4416,3555,7349,null,-9906,null,null,-9770,-9708,-9680,-6080,-4686,273,2941,3657,5804,7990,null,null,null,null,null,null,-9682,-9482,-7034,-5675,-5499,-4572,-506,459,1151,3375,3636,null,4038,6840,7623,8693,null,null,-9600,-9174,-7194,-6610,-6056,-5627,-5502,-4691,-4668,-4545,-1161,114,325,509,1145,1590,3117,3415,3573,null,3772,5258,5905,7111,7537,7949,8616,9982,-9662,-9547,-9294,-8815,-7444,-7127,-6848,-6412,-6069,-5776,-5673,-5563,-5507,null,-5157,null,null,-4641,null,-4529,-2560,-721,93,271,null,null,488,null,559,null,1295,2519,3063,3216,3378,3485,null,null,3670,3851,4586,5411,5904,6612,7041,7347,7454,7608,7655,7954,8241,8677,9870,null,null,-9611,-9566,-9533,-9395,-9206,-9083,-8710,-7908,-7309,-7176,-7054,null,-6759,-6416,-6089,null,null,-6031,-5688,null,null,-5618,null,-5553,null,-5256,-4827,null,null,null,null,-2659,-1837,-993,-541,-387,null,null,null,477,null,547,798,1160,1395,2484,2676,2999,3074,null,3265,null,null,null,3498,null,null,null,null,4063,4753,5410,5439,5879,null,6377,6748,6850,7076,7234,null,null,7497,null,null,null,7899,null,null,8193,8459,null,null,9510,9955,null,null,null,-9548,null,null,-9442,-9305,-9246,null,-9116,-9038,-8712,-8651,-8053,-7535,-7356,-7293,null,-7147,null,null,-6794,null,-6566,null,-6109,-6088,-6039,-5933,null,null,null,null,null,null,-5274,-5172,-5127,-4766,-4322,-2625,-1844,-1555,-1137,-963,null,-508,-425,-198,null,null,534,null,770,1131,null,1192,1368,1483,2144,2506,2541,2849,null,3051,null,null,null,3281,null,3543,null,4146,4618,5097,5392,null,5433,5623,null,null,6110,6571,null,6796,null,6912,7060,7097,7182,7264,null,7532,7665,7937,null,8206,8323,8558,9282,9869,9904,null,null,null,null,null,-9357,null,-9266,null,null,null,null,-8925,-8814,null,null,-8503,-8150,-7981,-7897,-7506,-7440,-7317,-7297,-7242,null,null,null,-6777,null,-6543,-6156,null,null,null,null,null,-5938,-5829,-5478,null,null,null,null,-4828,-4786,-4692,null,-2863,null,null,-2102,null,-1797,-1336,null,null,-970,-751,null,null,-468,-424,null,-173,null,null,578,null,831,1138,null,null,1345,null,null,1510,1723,2148,null,null,2538,2550,2726,null,null,3054,null,3298,null,null,4082,4519,null,4641,4755,5119,null,null,null,null,5550,5677,5961,6313,6412,6589,6771,null,null,7037,null,null,null,null,null,null,7261,7338,null,null,null,7796,null,null,8203,8233,8296,8379,null,null,9052,9434,9745,null,null,9942,-9391,null,null,null,-9005,-8892,null,null,-8558,null,-8425,-8126,-8007,-7960,null,-7612,null,-7455,null,-7415,null,null,null,null,null,null,null,null,null,null,-6243,null,-5952,null,-5846,null,null,-5327,-5107,null,-4788,null,-4719,null,-3404,-2815,-2182,-2050,-1826,-1658,-1409,-1188,null,null,-860,null,null,-446,null,null,null,null,null,637,806,1075,null,null,1339,null,null,null,1681,1833,null,2480,null,null,null,null,null,2834,null,null,null,null,null,4122,4260,4526,null,4728,null,4928,null,5230,5487,5615,null,5787,null,6000,6301,6349,null,6453,null,6608,null,null,6960,null,null,null,null,null,null,7887,8195,null,null,null,null,null,null,null,8781,9056,9392,9493,9739,9811,null,null,null,null,null,-8930,null,null,null,null,-8452,-8367,-8132,null,-8038,null,null,null,-7802,-7560,null,null,null,-7381,null,null,-5988,null,null,null,null,null,null,-5009,-4805,null,null,-4694,-3634,-2943,-2830,-2677,-2226,null,null,-2007,null,null,-1775,-1647,null,null,-1259,null,null,-830,null,null,null,711,null,null,988,1089,null,1343,1631,1718,1776,1834,2216,null,2805,2845,4106,null,4235,4506,null,4572,null,null,4767,4959,5216,null,null,null,null,null,5759,null,null,6093,6140,null,null,null,null,6521,null,null,null,null,null,null,null,null,8713,8942,null,9210,9324,9401,null,null,9654,null,null,9816,-8965,null,null,null,-8409,-8268,-8144,null,null,null,-7864,-7796,-7567,null,null,null,null,null,null,-4858,-4809,null,null,-4693,-3945,-3596,-3216,-2884,-2850,null,-2783,null,-2543,-2220,null,-1930,-1778,-1682,-1652,-1585,null,-1195,null,null,null,null,868,1052,null,null,null,null,1620,null,null,null,1736,null,null,1945,2198,2433,2752,null,null,null,null,null,4186,null,4265,null,null,null,null,null,4954,5017,null,null,5740,null,6073,null,null,6170,null,6533,null,null,null,9019,null,null,null,9387,null,9417,null,9663,null,9846,null,null,null,-8377,null,null,null,null,-7878,-7817,null,null,null,null,null,null,null,null,null,null,-4176,-3661,-3605,-3592,-3299,-3123,null,null,null,null,null,-2741,null,-2421,null,null,null,null,null,null,null,null,null,null,-1611,null,null,null,null,902,null,null,null,null,null,null,1925,2053,null,null,2405,2477,2732,null,null,null,null,4473,null,null,null,5066,5737,null,6011,6079,null,6243,null,null,8978,null,null,null,null,null,null,null,null,null,null,null,null,null,-7827,null,-4223,-4167,-3880,null,-3623,null,null,null,-3312,-3229,null,-2951,null,null,-2527,-2285,null,null,null,null,1860,1940,null,null,null,2422,null,null,null,null,4338,null,null,null,null,null,null,6026,null,null,null,6269,8948,null,-7836,null,-4290,null,null,null,null,-3669,-3625,null,null,null,null,null,-3004,null,null,null,-2312,-2277,1844,null,null,null,null,null,4266,4383,null,null,null,null,null,null,-7861,null,-4300,null,null,null,null,null,-3071,null,null,null,null,-2235,null,null,null,4269,null,4432,null,null,null,null,null,null,null,null,null,4279],"k":9999}' },
  ],
}

export default function TwoSumBst() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Sorted values from the in-order walk" length={step.sorted.length} active={-1}
      valueAt={i => step.sorted[i]}
      roleAt={i => (i === step.l && i === step.r ? 'l = r' : i === step.l ? 'l' : i === step.r ? 'r' : '')} />
    <output aria-label="Pointer sum">{step.sum === null || step.sum === undefined ? `Target ${step.k}` : `${step.sorted[step.l]} + ${step.sorted[step.r]} = ${step.sum} (target ${step.k})`}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why two pointers:</strong> the in-order values are sorted, so the same argument as a sorted array search applies.</p>
  </>} />
}
