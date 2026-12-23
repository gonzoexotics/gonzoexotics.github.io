/* Navigation only: no network requests, analytics, storage or form handling. */
(() => {
 const nav=document.querySelector('.main-nav');if(!nav)return;
 const toggle=document.querySelector('.menu-toggle');nav.id=nav.id||'site-primary-navigation';if(toggle)toggle.setAttribute('aria-controls',nav.id);
 // Insert the feeding calculator first, preserving the existing menu entries.
 const tools=nav.querySelector('#nav-tools-submenu');
 if(tools){const en=document.documentElement.lang.toLowerCase().startsWith('en');
  const href=en?'/english/feeding-calculator/':'/narzedzia/kalkulator-karmienia/';
  const existing=[...tools.querySelectorAll('a')].find(a=>a.getAttribute('href')===href);
  const link=existing||document.createElement('a');link.href=href;link.textContent=en?'Snake Feeding Calculator':'Kalkulator karmienia węża';tools.prepend(link);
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
