/* Dedicated worker. Only eight fixed static assets may be fetched or cached.
   No recorded audio, generated features or transcripts enter CacheStorage. */
const base=new URL('./',import.meta.url).href;
const model='whisper-base-q8';
const files={
 'ort-wasm-simd-threaded.jsep.wasm':[21596019,'c46655e8a94afc45338d4cb2b840475f88e5012d524509916e505079c00bfa39'],
 'config.json':[2248,'d1d347fdb422e6347c2f843a90d375aa67ea3f4b3e20d2c3075f9a9f6243685b'],
 'generation_config.json':[3776,'3bba359e33fdd6dc1c10f71846a477d339b0242f462f70ea1dd73274caa38d05'],
 'preprocessor_config.json':[339,'a6a76d28c93edb273669eb9e0b0636a2bddbb1272c3261e47b7ca6dfdbac1b8d'],
 'tokenizer_config.json':[282683,'2a4c4281cf9f51ac6ccc406fdc711a087afe6530f671fa7b80953edc498275ce'],
 'tokenizer.json':[2480466,'27fc476bfe7f17299480be2273fc0608e4d5a99aba2ab5dec5374b4482d1a566'],
 'onnx/decoder_model_merged_quantized.onnx':[53707539,'a6beb6baabb66f00b6a686d828c95ffca6146d51900cbad0266cad38f64cf861'],
 'onnx/encoder_model_quantized.onnx':[23200850,'3e345e977b55620a37c0c2b2af0644e019afdfad562dcf71eb929bb7274285f9']
};
const assets=new Map(Object.entries(files).map(([file,info])=>[
 base+(file.endsWith('.wasm')?'':model+'/')+file,info
]));
const cacheName='shukatsu-asr-base-q8-v1:'+new URL(base).pathname;
const total=Object.values(files).reduce((s,[size])=>s+size,0);
const get=self.fetch.bind(self);
const report=status=>self.postMessage({status});
const storageError='浏览器无法保存转写资源，请检查可用空间和网站存储权限。也可以直接开始录音。';
let store=null,transcriber=null,preparing=false;
const configs=new Map(),loaded=new Map();
let last=-1;

function progress(url,n){
 loaded.set(url,n);
 const percent=Math.floor([...loaded.values()].reduce((s,value)=>s+value,0)*100/total);
 if(percent<=last)return;
 last=percent;
 report(percent===100?(preparing?'正在核验本机缓存…':'正在初始化本机语音引擎…'):
  (preparing?'正在准备转写资源':'正在加载转写资源')+' · '+percent+'%');
}
async function verify(response,url){
 if(!response?.ok||!response.body)throw new Error('Missing asset');
 const [size,hash]=assets.get(url);
 const bytes=new Uint8Array(size),reader=response.body.getReader();
 let n=0;
 try{
  while(true){
   const {value,done}=await reader.read();
   if(done)break;
   if(n+value.length>size)throw new Error('Unexpected asset size');
   bytes.set(value,n);n+=value.length;
   if(n<size)progress(url,n);
  }
 }finally{reader.releaseLock()}
 if(n!==size)throw new Error('Incomplete asset');
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
 if(Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')!==hash)throw new Error('Invalid asset');
 progress(url,n);
 return bytes;
}
function responseFor(url,bytes){
 const type=url.endsWith('.wasm')?'application/wasm':url.endsWith('.json')?'application/json':'application/octet-stream';
 return new Response(bytes,{headers:{'Content-Type':type,'Content-Length':String(bytes.length)}});
}
async function read(url){
 if(!assets.has(url))throw new Error('Unknown asset');
 if(store){
  try{
   const cached=await store.match(url);
   if(cached)return await verify(cached,url);
  }catch{try{await store.delete(url)}catch{}}
 }
 let bytes;
 for(let attempt=0;attempt<2;attempt++){
  try{
   const result=await get(url,{method:'GET',mode:'same-origin',redirect:'error',credentials:'omit',cache:attempt?'reload':'default'});
   bytes=await verify(result,url);
   break;
  }catch(error){
   if(attempt)throw error;
   report('正在重新下载未通过校验的转写资源…');
  }
 }
 if(store){
  try{await store.put(url,responseFor(url,bytes))}
  catch{if(preparing)throw new Error(storageError)}
 }
 return bytes;
}
self.fetch=async input=>{
 const url=new URL(input instanceof Request?input.url:input,base).href;
 if(!assets.has(url))throw new Error('Unknown asset');
 // The tokenizer and processor share a few JSON files. Request each only once.
 if(!url.endsWith('.json'))return responseFor(url,await read(url));
 if(!configs.has(url))configs.set(url,read(url));
 return responseFor(url,await configs.get(url));
};

async function loadModel(){
 const {env,pipeline}=await import('./transformers.min.js');
 env.allowLocalModels=true;
 env.allowRemoteModels=false;
 env.localModelPath=base;
 env.remoteHost=base;
 env.useBrowserCache=false;
 env.backends.onnx.wasm.wasmPaths=base;
 env.backends.onnx.wasm.numThreads=1;
 env.backends.onnx.wasm.proxy=false;
 return pipeline('automatic-speech-recognition',model,{device:'wasm',dtype:'q8',local_files_only:true});
}

self.onmessage=async({data:segments})=>{
 preparing=segments==='prepare';
 try{
  if(!crypto.subtle)throw new Error('Secure context required');
  loaded.clear();last=-1;
  try{store=await caches.open(cacheName)}catch{store=null}
  if(preparing){
   if(!store)throw new Error(storageError);
   for(const url of assets.keys())await read(url);
   self.postMessage({ready:true});return;
  }
  transcriber??=await loadModel();
  configs.clear();
  const seconds=Math.ceil(segments.reduce((n,segment)=>n+segment.length,0)/16000);
  const windowSeconds=30,overlap=5;
  const windows=audio=>1+Math.max(0,Math.ceil((audio.length/16000-windowSeconds)/(windowSeconds-2*overlap)));
  const count=segments.reduce((n,segment)=>n+windows(segment),0);
  let part=1;
  const update=()=>report('正在本机转写 '+seconds+' 秒日语录音'+(count>1?' · 第 '+part+' / '+count+' 段':'…'));
  update();
  const results=[];
  for(const audio of segments){
   const result=await transcriber(audio,{
    language:'japanese',task:'transcribe',do_sample:false,
    chunk_length_s:windowSeconds,stride_length_s:overlap,
    streamer:{put(){},end(){if(++part<=count)update()}}
   });
   results.push(result.text?.trim());
  }
  const text=results.filter(Boolean).join('\n');
  if(!text){self.postMessage({error:'没有识别出日语，请在安静的环境里重新录制。'});return}
  self.postMessage({text});
 }catch(error){
  if(preparing){
   self.postMessage({error:error.message===storageError?storageError:'未能备齐转写资源，请检查网络后重试。'});return;
  }
  self.postMessage({error:transcriber?
   '本机转写未完成。请关闭其他占用内存的页面，或试着分段录制。':
   '转写资源加载失败。请检查网络并使用新版浏览器重试。'});
 }
};
