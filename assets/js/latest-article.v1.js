/* One latest-article slot per language and view. RSS publication time is authoritative.
   Static fallback stays intact if RSS/article cannot be loaded. */
(() => {
  'use strict';
  const slots = document.querySelectorAll('a[data-latest-article]');
  if (!slots.length) return;
  const localURL = value => {
    try {
      const url = new URL(value, location.origin);
      return url.origin === location.origin ? url : null;
    } catch { return null; }
  };
  const getText = (node, selector) => node.querySelector(selector)?.textContent?.trim() || '';
  const rss = fetch('/feed.xml', {cache: 'no-cache'}).then(response => {
    if (!response.ok) throw new Error('RSS unavailable');
    return response.text();
  }).then(text => {
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('Invalid RSS');
    return Array.from(doc.querySelectorAll('channel > item')).map(item => ({
      url: localURL(getText(item, 'link')),
      title: getText(item, 'title'),
      description: getText(item, 'description'),
      time: Date.parse(getText(item, 'pubDate'))
    })).filter(item => item.url && item.title && Number.isFinite(item.time))
      .sort((a,b) => b.time - a.time);
  });
  const imageIsReady = url => new Promise(resolve => {
    const probe = new Image();
    probe.onload = () => resolve(true);
    probe.onerror = () => resolve(false);
    probe.src = url.href;
  });
  const refresh = async slot => {
    const lang = slot.dataset.latestArticle;
    if (lang !== 'pl' && lang !== 'en') return;
    const items = await rss;
    const route = lang === 'pl' ? /^\/baza-wiedzy\/[^/]+\.html$/ : /^\/english\/knowledge\/[^/]+\/$/;
    const item = items.find(row => route.test(row.url.pathname));
    if (!item || localURL(slot.href)?.pathname === item.url.pathname) return;
    const response = await fetch(item.url.href, {cache:'no-cache'});
    if (!response.ok) return;
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    // Do not change the card until the new article and its cover are available.
    const meta = key => doc.querySelector('meta[property="' + key + '"]')?.content?.trim() || '';
    const imageURL = localURL(meta('og:image'));
    if (!imageURL || !await imageIsReady(imageURL)) return;
    const cover = slot.querySelector('[data-latest-image]');
    const heading = slot.querySelector('[data-latest-title]');
    const description = slot.querySelector('[data-latest-description]');
    if (!cover || !heading || !description) return;
    heading.textContent = item.title;
    description.textContent = item.description || meta('og:description');
    cover.removeAttribute('srcset');
    cover.removeAttribute('sizes');
    cover.src = imageURL.href;
    cover.alt = meta('og:image:alt') || item.title;
    const w=Number(meta('og:image:width')), h=Number(meta('og:image:height'));
    if (w>0 && h>0) { cover.width=w; cover.height=h; }
    else { cover.removeAttribute('width'); cover.removeAttribute('height'); }
    const cat = slot.querySelector('[data-latest-category]');
    if(cat) cat.textContent = meta('article:section') || (lang==='pl'?'BAZA WIEDZY':'KNOWLEDGE BASE');
    const date=slot.querySelector('[data-latest-date]');
    if(date){
      date.dateTime=new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'}).format(item.time);
      date.textContent=new Intl.DateTimeFormat(lang==='pl'?'pl-PL':'en-GB',{timeZone:'Europe/Warsaw',year:'numeric',month:'long',day:'numeric'}).format(item.time);
    }
    slot.href=item.url.href;
  };
  slots.forEach(slot => refresh(slot).catch(() => { /* Keep complete static fallback. */ }));
})();
