// All inference runs in this worker. Only the fixed, verified model is persisted.
const SIZE=396705472;
const HASH='ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a';
let engine;
function storeModel(mode,blob){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('shukatsu.interview.models',1);
  open.onupgradeneeded=()=>open.result.createObjectStore('weights');
  open.onerror=()=>reject(new Error('storage'));
  open.onsuccess=()=>{
   const db=open.result;
   const tx=db.transaction('weights',mode==='read'?'readonly':'readwrite'),table=tx.objectStore('weights');
   const req=mode==='read'?table.get(HASH):mode==='forget'?table.delete(HASH):table.put(blob,HASH);
   tx.oncomplete=()=>{db.close();resolve(req.result)};
   tx.onabort=()=>{db.close();reject(new Error('storage'))}
  }
 })
}
async function init(){
 if(engine)return;
 postMessage({status:'正在把 Qwen3 载入浏览器…'});
 const file=await storeModel('read');
 if(file?.size!==SIZE)throw Error('missing');
 const {Wllama}=await import('./wllama.js');
 const quiet=()=>{};
 const llm=new Wllama({default:new URL('./wllama.wasm',self.location.href).href},
  {suppressNativeLog:true,logger:{debug:quiet,log:quiet,warn:quiet,error:quiet}});
 await llm.loadModel([file],{n_ctx:2048,n_batch:128,n_ubatch:128,n_gpu_layers:0,n_threads:1});
 engine=llm;
}
async function work({op,file,messages}){
 if(op==='forget'){await storeModel('forget');return false}
 if(op==='installed')return (await storeModel('read'))?.size===SIZE;
 if(op==='install'){
  if(file?.size!==SIZE)throw Error('file');
  postMessage({status:'正在校验模型文件…'});
  const bytes=await file.arrayBuffer();
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
  if(hash!==HASH)throw Error('file');
  postMessage({status:'正在将模型保存到此浏览器…'});
  await storeModel('write',new Blob([bytes],{type:'application/octet-stream'}));
  return true
 }
 await init();
 if(op==='warm')return true;
 postMessage({status:op==='follow'?'正在围绕你刚才的回答生成追问…':'正在分析本轮回答的内容与表达…'});
 const result=await engine.createChatCompletion({
  messages,temperature:0.22,top_p:0.85,seed:123,chat_template_kwargs:{enable_thinking:false},
  max_tokens:op==='follow'?65:122,cache_prompt:false,stop:['\n\n','<|im_end|>']
 });
 return result.choices[0]?.message?.content||''
}
self.onmessage=async({data})=>{
 try{postMessage({result:await work(data)})}
 catch(e){postMessage({error:['file','storage','missing'].includes(e.message)?e.message:'engine'})}
};
