'use strict';
const {spawn}=require('node:child_process');
function runPython({executable='python3',runner,source,input=null,entry=null,signal,timeoutMs=10000}){
 return new Promise((resolve,reject)=>{
  if(signal?.aborted){reject(new Error('Python run cancelled.'));return;}
  const child=spawn(executable,['-I',runner],{stdio:['pipe','pipe','pipe'],windowsHide:true,shell:false});
  let output='',stderr='',settled=false;
  const finish=(error,result)=>{if(settled)return;settled=true;clearTimeout(timer);signal?.removeEventListener('abort',cancel);child.kill('SIGKILL');error?reject(error):resolve(result);};
  const cancel=()=>finish(new Error('Python run cancelled.'));
  const timer=setTimeout(()=>finish(new Error(`Python exceeded the ${timeoutMs} ms execution limit.`)),timeoutMs);
  signal?.addEventListener('abort',cancel,{once:true});
  child.on('error',error=>finish(new Error(`Could not run local Python (${executable}): ${error.message}`)));
  child.stdout.on('data',chunk=>{output+=chunk;if(output.length>8000000)finish(new Error('Python trace exceeds the 8 MB output limit.'));});
  child.stderr.on('data',chunk=>{stderr=(stderr+chunk).slice(-16000);});
  child.on('close',code=>{if(settled)return;try{if(code!==0)throw new Error(stderr||`Python exited with code ${code}`);const result=JSON.parse(output);if(result.error)throw new Error(result.error.message);finish(null,result);}catch(error){finish(error);}});
  child.stdin.on('error',()=>{});
  child.stdin.end(JSON.stringify({source,input,entry,maxFrames:240}));
 });
}
function localURL(value='http://127.0.0.1:11434'){
 const url=new URL(value);
 if(!['http:','https:'].includes(url.protocol)||!['127.0.0.1','localhost','[::1]'].includes(url.hostname)||url.username||url.password||url.search||url.hash)throw new Error('Local Ollama must use a loopback URL, without credentials or query parameters.');
 return url.origin;
}
async function fetchJSON(url,options={}){
 const response=await fetch(url,{...options,redirect:'error'});
 if(!response.ok)throw new Error(`Local Ollama returned HTTP ${response.status}. Check that Ollama is running and the model is installed.`);
 const reader=response.body.getReader();const decoder=new TextDecoder();let text='';
 try{while(true){const {done,value}=await reader.read();if(done)break;text+=decoder.decode(value,{stream:true});if(text.length>1000000)throw new Error('Local model response exceeds the 1 MB transport limit.');}text+=decoder.decode();return JSON.parse(text);}finally{await reader.cancel();}
}
async function localModels(base,signal){
 const result=await fetchJSON(localURL(base)+'/api/tags',{signal});
 return (result.models||[]).filter(m=>typeof m.name==='string'&&!/(?:[:/-])cloud(?:$|[:/-])/i.test(m.name)&&!m.remote_host&&!m.remote_model).map(m=>m.name);
}
async function localChat({base,model,prompt,signal}){
 // Conservative byte budget and explicit num_ctx prevent silently overflowing a configured context.
 if(Buffer.byteLength(prompt,'utf8')>24000)throw new Error('Local AI context exceeds the 24,000-byte budget. Select a smaller passage.');
 const result=await fetchJSON(localURL(base)+'/api/chat',{method:'POST',signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'user',content:prompt}],stream:false,options:{num_ctx:32768,num_predict:4096}})});
 if(typeof result.message?.content!=='string')throw new Error('Local Ollama returned no text.');
 if(result.message.content.length>64000)throw new Error('Local AI response exceeds the 64,000-character limit.');
 return result.message.content;
}
module.exports={runPython,localURL,localModels,localChat};
