/* Gonzo Exotics Academy: isolated append-only progress log, schema 2. No network. */
(function(g){
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x)), own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k), obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const forbidden=k=>['__proto__','prototype','constructor'].includes(k);
function safe(x,d=0){if(d>40)throw Error('depth');if(x===null||typeof x==='boolean'||typeof x==='string'||typeof x==='number'&&Number.isFinite(x))return;if(Array.isArray(x)){if(x.length>50000)throw Error('array');x.forEach(v=>safe(v,d+1));return}if(!obj(x))throw Error('type');for(const k of Object.keys(x)){if(forbidden(k))throw Error('key');safe(x[k],d+1)}}
function eq(a,b){if(a===b)return true;if(typeof a!==typeof b||a===null||b===null||typeof a!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const ak=Object.keys(a),bk=Object.keys(b);return ak.length===bk.length&&ak.every(k=>own(b,k)&&eq(a[k],b[k]))}
function get(o,p){for(const k of p){if(!obj(o)||!own(o,k))return [];o=o[k]}return [o]}
function put(o,p,v){if(!p.length)return clone(v[0]);let t=o;for(const k of p.slice(0,-1)){if(!own(t,k))t[k]={};if(!obj(t[k]))throw Error('parent');t=t[k]}const k=p[p.length-1];if(v.length)t[k]=clone(v[0]);else delete t[k];return o}
function diff(a,b,p=[],out=[]){if(eq(a,b))return out;if(obj(a)&&obj(b)){for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if(own(a,k)&&own(b,k))diff(a[k],b[k],p.concat(k),out);else if(!own(a,k)&&obj(b[k])&&Object.keys(b[k]).length)diff({},b[k],p.concat(k),out);else out.push({p:p.concat(k),b:own(a,k)?[a[k]]:[],a:own(b,k)?[b[k]]:[]})}}else out.push({p,b:[a],a:[b]});return out}
function apply(state,ops,stamp=()=>null){let next=clone(state);for(let op of ops){if(op.d){const at=get(next,op.p),d=op.d;if(typeof at[0]!=='string'||stamp(op.p)!==d.ref||!Number.isInteger(d.start)||!Number.isInteger(d.end)||d.start<0||d.end<d.start||d.end>at[0].length||typeof d.text!=='string')return null;op={p:op.p,b:at,a:[at[0].slice(0,d.start)+d.text+at[0].slice(d.end)]}}if(!Array.isArray(op.p)||op.p.some(k=>typeof k!=='string'||forbidden(k))||!Array.isArray(op.a)||!Array.isArray(op.b)||op.a.length>1||op.b.length>1)throw Error('operation');const at=get(next,op.p);if(eq(at,op.a))continue;if(!op.loose&&!eq(at,op.b))return null;try{next=put(next,op.p,op.a)}catch(_){return null}}return next}
const uid=()=>g.crypto&&g.crypto.randomUUID?g.crypto.randomUUID():Array.from(g.crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16).padStart(8,'0')).join('');
function download(name,data,raw=false){const url=URL.createObjectURL(raw?data:new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function validateShape(id,v){
 if(id==='gonzo.first-snake.v4'&&v.exercise?.species!==undefined&&v.exercise.species.length!==2)throw Error('species pair');
 if(id!=='gonzo.corallus.masterclass')return v;
 const required={
  purchase:'profile species origin history country authority notes redFlag docs ready vet',
  terrarium:'length depth height animal material heatType probe service notes stretch routes choice lock heat measure water vent cover test backup',
  mapping:'points name notes',microclimate:'raw simulation zone low high notes',methods:'aName bName a b next sample',
  journal:'entries draft filter editID',quarantine:'animal arrival planned reviewDate vet samplePlan exposures observations releaseNotes newRisk identity separate equipment workflow baseline clinical testing follow noNew release',
  season:'female male year reference context newRisk health bio digestion housing stop steps draft',female:'entries draft filter editID',
  cases:'answers why checked',neonates:'animals draft selected event',costs:'currency mode tariff kwh watts hours duty setup food water fixed vet maintenance reserve sample notes'
 };
 const req=(o,fields)=>{if(!obj(o)||fields.split(' ').some(k=>!own(o,k)))throw Error('incomplete tool')};
 for(const [k,o] of Object.entries(v.tools||{})){if(required[k])req(o,required[k]);if(k==='female')req(o.draft,'animal when stage facts perch air rh location food mass report plan concern sim');if(k==='journal')req(o.draft,'animal when type fact context evidence interpretation mass sample');if(k==='season')req(o.draft,'date end phase status action measured stopRule fallback evidence sim');if(k==='neonates'){req(o.draft,'animal birth certainty parentage enclosure notes sample');req(o.event,'when kind fact mass prey status concern')}}
 return v
}
function create(c){
 const prefix='gonzo.academy.progress.v2:'+c.id+':', lang=c.lang==='en'?'en':'pl', t=(pl,en)=>lang==='en'?en:pl, storage=()=>g.localStorage;
 let base=clone(c.fresh()), cached=null, problem='', remote=false, rejected=null, localDraft=null, memoryLegacy={}, started=false, hard=false, legacyChanged=false, legacyInvalid=false, banner=null, bannerSignature='', busy=false;
 const envelope=data=>({format:'gonzo-academy-progress',schema:2,course:c.id,data:clone(data)});
 function legacyRead(){const r={};for(const k of c.legacy){const v=storage().getItem(k);if(v!==null)r[k]=v}return r}
 function read(){
   const st=storage(), keys=[];for(let i=0;i<st.length;i++){const k=st.key(i);if(k&&k.startsWith(prefix))keys.push(k)}keys.sort();
   if(cached&&eq(keys,cached.keys))return cached;
   const inc=cached&&cached.keys.every((k,i)=>keys[i]===k);
   const records=inc?cached.records.slice():[],conflicts=inc?cached.conflicts.slice():[],accepted=inc?new Set(cached.accepted):new Set(), stamps=inc?new Map(cached.stamps):new Map();
   let data=inc?cached.data:null,seed=inc?cached.seed:null,seq=inc?cached.seq:0;
   const stamp=p=>{let best=null;for(let i=0;i<=p.length;i++){const x=stamps.get(JSON.stringify(p.slice(0,i)));if(x&&(!best||x.n>best.n))best=x}return best?.k||null};
   const mark=(p,k)=>stamps.set(JSON.stringify(p),{k,n:records.length});

   for(const k of keys.slice(records.length)){const raw=st.getItem(k);if(raw===null)throw Error('changed storage');const r=JSON.parse(raw);safe(r);if(r.course!==c.id||r.schema!==2||!Number.isSafeInteger(r.seq)||r.seq<0||typeof r.id!=='string'||k!==prefix+String(r.seq).padStart(15,'0')+'-'+r.id)throw Error('invalid journal');seq=Math.max(seq,r.seq);records.push({k,r});
      if(r.kind==='seed'&&r.seq===0&&obj(r.data)&&obj(r.legacy)){if(data===null){data=clone(r.data);seed=r;accepted.add(k);mark([],k)}else if(!eq(data,r.data)||!eq(seed.legacy,r.legacy))conflicts.push(k);else accepted.add(k)}
      else if(r.kind==='patch'&&data!==null&&Array.isArray(r.ops)){const n=apply(data,r.ops,stamp);if(n===null)conflicts.push(k);else{data=n;accepted.add(k);r.ops.forEach(o=>mark(o.p,k))}}
      else if(r.kind==='replace'&&data!==null&&obj(r.before)&&obj(r.data)){if(eq(data,r.before)){data=clone(r.data);accepted.add(k);mark([],k)}else conflicts.push(k)}
      else if(r.kind==='legacy'&&c.legacy.includes(r.key)&&(typeof r.raw==='string'||r.raw===null)){accepted.add(k)}else throw Error('invalid journal record')
   }
   cached={keys,records,conflicts,accepted,data,seq,seed,stamps,stamp};return cached
 }
 function append(kind,seq,fields){const id=String(Date.now()).padStart(16,'0')+'-'+uid(),rec={schema:2,course:c.id,kind,seq,id,...fields},key=prefix+String(seq).padStart(15,'0')+'-'+id,raw=JSON.stringify(rec);storage().setItem(key,raw);if(storage().getItem(key)!==raw)throw Error('write not verified');return key}
 function seed(){
   let r=read();memoryLegacy=legacyRead();if(!r.seed){
     let data=clone(c.fresh()), invalid=false;
     const raw=c.legacy.map(k=>memoryLegacy[k]).find(x=>x!==undefined);
     if(raw!==undefined){try{data=validateShape(c.id,c.migrate(JSON.parse(raw)));safe(data)}catch(_){invalid=true;legacyInvalid=true}}
     if(invalid){problem='legacy';return null}
     append('seed',0,{data,legacy:memoryLegacy});r=read();if(!r.seed)throw Error('seed')
   }
   legacyChanged=!eq(memoryLegacy,r.seed.legacy);return r
 }
 function refreshLegacy(r){try{memoryLegacy=legacyRead();legacyChanged=!!r?.seed&&!eq(memoryLegacy,r.seed.legacy)}catch(_){problem='storage'}}
 const sameWork=(a,b)=>diff(a,b).every(op=>c.navigation?.(op.p));
 function capture(){const v=clone(c.get());safe(v);return v}
 function current(){const r=read();if(!r.seed)throw Error('no seed');refreshLegacy(r);return r}
 function updateBanner(){
   if(!g.document?.body)return;
   let r;try{r=read()}catch(_){}
   const dirty=localDraft!==null||problem==='conflict'||problem==='storage'||problem==='legacy'||problem==='corrupt';
   const show=dirty||remote||legacyChanged||legacyInvalid||!!rejected||!!r?.conflicts?.length;
   if(!show){banner?.remove();banner=null;bannerSignature='';return}
   if(!banner||!banner.isConnected){bannerSignature='';banner=document.createElement('aside');banner.id='gonzo-progress-status';banner.setAttribute('role','status');banner.style.cssText='position:sticky;top:0;z-index:9999;max-width:100%;max-height:42vh;overflow-y:auto;padding:12px 16px;background:#302614;color:#ffe9b8;border:1px solid #bd9651;overflow-wrap:anywhere;font:inherit;line-height:1.45';document.body.prepend(banner)}
   let msg=[];
   if(problem==='storage'||problem==='corrupt')msg.push(t('Nie udało się potwierdzić zapisu lokalnego. Nie zamykaj karty bez pobrania kopii pracy.','Local save could not be verified. Do not close this tab without downloading your work.'));
   if(problem==='legacy'||legacyInvalid)msg.push(t('Oryginalna kopia lokalna jest nieczytelna; pozostaje nietknięta.','The original local backup is unreadable and remains untouched.'));
   if(problem==='conflict'||r?.conflicts?.length)msg.push(t('Wykryto konflikt zapisu. Rozbieżna praca nie została automatycznie nadpisana; pobierz kopię odzyskiwania.','A save conflict was detected. Divergent work was not automatically overwritten; download the recovery backup.'));
   if(remote)msg.push(t('Inna karta zmieniła dane. Odśwież stan po zakończeniu edycji.','Another tab changed the data. Refresh the state after finishing your edit.'));
   if(legacyChanged)msg.push(t('Starsza wersja kursu zapisała inne dane. Nowe postępy są odizolowane. Zamknij stare karty i pobierz ich kopię odzyskiwania.','An older course version wrote different data. New progress is isolated. Close old tabs and download their recovery backup.'));
   if(rejected)msg.push(t('Import odrzucony. Możesz pobrać oryginalny plik.','Import rejected. You can download the original file.'));
   const sig=JSON.stringify([msg,dirty,remote,problem,!!rejected]);if(sig===bannerSignature)return;bannerSignature=sig;
   banner.replaceChildren();const p=document.createElement('div');p.textContent=msg.join(' ');banner.append(p);
   function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='margin:7px 8px 0 0;padding:7px 10px;border:1px solid #c9a663;border-radius:4px;background:#1a1b18;color:#ffe9b8;cursor:pointer;font:inherit';b.onclick=fn;banner.append(b)}
   button(t('Pobierz kopię odzyskiwania','Download recovery backup'),recovery);
   if(dirty)button(t('Pobierz pracę z tej karty','Download this tab’s work'),draft);
   if(remote||problem==='conflict')button(t('Wczytaj aktualny zapis','Load current saved state'),()=>{const dirty=localDraft||!sameWork(capture(),base),preserved=problem==='conflict';if(dirty&&!confirm(preserved?t('Rozbieżna praca pozostaje w rejestrze odzyskiwania. Wczytać aktualny zapis?','Divergent work remains in the recovery journal. Load the current saved state?'):t('Ta karta zawiera niezapisaną pracę. Najpierw pobierz jej kopię. Wczytać aktualny zapis?','This tab contains unsaved work. Download its copy first. Load the current saved state?')))return;if(dirty&&!preserved&&!draft())return;sync(true)});
   if(rejected)button(t('Pobierz odrzucony oryginał','Download rejected original'),()=>download(rejected.name||'rejected.json',rejected,true))
 }
 function init(){try{const r=seed();if(r){validateShape(c.id,c.validate(r.data,false));base=clone(r.data);c.set(clone(base),false);started=true}else{base=clone(c.fresh());c.set(clone(base),false)}}catch(_){hard=true;problem='storage';try{memoryLegacy=legacyRead();const raw=c.legacy.map(k=>memoryLegacy[k]).find(x=>x!==undefined);if(raw!==undefined){try{base=c.migrate(JSON.parse(raw));c.set(clone(base),false)}catch(__){legacyInvalid=true}}}catch(__){}}updateBanner();return api}
 function save(){
   if(busy)return false;let next;try{next=capture();if(legacyInvalid&&!started){localDraft=next;problem='legacy';updateBanner();return false}
      if(!started){const r=seed();if(!r){localDraft=next;updateBanner();return false}validateShape(c.id,c.validate(r.data,false));started=true}
      const r=current(),ops=diff(base,next);for(const op of ops){if(c.navigation?.(op.p))op.loose=true;}if(!ops.length){if(!sameWork(r.data,base)){remote=true;updateBanner()}updateBanner();return !problem&&!remote}
      const pre=apply(r.data,ops);
      const packed=ops.map(op=>{const a=op.a[0],b=op.b[0];if(!op.loose&&typeof a==='string'&&typeof b==='string'&&a.length+b.length>256&&eq(get(r.data,op.p),op.b)){let start=0,end=b.length,ae=a.length;while(start<end&&start<ae&&a[start]===b[start])start++;while(end>start&&ae>start&&b[end-1]===a[ae-1]){end--;ae--}return {p:op.p,d:{ref:r.stamp(op.p),start,end,text:a.slice(start,ae)}}}return op});
      const key=append('patch',r.seq+1,{ops:packed});const after=current();
      if(pre===null||!after.accepted.has(key)){localDraft=next;problem='conflict';remote=true;updateBanner();return false}
      base=clone(next);localDraft=null;problem='';hard=false;remote=!sameWork(after.data,next);updateBanner();return true
   }catch(_){localDraft=next||localDraft;problem='storage';updateBanner();return false}
 }
 function editing(){if(c.deferSync?.())return true;const e=document.activeElement;return !!(e&&((e.matches?.('input,textarea,select,[contenteditable=true]'))||Array.from(document.querySelectorAll('video')).some(v=>!v.paused&&!v.ended)))}
 function sync(force=false){if(busy)return false;try{const r=current(),local=capture();if(!force&&(problem||!sameWork(local,base)||editing())){remote=!sameWork(base,r.data);updateBanner();return false}validateShape(c.id,c.validate(r.data,false));busy=true;base=clone(r.data);localDraft=null;problem='';remote=false;hard=false;c.set(clone(base),true);c.navigationBaseline?.(base,capture());updateBanner();return true}catch(_){problem='storage';updateBanner();return false}finally{busy=false}}
 function changed(e){if(e&&e.key?.startsWith(prefix)&&e.oldValue!==null)cached=null;if(e&&e.key!==null&&!e.key?.startsWith(prefix)&&!c.legacy.includes(e.key))return;try{const r=current();if(e&&c.legacy.includes(e.key)&&!r.records.some(x=>x.r.kind==='legacy'&&x.r.key===e.key&&x.r.raw===e.newValue)){try{append('legacy',r.seq+1,{key:e.key,raw:e.newValue});}catch(_){problem='storage'}}
 if(!sameWork(r.data,base)){remote=true;sync(false)}else updateBanner()}catch(_){problem='storage';updateBanner()}}
 function draft(){try{download(c.id+'-draft.json',envelope(capture()));return true}catch(_){try{if(localDraft){download(c.id+'-draft.json',envelope(localDraft));return true}}catch(__){}problem='storage';updateBanner();return false}}
 function recovery(){let r=null,legacy=memoryLegacy;try{legacy=legacyRead();r=read()}catch(_){}let work;try{work=capture()}catch(_){work=localDraft}download(c.id+'-recovery.json',{format:'gonzo-academy-recovery',schema:2,course:c.id,saved:r?.data||null,work,legacy,originalLegacy:r?.seed?.legacy||{},journal:r?.records||[],rawJournal:(()=>{try{const st=storage(),raw={};for(let i=0;i<st.length;i++){const k=st.key(i);if(k?.startsWith(prefix))raw[k]=st.getItem(k)}return r?undefined:raw}catch(_){return {}}})(),conflicts:r?.conflicts||[]})}
 function exportLatest(){try{const r=current();download(c.id+'-backup.json',envelope(r.data));if(!sameWork(capture(),r.data)){remote=true;updateBanner();if(localDraft||!sameWork(capture(),base))draft()}}catch(_){problem='storage';draft();updateBanner()}}
 function replace(next,expected){try{safe(next);let r=read();if(!r.seed){if(started)throw Error('missing');const legacy=legacyRead();const key=append('seed',0,{data:next,legacy});r=current();if(!r.accepted.has(key)||!eq(r.data,next)){problem='conflict';remote=true;updateBanner();return false}started=true;legacyInvalid=false;problem='';localDraft=null;remote=false;base=clone(r.data);busy=true;try{c.set(clone(base),true);c.navigationBaseline?.(base,capture())}finally{busy=false}updateBanner();return true}if(expected&&!eq(r.data,expected)){remote=true;updateBanner();return false}
     if(!sameWork(capture(),base)&&!confirm(t('Zastąpienie odrzuci niezapisaną pracę z tej karty. Pobrać jej kopię i kontynuować?','Replacement will discard unsaved work in this tab. Download its copy and continue?')))return false;
     if(!sameWork(capture(),base))draft();
     const key=append('replace',r.seq+1,{before:r.data,data:next}),after=current();if(!after.accepted.has(key)){problem='conflict';remote=true;updateBanner();return false}
     legacyInvalid=false;problem='';localDraft=null;remote=false;base=clone(after.data);busy=true;try{c.set(clone(base),true);c.navigationBaseline?.(base,capture())}finally{busy=false}updateBanner();return true
   }catch(_){problem='storage';updateBanner();return false}}
 async function importFile(f){if(!f)return false;try{if(f.size>10000000)throw Error('size');const raw=JSON.parse(await (typeof f.text==='function'?f.text():new Promise((res,rej)=>{const a=new FileReader();a.onload=()=>res(a.result);a.onerror=rej;a.readAsText(f)})));safe(raw);
   let next;if(raw?.format==='gonzo-academy-progress'){if(raw.schema!==2||raw.course!==c.id||!obj(raw.data)||Object.keys(raw).some(k=>!['format','schema','course','data'].includes(k)))throw Error('course');next=validateShape(c.id,c.validate(raw.data,false))}else next=validateShape(c.id,c.validate(raw,true));
   const r=read(),expected=r.data;if(!confirm(t('Wczytać kopię i zastąpić obecne dane? Poprzedni stan pozostanie w rejestrze odzyskiwania.','Import this backup and replace current data? The previous state remains in the recovery journal.')))return false;
   if(!replace(next,expected))throw Error('replace');rejected=null;updateBanner();return true
 }catch(_){rejected=f;updateBanner();return false}}
 function reset(){let r;try{r=current()}catch(_){return false}return replace(clone(c.fresh()),r.data)}
 const api={init,save,exportLatest,importFile,reset,recovery,draft,sync,refresh:changed,inspect:()=>current(),get healthy(){return !problem&&!localDraft&&!remote}};
 g.addEventListener('beforeunload',e=>{try{if(localDraft||!sameWork(capture(),base)){e.preventDefault();e.returnValue=''}}catch(_){}});g.addEventListener('storage',changed);g.addEventListener('focus',()=>changed());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')changed()});document.addEventListener('focusout',()=>setTimeout(()=>{if(remote&&!problem)sync(false)},0));
 return api
}
// Consent is checked by the calling analytics adapter, again inside its send callback.
// Web Locks serialize starts across same-origin tabs; unsupported browsers suppress the event
// rather than risk a duplicate. No progress fields or personal data are transmitted.
function courseStart(id,allowed,send){if(!allowed()||!g.navigator?.locks)return;g.navigator.locks.request('gonzo-ga4-start:'+id,()=>{try{if(!allowed())return;const k='gonzo.academy.ga4.session:'+id,now=Date.now(),old=Number(g.localStorage.getItem(k)||0);if(old&&now>=old&&now-old<1800000){g.localStorage.setItem(k,String(now));return}g.localStorage.setItem(k,String(now));if(!send())g.localStorage.removeItem(k)}catch(_){}}).catch(()=>{})}
// Milestones are once per course and browser; exam attempt events deduplicate for 30 minutes.
function eventOnce(id,event,allowed,send){if(!allowed()||!g.navigator?.locks)return;g.navigator.locks.request('gonzo-ga4-event:'+id+':'+event,()=>{try{if(!allowed())return;const key='gonzo.academy.ga4.event:'+id+':'+event,old=g.localStorage.getItem(key),now=Date.now(),attempt=event.startsWith('exam_');if(old!==null&&(!attempt||now>=Number(old)&&now-Number(old)<1800000))return;g.localStorage.setItem(key,String(now));if(!send())g.localStorage.removeItem(key)}catch(_){}}).catch(()=>{})}
g.GonzoProgress=Object.freeze({create,safe,eq,diff,apply,courseStart,eventOnce,validateShape});
})(window);
