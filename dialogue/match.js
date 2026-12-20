// Local Japanese sentence matching. No user text leaves this module.
const profiles=[
 ['tokens.json','fc4f0aba1174bf3c7f43ec7700d438d12bb61c2502b80324fe22ed0fb163315d'],
 ['ja.q8','c8a644bb09fe0ba6c27a2afed3aa52cc8566a95cf8c888977ce857463de2ec0f']
];
async function resource([name,hash]){
 const url=new URL(name,import.meta.url);
 let cache;
 try{cache=await caches.open('shukatsu.dialogue.ja.1')}catch{}
 const accept=async response=>{
  if(!response?.ok)return;
  const a=await response.arrayBuffer();
  const sig=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),x=>x.toString(16).padStart(2,'0')).join('');
  if(sig===hash)return a
 };
 try{const cached=await accept(await cache?.match(url));if(cached)return cached}catch{}
 const bytes=await accept(await fetch(url,{mode:'same-origin',credentials:'omit',redirect:'error',cache:'no-cache'}));
 if(!bytes)throw Error('Incomplete model');
 try{await cache?.put(url,new Response(bytes))}catch{}
 return bytes;
}
function encoder(tokens,buf){
 const d=1024,rows=tokens.length,scales=new Float32Array(buf,0,rows),weights=new Int8Array(buf,rows*4);
 const dict=new Map(tokens.map(([token],i)=>[token,i]));
 const sizes=new Map();
 for(const [t] of tokens)sizes.set(t[0],Math.max(sizes.get(t[0])||1,t.length));
 const segment=sentence=>{
  const s='▁'+sentence.normalize('NFKC').toLowerCase().trim().replace(/\s+/gu,'▁');
  const paths=Array(s.length+1).fill(null);paths[0]={score:0};
  for(let i=0;i<s.length;i++){
   if(!paths[i])continue;
   const limit=Math.min(s.length,i+(sizes.get(s[i])||1));
   for(let j=i+1;j<=limit;j++){
    let k=dict.get(s.slice(i,j));
    if(k===undefined&&j>i+1)continue;
    const score=paths[i].score+(k===undefined?-25:tokens[k][1]);
    if(!paths[j]||paths[j].score<score)paths[j]={i,k,score}
   }
  }
  const ids=[];
  for(let i=s.length;i;){const p=paths[i];if(p.k>=4&&tokens[p.k][0]!=='▁')ids.push(p.k);i=p.i}
  return ids
 };
 return text=>{
  const out=new Float32Array(d);
  for(const k of segment(text)){
   const start=k*d,a=scales[k];
   for(let i=0;i<d;i++)out[i]+=weights[start+i]*a
  }
  let norm=0;for(let i=0;i<d;i++)norm+=out[i]**2;
  norm=Math.sqrt(norm)||1;
  for(let i=0;i<d;i++)out[i]/=norm;
  return out
 }
}
function dot(a,b){let x=0;for(let i=0;i<a.length;i++)x+=a[i]*b[i];return x}
// A Buffer is a typed-array view, not an ArrayBuffer. Respect its offset before
// reading the packed float header and signed byte matrix.
function bytes(view){
 if(!ArrayBuffer.isView(view))return view;
 return view.byteOffset===0&&view.byteLength===view.buffer.byteLength?view.buffer:
   view.buffer.slice(view.byteOffset,view.byteOffset+view.byteLength)
}
const compact=s=>s.normalize('NFKC').replace(/[\s\p{P}]/gu,'');
const neutral=/^(?:はい|ええ|そうです|いいえ|ありません|特にないです|大丈夫です|特にありません|そうですね|ありがとうございました|よろしくお願いします|こんにちは|えっと|なるほど|わかりました)+$/;
const unknown=/(?:思い(?:出せ|つか|浮かば)|浮かび|答えられ)(?:ない|ません|ず)|(?:言葉|例|答え)が出て(?:こな|きません)|考えさせて(?:ください|いただ|もら)|^(?:すみません|ごめんなさい)?(?:まだ|よく)?[分わ]かりません(?:でした)?$/;
const absent=/(?:経験|機会|担当したこと|務めたこと|したこと|いたこと|ったこと|関わり)(?:も|は|が|こそ)?(?:まだ|特に|一度も|ほとんど|全く)?(?:ありませ|ない|なかった|ございませ)|未経験です/;
const withheld=/(?:結果|成果|効果|合否).{0,6}(?:未定|待ち(?!時間)|待って|まだ|出ていな|出ていませ|わからな|分からな|分かりませ|わかりませ|確認中)/;
const negativePower=/(?:強み|得意|長所|自信)(?:だと|だとは|と)?(?:は|が|では|じゃ|とは|を持て)?(?:ありませ|ない|言えな|言えませ|思いませ|なく|なかった)/;
const denial=/(?:では|じゃ)(?:ありませ|な[いくか])|とは言え(?:ませ|な)|(?:は|が|も)(?:特に|全く|まだ|誰も|一度も)?(?:ない|なかった|ありませ|いませ|ございませ)|(?:して|担当して|行って|使って|務めて)(?:いな|いませ)|(?:し|なり|起こり)ませんでした/;
// Restrict strong, potentially false premises; use semantic ranking among valid groups.
function scope(str,question){
 const s=compact(str);
 if(unknown.test(s))return 'unsure';
 if(negativePower.test(s))return 'weakness';
 if(withheld.test(s)||/まだ.{0,8}(?:検証中|確認中|調査中|集計中)/.test(s))return 'pending';
 if(/(?:担当|リーダー|まとめ役|代表|発案者).{0,5}(?:のは|は)(?:別の|先輩|同僚|上司|他の|友人|後輩)/.test(s))return false;
 if(absent.test(s)&&!/(?:失敗|ミス|問題|間違|不具合|反対|対立|衝突)/.test(s))return 'no-experience';
 if(denial.test(s))return false;
 if(/(?:弱み|短所|不得意|弱点|苦手です|苦手でした)/.test(s))return 'weakness';
 if(/強み|長所|得意なこと|得意です|持ち味/.test(s))return 'strength';
 if(s.length<=11&&!/[たまし]いです|天気|雨|晴れ|暑い|寒い/.test(s)){
   if(/強み|長所|得意/.test(question))return 'strength';
   if(/短所|弱み|苦手/.test(question))return 'weakness';
   if(/志望職種|どの職種|希望する職種/.test(question))return 'role-interest';
 }
 return '';
}
function hasPresupposition(id,s){
 const aspirational=/(?:たいです|たいと|たくて|予定です|できれば|つもり|目標|希望|夢です|志望|目指)/.test(s);
 if(aspirational&&['own-role','leadership','completed-result','measured-result','initiative','team','mistake','decision','improvement'].includes(id))return true;
 if(id==='leadership'&&/(?:部長|先輩|仲間|友人|他の人|同僚|彼女|彼|上司|リーダー)(?:の方)?[がはにと]/.test(s))return true;
 if(id==='completed-result'&&/まだ|なかった|ません|未定/.test(s))return true;
 if(id==='mistake'&&/予防|防|なくす|減らす|しないよう|恐れず|恐れな|失敗から学ぶ|遅れている人/.test(s))return true;
 if(id==='team'&&/担当|役割|リーダー|取りまとめ|部長|主将/.test(s))return true;
 if(id==='measured-result'&&(/できな|できませ|目標|予定|変わりません/.test(s)||!/[%0-9一二三四五六七八九十百]+(?:件|回|分|割|倍|時間|人|日|秒|%|パーセント)|半分|半減|倍増|短縮/.test(s)))return true;
 return false;
}
function cue(id,s){
 if(id==='leadership'&&/(?:部長|班長|主将|代表|リーダー|まとめ役|会長)(?:を務め|にな|を任さ|として|でした|です)/.test(s))return .27;
 if(id==='mistake'&&/失敗し|間に合わ|できなかった|できませんでした|不合格|ミスをし/.test(s))return .26;
 if(id==='career'&&/(?:年後|将来|ゆくゆく|いずれ).*(?:たい|目指|希望|夢)/.test(s))return .19;
 if(id==='first-job'&&/(?:入社後|入社したら|入社して).*(?:たい|目指|希望)/.test(s))return .19;
 if(id==='student-activity'&&/学生|学校|大学|部活|サークル/.test(s)&&/打ち込|力を入れ|熱中/.test(s))return .19;
 if(id==='service'&&/接客|窓口|受付|ご案内|応対/.test(s)&&/店|窓口|受付|来場者|お客|アルバイト/.test(s))return .14;
 if(id==='measured-result'&&/(?:[0-9一二三四五六七八九十百]+(?:割|%|件|倍|分|時間|人)|半分).*(?:増|減|縮|伸|改善|短く|向上|下が|上が|低下|なりま)/.test(s))return .27;
 return 0;
}
function repeated(question,old){
 const key=compact(question);
 return old.some(p=>p.includes(key)||key===p||
  (/きっかけ/.test(key)&&/きっかけ/.test(p))||
  (/担当したのは|受け持った/.test(key)&&/担当した|役割/.test(p))||
  (/一番苦労|一番時間がかかった/.test(key)&&/一番苦労|一番時間がかかった/.test(p)))
}
export async function createMatcher(bank,load=resource){
 const [v,w]=await Promise.all(profiles.map(load));
 const encode=encoder(JSON.parse(new TextDecoder().decode(v)),bytes(w));
 const table=bank.map(g=>({...g,vectors:g.examples.map(encode)}));
 return turns=>{
  const last=turns.at(-1)?.answer?.trim();
  if(!last||!/[ぁ-んァ-ヶ一-龥]/u.test(last)||neutral.test(compact(last)))return null;
  const old=turns.map(t=>compact(t.question||''));
  // Streaming recognition often omits punctuation between spoken sentences.
  const spoken=/[。！？!?\n]/.test(last)?last:last.replace(/(ました|でした|ます|です|ません)(?!が|ので|けど|けれど|から|と|し|か|ね|よ|、|$)/gu,'$1。');
  const parts=spoken.split(/[。！？!?\n]|(?:ですが|でしたが|ませんが|ではなく|けれども|けれど)、/u)
                  .map(s=>s.trim()).filter(s=>compact(s).length>=3&&!neutral.test(compact(s))).slice(-5);
  if(!parts.length)return null;
  const scores=new Map();
  for(const [k,s] of parts.entries()){
    const raw=s.normalize('NFKC'), constraint=scope(raw,old.at(-1));
    if(constraint===false){
      if(k===parts.length-1)return null;
      continue;
    }
    const vec=encode(s);
    const short=compact(s).length<7;
    for(const g of table){
      if(constraint&&constraint!==g.id)continue;
      if(!constraint&&hasPresupposition(g.id,raw))continue;
      const anchor=g.pattern?.test(raw),prior=cue(g.id,raw);
      const sim=Math.max(...g.vectors.map(x=>dot(x,vec)));
      if(!constraint){
        if(sim<(prior ? .05 : anchor ? .18 : short ? .52 : .45))continue;
        if(!anchor&&['unsure','pending','no-experience','leadership','mistake','weakness','strength','disagreement'].includes(g.id))continue;
      }
      const score=constraint?Math.max(.67,.14+sim):sim+(anchor ? .20 : 0)+prior;
      const weighted=score-Math.min(.25,(parts.length-1-k)*.11);
      if((scores.get(g.id)?.score??0)<weighted)scores.set(g.id,{g,score:weighted,s,anchor:anchor||!!constraint});
    }
  }
  const ranked=[...scores.values()].sort((a,b)=>b.score-a.score);
  if(!ranked.length)return null;
  const {g,score,s,anchor}=ranked[0];
  if(score<.38||(!anchor&&ranked[1]&&score-ranked[1].score<.08))return null;
  const options=g.questions.filter(q=>!repeated(q,old));
  if(!options.length)return null;
  const question=options[0];
  const evidence=s.length<=50?s:s.split('、').find(t=>t.length<=50&&g.pattern?.test(t))||Array.from(s).slice(0,48).join('');
  return {id:g.id,score,evidence,question};
 }
}
