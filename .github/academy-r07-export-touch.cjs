const {webkit,devices}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
const http='http://127.0.0.1:4173',wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const browser=await webkit.launch({headless:true});for(const c of [
 {id:'gonzo.corallus.masterclass',url:'/akademia/corallus-caninus/',legacy:'gonzo.masterclass.corallus.v1'},
 {id:'gonzo.morelia.masterclass',url:'/akademia/masterclass-morelia/',legacy:'gonzo.masterclass.morelia.v1'}
]){const ctx=await browser.newContext({...devices['iPhone 13'],acceptDownloads:true});const p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGE ERROR',String(e)));
await p.goto(http+c.url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof progress!=='undefined');if(await p.locator('[data-analytics-reject]').isVisible())await p.locator('[data-analytics-reject]').click();await p.evaluate(()=>go('lesson','1.1'));await p.locator('#notes').fill('touch test');await p.evaluate(k=>{localStorage.setItem(k,'{"old":"stale"}');progress.refresh();go('data')},c.legacy);
const b=p.locator('#export');await b.waitFor();await wait(700);await b.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await wait(400);
const geometry=await b.evaluate(el=>{const r=el.getBoundingClientRect(),at=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{rect:{x:r.x,y:r.y,w:r.width,h:r.height},hit:at?.id,tag:at?.tagName,viewport:[innerWidth,innerHeight],banner:document.querySelector('#gonzo-progress-status')?.getBoundingClientRect().height}});
console.log('TOUCH GEOMETRY',c.id,geometry);assert.equal(geometry.hit,'export');
let pending=p.waitForEvent('download',{timeout:15000});await b.tap();let d=await pending;const backup=JSON.parse(fs.readFileSync(await d.path(),'utf8'));assert.equal(backup.course,c.id);assert.equal(backup.data.notes['1.1'],'touch test');console.log('PASS actual mobile touch download',c.id);await ctx.close();}
await browser.close()})().catch(e=>{console.error(e);process.exit(1)});
