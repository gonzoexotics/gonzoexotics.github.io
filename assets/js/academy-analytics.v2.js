/* Academy only. Reuses site-wide GA4/consent. No user-entered values. */
(() => {
 'use strict';
 if (window.academyAnalytics) return;
 const courseID='first-snake-v4', lang=document.documentElement.lang==='en'?'en':'pl';
 const allowed=new Set(['academy_view','course_start','lesson_view','lesson_complete','module_complete','exam_start','exam_pass','exam_fail','course_complete','academy_resource_print','academy_language_change']);
 const materials=new Set(['species-card','terrarium-plan','emergency-procedures','legacy-certificate','certificate','checklist','notes','journal']);
 const sessionSent=new Set();
 const canSend=()=>{
  try{return location.protocol==='https:'&&location.hostname==='gonzoexotics.pl'&&!document.querySelector('meta[name=robots][content*="noindex"]')&&localStorage.getItem('gonzo_exotics_analytics_consent')==='granted'&&typeof window.gtag==='function'&&Boolean(document.querySelector('script[data-gonzo-analytics="true"]'))}
  catch{return false}
 };
 let lastRoute=null, lastSnapshot=null;
 function seen(key){
  if(sessionSent.has(key))return true;
  try {return sessionStorage.getItem('gonzo-academy-event:'+key)==='1'}catch{return false}
 }
 function mark(key){sessionSent.add(key);try{sessionStorage.setItem('gonzo-academy-event:'+key,'1')}catch{}}
 function send(event,detail={},onceKey=null){
  if(!allowed.has(event)||!canSend()||(onceKey&&seen(onceKey)))return false;
  if(onceKey&&/^(lesson_complete|module_complete|course_complete|exam_start|exam_result)(:|$)/.test(onceKey)){GonzoProgress.eventOnce(courseID,onceKey,canSend,()=>{const ok=send(event,detail);if(ok)mark(onceKey);return ok});return true}
  const fields={course_id:courseID,language:lang};
  if(typeof detail.lesson_id==='string'&&/^[1-8]-[1-3]$/.test(detail.lesson_id)){fields.lesson_id=detail.lesson_id;fields.module_id=detail.lesson_id.split('-')[0]}
  else if(/^[1-8]$/.test(String(detail.module_id??'')))fields.module_id=String(detail.module_id);
  if(materials.has(detail.material_type))fields.material_type=detail.material_type;
  if(['pl','en'].includes(detail.to_language)&&detail.to_language!==lang){fields.from_language=lang;fields.to_language=detail.to_language}
  try{window.gtag('event',event,fields);if(onceKey)mark(onceKey);return true}catch{return false}
 }
 function landing(){send('academy_view',{},'academy_view:'+lang)}
 function render(snapshot){
  // Snapshot is strictly normalized; never receive or transmit state, notes or answer arrays.
  const page=['home','lesson','exam','resources','about','cards','plan','emergencies'].includes(snapshot?.page)?snapshot.page:'home';
  const id=typeof snapshot?.id==='string'&&/^[1-8]-[1-3]$/.test(snapshot.id)?snapshot.id:null;
  const attempt=Number.isInteger(snapshot?.attempt)&&snapshot.attempt>=0&&snapshot.attempt<=10000?snapshot.attempt:0;
  lastSnapshot={page,id,attempt,examReady:snapshot?.examReady===true};
  if(page==='lesson'&&id)GonzoProgress.courseStart(courseID,canSend,()=>send('course_start'));
  const route=page==='lesson'&&id?'lesson/'+id:page;
  if(page==='lesson'&&id&&lastRoute!==route&&send('lesson_view',{lesson_id:id}))lastRoute=route;
  else if(page!=='lesson')lastRoute=route;
  if(lastSnapshot.examReady&&page==='exam')send('exam_start',{},'exam_start:'+attempt);
 }
 window.academyAnalytics=Object.freeze({
  render,
  completeLesson(id,finishedModule){if(!/^[1-8]-[1-3]$/.test(id))return;send('lesson_complete',{lesson_id:id},'lesson_complete:'+id);if(finishedModule===true)send('module_complete',{module_id:id.split('-')[0]},'module_complete:'+id.split('-')[0])},
  examResult(passed,attempt){if(!Number.isInteger(attempt)||attempt<1||attempt>10000)return;send(passed?'exam_pass':'exam_fail',{},'exam_result:'+attempt);if(passed===true)send('course_complete',{},'course_complete')},
  print(type){if(materials.has(type))send('academy_resource_print',{material_type:type})},
 });
 if(document.body.dataset.academy==='landing')landing();
 // Existing banner's direct listener has run before this document listener.
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-analytics-accept]')){
   if(document.body.dataset.academy==='landing')landing();
   else if(lastSnapshot)render(lastSnapshot);
  }
  const link=e.target.closest('a[data-academy-language],.language-switch a[data-i18n-pair]');
  if(link&&['pl','en'].includes(link.hreflang))send('academy_language_change',{to_language:link.hreflang,...(lastSnapshot?.id?{lesson_id:lastSnapshot.id}:{})});
 });
})();
