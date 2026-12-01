import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { VisualizationProvider, VisualizationSettings, GoalFirst, Sequence, PointerLines, Graph, Comparison, Transfer, Histogram, IntervalTrack, CoordinatePlane } from '../../src/components/component_v2/index.js';
function Fixture() {
 const [active,setActive]=useState(0);
 return <VisualizationProvider><VisualizationSettings /><GoalFirst goal={{summary:'Find the largest contiguous sum.',requirement:['The chosen values must be adjacent.'],example:'[2, -1, 3] gives 4.'}}>
 <button onClick={()=>setActive(65)}>Advance current</button>
 <Sequence label="Test array" values={Array.from({length:70},(_,i)=>i)} active={active} segments={[{id:'running',label:'Running segment',start:0,end:active},{id:'best',label:'Best segment',start:1,end:3}]} pointers={[{id:'current',label:'Current',index:active}]} />
 <PointerLines min={0} max={100} pointers={[{id:'left',label:'Left',value:active},{id:'right',label:'Right',value:80}]} />
 <Graph nodes={[{id:'a',x:80,y:80,degree:1},{id:'b',x:200,y:200,degree:1}]} edges={[{id:'ab',from:'a',to:'b',weight:5,directed:true}]} />
 <Comparison left={{label:'Candidate square',value:16}} operator="≤" right={{label:'Input',value:20}} reason="Keep the feasible candidate." />
 <Transfer from="Free servers" to="Busy servers" item="Server 0" reason="Request assigned until time 7." />
 <Histogram values={[2,5,1]} threshold={3} /><IntervalTrack intervals={[{id:'a',start:1,end:4,label:'Current'}]} min={0} max={8}/>
 <CoordinatePlane points={[{id:'point',x:1,y:1}]} xDomain={[-2,2]} yDomain={[-2,2]} />
 </GoalFirst></VisualizationProvider>
}
createRoot(document.getElementById('root')).render(<Fixture/>);
