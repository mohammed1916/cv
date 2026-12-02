const test=require('node:test');const assert=require('node:assert/strict');const path=require('node:path');const {createServer}=require('node:http');
const {runPython,localURL,localModels,localChat}=require('../src/local.cjs');
const runner=path.join(__dirname,'../dist/python-runner.py');
test('local CPython reuses the existing tracer and captures function return and frames',async()=>{
 const trace=await runPython({runner,source:'def total(nums):\n    print("user output does not corrupt JSON")\n    acc = 0\n    for n in nums:\n        acc += n\n    return acc\n',input:{nums:[2,3,4]}});
 assert.equal(trace.result,9);assert.ok(trace.traceFrames.length>4);assert.ok(trace.variables.some(v=>v.name==='acc'));
});
test('native Python reports syntax errors, missing interpreter, timeout and cancellation',async()=>{
 await assert.rejects(runPython({runner,source:'def bad(:'}));
 await assert.rejects(runPython({runner,executable:'/definitely-missing-python',source:'pass'}),/Could not run/);
 await assert.rejects(runPython({runner,source:'def main():\n    while True: pass',timeoutMs:250}),/execution limit/);
 const abort=new AbortController();abort.abort();await assert.rejects(runPython({runner,source:'pass',signal:abort.signal}),/cancelled/);
});
test('local-only URL validation rejects remote hosts, credentials and redirects',()=>{
 assert.equal(localURL(),'http://127.0.0.1:11434');for(const url of ['https://ollama.com','http://localhost.evil.test','file:///tmp/model','http://user:secret@localhost','http://127.0.0.1?token=x'])assert.throws(()=>localURL(url));
});
test('Ollama uses explicit local model, bounded context and non-streaming response without cloud fallback',async()=>{
 let payload;
 const server=createServer(async(req,res)=>{let text='';for await(const part of req)text+=part;
  res.setHeader('Content-Type','application/json');
  if(req.url==='/api/tags'){res.end(JSON.stringify({models:[{name:'local:tiny'},{name:'remote:cloud'},{name:'gpt-oss:20b-cloud'},{name:'other',remote_host:'cloud.test'}]}));return;}
  payload=JSON.parse(text);res.end(JSON.stringify({message:{content:'A local answer'}}));
 });await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{const base=`http://127.0.0.1:${server.address().port}`;assert.deepEqual(await localModels(base),['local:tiny']);assert.equal(await localChat({base,model:'local:tiny',prompt:'Explain a stack'}),'A local answer');assert.equal(payload.stream,false);assert.equal(payload.options.num_ctx,32768);await assert.rejects(localChat({base,model:'local:tiny',prompt:'a'.repeat(24001)}),/budget/);}finally{await new Promise(resolve=>server.close(resolve));}
});
