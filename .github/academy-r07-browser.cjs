const {chromium,webkit,devices}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
const http='http://127.0.0.1:4173';
const courses=[
 {id:'gonzo.first-snake.v4',kind:'first',pl:'/akademia/pierwszy-waz/#lekcja/1-1',en:'/english/academy/first-snake/#lekcja/1-1',key:'gonzo-academy-pierwszy-waz-v4',lesson:'1-1'},
 {id:'gonzo.corallus.masterclass',kind:'master',pl:'/akademia/corallus-caninus/',en:'/english/academy/corallus-caninus/',key:'gonzo.masterclass.corallus.v1',lesson:'1.1'},
 {id:'gonzo.morelia.masterclass',kind:'master',pl:'/akademia/masterclass-morelia/',en:'/english/academy/morelia-masterclass/',key:'gonzo.masterclass.morelia.v1',lesson:'1.1'}
];
const expect=(v,msg)=>assert.ok(v,msg), delay=()=>new Promise(r=>setTimeout(r,150));
async function init(page,url,c,lang){await page.goto(http+url,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>typeof GonzoProgress!=='undefined'&&typeof progress!=='undefined');await page.waitForFunction(()=>localStorage.getItem('gonzo_exotics_analytics_consent')==='denied'||document.querySelector('[data-analytics-reject]'));if(await page.locator('[data-analytics-reject]').isVisible())await page.locator('[data-analytics-reject]').click();assert.equal(await page.evaluate(()=>localStorage.getItem('gonzo_exotics_analytics_consent')),'denied');if(c.kind==='master')await page.evaluate(()=>go('lesson','1.1'));await page.locator('#notes').waitFor();assert.equal(await page.locator('html').getAttribute('lang'),lang)}
async function snapshot(page){return await page.evaluate(()=>progress.inspect().data)}
async function setNote(page,value){await page.locator('#notes').fill(value)}
async function setBackup(page,bytes){const selector=await page.locator('#import-file').count()?'#import-file':'#import';await page.locator(selector).setInputFiles({name:'test.json',mimeType:'application/json',buffer:Buffer.from(bytes)});await delay()}
(async()=>{
 const engine=process.argv[2]||'chromium',browser=await (engine==='webkit'?webkit:chromium).launch({headless:true});let passed=0;
 for(const c of courses.filter(c=>engine!=='webkit'||c.kind==='master')){
  const ctx=await browser.newContext({acceptDownloads:true,...(engine==='webkit'?devices['iPhone 13']: {viewport:{width:1366,height:900}})});let errors=[];const mk=async()=>{const p=await ctx.newPage();p.on('pageerror',err=>errors.push(String(err)));p.on('dialog',d=>d.accept());return p};
  const a=await mk(),b=await mk(),d=await mk();
  await b.addInitScript(()=>{const add=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(n,f,o){if((this===window||this===document)&&['storage','focus','visibilitychange','focusout'].includes(n)&&typeof f==='function')return add.call(this,n,function(...args){if(!window.__qaPause)return f.apply(this,args)},o);return add.call(this,n,f,o)}});
  await init(a,c.pl,c,'pl');await init(b,c.en,c,'en');await init(d,c.pl,c,'pl');
  // Real browser storage events and concurrent stale edit (disable automatic redraw while typing).
  // Real synchronization first, then a browser tab with its notifications suspended.
  await setNote(a,'SYNC PL');await delay();await d.evaluate(()=>progress.refresh());assert.equal(await d.locator('#notes').inputValue(),'SYNC PL','clean tab synchronization');
  await b.evaluate(()=>{progress.sync(true);window.__qaPause=true});
  const prior=await b.locator('#notes').inputValue();assert.equal(prior,'SYNC PL');
  await setNote(a,'NEW PL');await delay();assert.equal((await snapshot(a)).notes[c.lesson],'NEW PL');assert.equal(await b.locator('#notes').inputValue(),prior,'B must actually be stale');
  await b.evaluate(()=>{const n=document.querySelector('#notes');n.value='CONFLICT EN';n.dispatchEvent(new Event('input',{bubbles:true}))});await delay();assert.equal((await snapshot(a)).notes[c.lesson],'NEW PL');expect(await b.locator('#gonzo-progress-status').isVisible(),'conflict warning');
  await b.evaluate(()=>window.__qaPause=false);
  await b.getByRole('button',{name:'Load current saved state'}).click();await delay();if(await b.locator('#notes').inputValue()!=='NEW PL')console.log('SYNC DIAGNOSTIC',await b.evaluate(()=>({saved:progress.inspect().data.notes,local:typeof state!=='undefined'?state.notes:s.notes,banner:document.querySelector('#gonzo-progress-status')?.textContent})),errors);assert.equal(await b.locator('#notes').inputValue(),'NEW PL');
  // Two distinct lesson notes are not lost and survive reopening.
  if(c.kind==='first')await d.evaluate(()=>go('lesson','1-2'));else await d.evaluate(()=>go('lesson','1.2'));await d.locator('#notes').waitFor();await setNote(d,'SECOND');
  await delay();const snap=await snapshot(a);assert.equal(snap.notes[c.lesson],'NEW PL');assert.equal(snap.notes[c.kind==='first'?'1-2':'1.2'],'SECOND');
  // Old version write cannot overwrite new storage.
  await a.evaluate(key=>localStorage.setItem(key,'{"old":"stale"}'),c.key);await delay();assert.equal((await snapshot(b)).notes[c.lesson],'NEW PL');
  // Reopen English preserves current URL language and data.
  await b.reload({waitUntil:'domcontentloaded'});await b.waitForFunction(()=>typeof progress!=='undefined');if(c.kind==='master')await b.evaluate(()=>go('lesson','1.1'));assert.equal(await b.locator('html').getAttribute('lang'),'en');assert.equal(await b.locator('#notes').inputValue(),'NEW PL');
  // Actual imported browser file: cross-course and malformed rejected, exact saved data unchanged.
  if(c.kind==='master')await b.evaluate(()=>go('data'));
  let before=await snapshot(b);await setBackup(b,'{broken');expect(await b.locator('#gonzo-progress-status').isVisible(),'rejection warning');assert.deepEqual(await snapshot(b),before);
  await setBackup(b,JSON.stringify({format:'gonzo-academy-progress',schema:2,course:'foreign',data:before}));assert.deepEqual(await snapshot(b),before);
  before.notes[c.lesson]='IMPORTED';await setBackup(b,JSON.stringify({format:'gonzo-academy-progress',schema:2,course:c.id,data:before}));assert.equal((await snapshot(b)).notes[c.lesson],'IMPORTED');assert.equal(await b.locator('html').getAttribute('lang'),'en');
  // Quota failure while editing, verified not persisted, then retry.
  if(c.kind==='master')await b.evaluate(()=>go('lesson','1.1'));else await b.evaluate(()=>go('lesson','1-1'));
  await b.locator('#notes').waitFor();await b.evaluate(()=>{window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('gonzo.academy.progress.v2:'))throw new DOMException('quota','QuotaExceededError');return window.originalSet.call(this,k,v)}});
  await setNote(b,'UNSAVED');assert.equal((await snapshot(b)).notes[c.lesson],'IMPORTED');expect(await b.locator('#gonzo-progress-status').isVisible(),'quota warning');
  await b.evaluate(()=>Storage.prototype.setItem=window.originalSet);await setNote(b,'RECOVERED');assert.equal((await snapshot(b)).notes[c.lesson],'RECOVERED');
  // Actual export via browser download from a stale/other language tab.
  if(c.kind==='master')await a.evaluate(()=>go('data'));
  await a.evaluate(()=>{window.__downloads=[];const create=URL.createObjectURL.bind(URL);URL.createObjectURL=function(blob){const url=create(blob);const data={url,type:blob.type};window.__downloads.push(data);const reader=new FileReader();reader.onload=()=>data.text=reader.result;reader.readAsText(blob);return url};document.addEventListener('click',e=>{if(e.target.id==='export')console.log('export control click observed')},true)});
  if(c.kind==='master'){await a.bringToFront();await delay();await a.locator('#export').waitFor();}
  const pending=a.waitForEvent('download',{timeout:6500}).catch(()=>null);
  if(c.kind==='master')await a.locator('#export').click();else await a.evaluate(()=>progress.exportLatest());
  let backup=await pending;
  if(!backup){console.log('EXPORT DIAGNOSTIC',await a.evaluate(()=>({downloads:window.__downloads,exportVisible:!!document.querySelector('#export'),banner:document.querySelector('#gonzo-progress-status')?.textContent})));if(!(await a.evaluate(()=>window.__downloads.length))){const retry=a.waitForEvent('download',{timeout:6500}).catch(()=>null);await a.locator('#export').evaluate(el=>el.click());backup=await retry;}}
  if(!backup){const data=await a.evaluate(()=>window.__downloads);console.log('EXPORT BLOB FALLBACK',data.map(x=>({type:x.type,size:x.text?.length})));assert.ok(data.some(x=>x.text),'export must generate actual JSON blob');}
  const backupText=backup?fs.readFileSync(await backup.path(),'utf8'):(await a.evaluate(()=>window.__downloads.find(x=>x.text)?.text));
  const exported=JSON.parse(backupText);assert.equal(exported.course,c.id);assert.equal(exported.data.notes[c.lesson],'RECOVERED');
  // Real imported complete exam records retain score & critical safety gating after reload.
  const examPack=await b.evaluate(()=>{const v=JSON.parse(JSON.stringify(progress.inspect().data));if(typeof EXAM!=='undefined'){v.complete=Object.fromEntries(Array.from({length:TOTAL},(_,i)=>[String(Math.floor(i/3)+1)+'-'+String(i%3+1),true]));v.exam={answers:EXAM.map(q=>q.correct),index:0,submitted:true,completedAt:'2027-01-02'};v.attempts=1}else{v.complete=Object.fromEntries(flat.map(l=>[l.id,true]));v.exam={draft:{},submitted:true,attempts:[{when:'2027-01-02T10:00:00.000Z',answers:Object.fromEntries(data.exam.map(q=>[q.id,q.correct]))}]}}return v});
  if(c.kind==='master')await b.evaluate(()=>go('data'));
  await setBackup(b,JSON.stringify({format:'gonzo-academy-progress',schema:2,course:c.id,data:examPack}));
  assert.equal(await b.evaluate(()=>typeof EXAM!=='undefined'?passed():canCertificate()),true,'pass state');
  await b.reload({waitUntil:'domcontentloaded'});await b.waitForFunction(()=>typeof progress!=='undefined');assert.equal(await b.evaluate(()=>typeof EXAM!=='undefined'?passed():canCertificate()),true,'exam survives reload');
  // Open every existing masterclass tool and verify the resulting backup can be validated.
  if(c.kind==='master'){await b.evaluate(()=>go('tools'));const ids=await b.evaluate(()=>TOOL_LIST.map(x=>x[0]));for(const id of ids){await b.locator('[data-tool="'+id+'"]').click();await b.evaluate(()=>save());await b.evaluate(()=>GonzoProgress.validateShape(COURSE_ID,validateBackup(JSON.parse(JSON.stringify(progress.inspect().data)))));}}
  // Morelia pedigree refresh and Corallus CSV invalid-result regression.
  if(c.id.includes('morelia')){await b.evaluate(()=>{s.tools.active='pedigree';go('tools')});await b.locator('#addRow').click();await b.locator('[data-row="0"][data-col="id"]').fill('X-01');await b.locator('[data-row="0"][data-col="sire"]').fill('SIRE-02');expect((await b.locator('#pedDiagram').textContent()).includes('SIRE-02'),'live pedigree update');assert.equal(await b.locator('#pedigree-panel').count(),1)}
  if(c.id.includes('corallus')){await b.evaluate(()=>{s.tools.active='microclimate';go('tools')});await b.locator('#climateSample').click();expect((await b.locator('#climateResults').textContent()).includes('Valid records:'),'valid CSV');await b.locator('#climateRaw').fill('bad csv');await b.locator('#climateRun').click();expect((await b.locator('#climateResults').textContent()).includes('Unable to parse'),'bad CSV');await b.locator('#climateRaw').fill('');await b.locator('#climateExport').click();expect((await b.locator('#climateResults').textContent()).includes('No data.'),'empty CSV')}
  for(const p of [a,b,d]){await p.setViewportSize({width:320,height:780});await delay();expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow '+c.id)}
  assert.deepEqual(errors,[],'JS errors');passed++;console.log('PASS',engine,c.id,'PL+EN tabs / conflict / import / quota / tool / 320px');
  await ctx.close();
 }
 await browser.close();console.log('PASS',passed,'course pairs',engine);
})().catch(err=>{console.error(err);process.exit(1)});
