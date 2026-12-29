/* Navigation only: no network requests, analytics, storage or form handling. */
(() => {
 const nav=document.querySelector('.main-nav');if(!nav)return;
 const toggle=document.querySelector('.menu-toggle');nav.id=nav.id||'site-primary-navigation';if(toggle)toggle.setAttribute('aria-controls',nav.id);
 const en=document.documentElement.lang.toLowerCase().startsWith('en');
 // Academy follows Knowledge Base; preserve all other navigation links.
 const academyHref=en?'/english/academy/':'/akademia/';
 const knowledge=[...nav.children].find(a=>a.matches('a') && /^(?:baza wiedzy|knowledge base)$/i.test(a.textContent.trim()));
 if(knowledge&&!nav.querySelector(':scope > a[data-academy-nav]')){
  const academy=document.createElement('a');academy.href=academyHref;academy.textContent=en?'Academy':'Akademia';academy.dataset.academyNav='';knowledge.after(academy);
 }
 const academy=nav.querySelector(':scope > a[data-academy-nav]');
 if(academy&&location.pathname.startsWith(academyHref)){academy.setAttribute('aria-current','page');academy.classList.add('active')}
 // Gallery follows Species throughout both language menus.
 const species=[...nav.children].find(a=>a.matches('a')&&new URL(a.href,location.href).hash==='#gatunki');
 const galleryHref=en?'/english/gallery/':'/galeria.html';
 if(species&&!nav.querySelector(':scope > a[href="'+galleryHref+'"]')){
  const gallery=document.createElement('a');gallery.href=galleryHref;gallery.textContent=en?'Gallery':'Galeria';species.after(gallery);
  if(location.pathname===galleryHref)gallery.setAttribute('aria-current','page');
 }
 // All tools first, then the feeding calculator, preserving the remaining labels and links.
 const tools=nav.querySelector('#nav-tools-submenu');
 if(tools){
  const href=en?'/english/feeding-calculator/':'/narzedzia/kalkulator-karmienia/';
  const allHref=en?'/english/tools/':'/narzedzia/';
  const links=[...tools.querySelectorAll('a')];
  const all=links.find(a=>a.getAttribute('href')===allHref);
  const existing=links.find(a=>a.getAttribute('href')===href);
  const link=existing||document.createElement('a');
  if(!existing){link.href=href;link.textContent=en?'Snake Feeding Calculator':'Kalkulator karmienia węża'}
  if(all){tools.prepend(all);all.after(link)}else tools.prepend(link);
 }
 const groups=[...nav.querySelectorAll('.nav-group')];
 const control=g=>g.querySelector('.nav-disclosure'),panel=g=>g.querySelector('.nav-submenu');
 const set=(g,open)=>{delete g.dataset.hoverOpen;control(g).setAttribute('aria-expanded',String(open));panel(g).hidden=!open;};
 const closeAll=except=>groups.forEach(g=>{if(g!==except)set(g,false)});
 const normalize=u=>new URL(u,location.href).pathname.replace(/index\.html$/,'').replace(/\/$/,'')||'/';
 for(const g of groups){const btn=control(g),list=panel(g);set(g,false);
  btn.addEventListener('click',()=>{const open=g.dataset.hoverOpen==='1'||btn.getAttribute('aria-expanded')!=='true';closeAll(g);set(g,open)});
  btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();closeAll(g);set(g,true);const links=list.querySelectorAll('a');links[e.key==='ArrowDown'?0:links.length-1]?.focus()}});
  g.addEventListener('pointerenter',()=>{if(matchMedia('(hover:hover) and (min-width:1321px)').matches&&btn.getAttribute('aria-expanded')!=='true'){closeAll(g);set(g,true);g.dataset.hoverOpen='1'}});
  g.addEventListener('pointerleave',()=>{if(matchMedia('(hover:hover) and (min-width:1321px)').matches&&!g.contains(document.activeElement))set(g,false)});
  g.addEventListener('focusout',()=>queueMicrotask(()=>{if(matchMedia('(min-width:1321px)').matches&&!g.contains(document.activeElement))set(g,false)}));
  g.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();set(g,false);btn.focus()}});
  for(const a of list.querySelectorAll('a')){const path=normalize(a.href),current=normalize(location.href);if(path===current||(path!=='/'&&current.startsWith(path+'/'))){g.classList.add('is-active');if(path===current)a.setAttribute('aria-current','page')}}
 }
 nav.addEventListener('click',e=>{if(e.target.closest('a'))closeAll()});
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle?.contains(e.target)){closeAll();nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();if(nav.classList.contains('open')){nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');toggle?.focus()}}});
 if(toggle?.hasAttribute('data-nav-owned'))toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));if(!open)closeAll()});
 toggle?.addEventListener('click',()=>{if(toggle.getAttribute('aria-expanded')==='true')return;closeAll()});
})();
