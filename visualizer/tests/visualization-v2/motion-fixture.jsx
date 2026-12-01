import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {VisualizationProvider,VisualizationSettings,AnimatedStack,AnimatedQueue,Heap,Sequence,LinkedList,IntervalTrack} from '../../src/components/component_v2/index.js';
const a={id:'a',label:'A'},b={id:'b',label:'B'},c={id:'c',label:'C'};
function Fixture(){
 const [stage,setStage]=useState(0);const [run,setRun]=useState(0);
 return <VisualizationProvider><VisualizationSettings/><button onClick={()=>setStage(1)}>Push / enqueue</button><button onClick={()=>setStage(2)}>Pop / dequeue</button><button onClick={()=>setStage(0)}>Seek backward</button><button onClick={()=>{setStage(0);setRun(value=>value+1)}}>New run</button>
 <div key={run}>
 <AnimatedStack label="Animated stack" runKey={run} incoming={stage===0?[a]:[]} items={stage===1?[b,a]:[b]} outgoing={stage===2?[a]:[]}/>
 <AnimatedQueue label="Animated queue" runKey={run} incoming={stage===0?[c]:[]} items={stage===0?[a,b]:stage===1?[a,b,c]:[b,c]} outgoing={stage===2?[a]:[]}/>
 <Heap label="Moving heap" items={stage===0?[a,b,c]:[b,a,c]}/>
 <Sequence label="Moving bounds" values={[1,2,3]} active={stage} pointers={[{id:'current',label:'Current',index:stage}]} segments={[{id:'window',label:'Window',start:0,end:stage}]}/>
 <LinkedList label="Paged linked list" nodes={Array.from({length:40},(_,i)=>({id:`n${i}`,label:String(i)}))} links={Array.from({length:39},(_,i)=>({id:`l${i}`,from:`n${i}`,to:`n${i+1}`,directed:true}))}/>
 <IntervalTrack label="Paged intervals" min={0} max={42} intervals={Array.from({length:40},(_,i)=>({id:`interval-${i}`,label:`Interval ${i}`,start:i,end:i+2}))}/>
 </div></VisualizationProvider>
}
createRoot(document.getElementById('root')).render(<Fixture/>);
