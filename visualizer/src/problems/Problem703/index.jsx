import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import KthStreamView from './KthStreamView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Initial values', description: 'Keep the k largest of the initial numbers.' },
    { id: 'add', label: 'Add value', description: 'Keep the value only if it beats the smallest kept value.' },
    { id: 'done', label: 'Complete', description: 'Return every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Stream (JSON object with k, nums and adds)',
  url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/',
  complexity: 'O(k) per add with this sorted list. A min-heap of size k gives O(log k) per add.',
  question: "Maintain the kth largest value of a stream of numbers as values are added.",
  approaches: [
    { name: "Min-heap of size k", intuition: "Keep only the k largest values; the smallest of them is the kth largest.", time: "O(log k) per add", space: "O(k)" },
  ],
  examples: [
    { label: 'Two kept', input: '{"k":2,"nums":[6,1],"adds":[4,9,3,7]}' },
    { label: 'Single slot', input: '{"k":1,"nums":[5],"adds":[2,8,-1]}' },
    { label: 'No initial values', input: '{"k":1,"nums":[],"adds":[5,-2]}' },
    { label: 'Equal values count separately', input: '{"k":2,"nums":[4,4],"adds":[4,4,9]}' },
    { label: 'Largest k with one add', input: '{"k":200,"nums":[170,-9134,-6611,3808,8198,-4749,-2745,3912,-7310,9362,5317,-6790,-3055,-9742,408,-6406,-2497,9950,-4226,-8970,-2820,-5793,1478,3178,860,7173,-3791,7322,5596,-7919,-1429,-8538,1589,3415,-3098,-3643,5622,-9214,1694,1331,-6526,-119,9667,-8330,2929,757,-6425,-9587,3889,-1177,-3211,2342,-2808,8805,-3267,3001,8681,-2988,6226,-9460,-9912,2220,6799,3210,3302,-9528,-6952,-9692,9567,4128,-7916,9398,-9806,-9548,7141,7607,-9657,82,-594,9824,2420,-9348,7142,1599,-9327,-4076,6149,-435,3547,5704,642,7193,5345,6880,-1405,-1318,3778,890,-9372,-1173,-5054,-2087,-3514,-8371,-7665,-6872,8181,-4487,-8631,-4674,3850,7921,6098,3197,-8586,7124,-429,9614,6067,4046,-5525,-794,-9320,1929,-4425,9560,-6810,6632,547,-8672,5,-4609,738,7595,9521,-3144,-1555,-2224,-5211,197,-7751,-3606,9421,-3887,6984,2024,-4247,-2449,9893,-3271,-612,-7071,-457,1292,-872,9715,-945,-3431,6379,-8877,-9795,6264,-6894,-6207,9983,1437,-7629,-779,-3867,-7929,536,-3223,-6713,-3998,-4809,1123,-3796,516,7864,-8172,-8291,-3059,-4420,8016,5894,-6455,331,-4177,8120,-2966,-9484,-8467,8410,-2016,3420,8138,9781,516,-7215],"adds":[10000]}' },
    { label: 'Long run: 200 adds', input: '{"k":100,"nums":[-1820,2072,1507,-9451,-9314,8853,9682,-3200,4983,3947,-135,-2982,9218,-846,2734,-9331,-3586,9730,-4637,202,-4155,9168,2888,-5479,2554,9879,6590,5998,-7161,-8704,-1279,5072,-1499,1996,9386,1521,-2330,7375,-4227,6446,5039,-538,9079,-5953,9291,-9577,-598,7247,-9448,-3684,3956,-3787,-4321,2661,8882,3875,-5814,8394,-8,-2547,2629,9759,2754,-9898,-9736,-9297,-3178,1705,3785,-8655,-4567,-7108,-6049,-8937,4976,-8653,-8068,7776,5054,-5537,8165,-16,-5656,-2601,-8459,3124,-7426,619,-8255,-3201,-6084,-4038,-7453,4455,-7872,-4689,8864,-7948,2746],"adds":[-9081,5400,-2678,-7373,1462,-311,6126,-7813,2876,-2659,-2470,-9392,8038,-7698,4122,-636,4361,9955,-857,-5660,3362,-4141,7003,-8100,1265,-2051,-1262,-828,-5306,-4996,-1032,3897,542,9197,-4080,-5864,-5956,5538,-8914,3157,4152,6027,-9929,-200,-9756,-8675,1185,9661,9256,7760,-6635,-2634,7271,2466,9973,5295,-5340,-5501,24,9024,8812,-5296,-6568,-5171,-6485,-7829,-8180,9554,9088,-9908,-8552,-1859,-7742,-1188,-155,9175,9927,-1091,-7312,-6306,-4191,-7894,2505,7650,4077,2821,-4259,-6738,-986,-1822,-212,-366,4783,-706,6495,7908,4345,1631,3767,-8719,1605,7263,-8228,5210,5841,-3168,5359,8088,2485,-5960,9212,-2263,-694,458,-2666,-5999,2073,3487,-6598,2777,-1248,5277,-6431,1769,-3706,5416,-1735,-6689,-904,-4806,4563,-5462,3170,6269,-4316,243,5107,1535,9185,-1288,9886,1018,-9605,5873,6594,591,2689,8047,6117,6342,-8888,8627,-138,-7601,972,-997,3592,-4973,-2086,-971,-4601,793,1077,-2646,1920,-8356,5873,6935,-8176,-5319,-2045,-3971,657,9455,4944,0,-3916,-9408,-2530,4220,-2376,8576,-3908,-6588,9897,-3538,5660,7728,-6516,-4606,3678,-9134,2446,-3327,-5761,572,2556,3237,4088,-3208]}' },
  ],
}

export default function KthLargestStream() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <KthStreamView run={run} step={step} />
    <StackLane title={`Top ${run.input.k} kept (smallest first)`} items={step.top.map(String)} note={step.op !== null && step.op !== undefined ? `after add ${run.input.adds[step.op]}` : 'initial'} />
    <output aria-label="Kth largest">Kth largest: {step.top[0] ?? '—'}</output>
  </>} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p><strong>Why only k:</strong> values below the current kth largest can never become the answer, so discarding them is safe.</p>
    <p>Stream length so far: {run.input.nums.length + (step.op ?? -1) + 1}.</p>
  </>} />
}
