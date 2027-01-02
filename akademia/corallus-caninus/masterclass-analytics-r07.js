/* Gonzo Masterclass — uses the site's existing opt-in tag; never initializes another tag. */
(() => {
  'use strict';
  const courseId = 'corallus-caninus-masterclass';
  const key = 'gonzo_exotics_analytics_consent';
  const sent = new Set();
  let started = false;
  function allowed() {
    try {
      return location.protocol === 'https:' && location.hostname === 'gonzoexotics.pl' &&
        !document.querySelector('meta[name=robots][content*="noindex"]') &&
        localStorage.getItem(key) === 'granted' &&
        typeof window.gtag === 'function' &&
        !!document.querySelector('script[data-gonzo-analytics="true"]');
    } catch (_) { return false; }
  }
  function emit(name, extra, once) {
    if (!allowed()) return false;
    if(once&&(/^(module-|complete$)/.test(once))){GonzoProgress.eventOnce(courseId,once,allowed,()=>emit(name,extra,null));return true}
    const k = 'gonzo.masterclass.ga4.' + once;
    if (once) {
      if (sent.has(k)) return false;
      try { if (sessionStorage.getItem(k)) return false; } catch (_) {}
    }
    window.gtag('event', name, { course_id: courseId,
      language: document.documentElement.lang === 'en' ? 'en' : 'pl', ...extra });
    if (once) {
      sent.add(k);
      try { sessionStorage.setItem(k, '1'); } catch (_) {}
    }
    return true;
  }
  function start() { started = true; GonzoProgress.courseStart(courseId,allowed,()=>emit('course_start',{},null)); }
  window.MasterclassAnalytics = Object.freeze({
    start,
    module(id) {
      const match = String(id).match(/^(?:M)?(0?[1-9]|1[0-2])$/i);
      if (match) { const mid = String(Number(match[1])); emit('module_complete', {module_id: mid}, 'module-' + mid); }
    },
    complete() { emit('course_complete', {}, 'complete'); }
  });
  document.addEventListener('DOMContentLoaded', () => { if (started) start(); });
  document.addEventListener('click', e => {
    if (!(e.target instanceof Element)) return;
    if (e.target.closest('[data-analytics-accept]')) {
      // Existing consent handler runs first; do not send before actual opt-in.
      setTimeout(() => { if (started) start(); }, 0);
    }
    const a = e.target.closest('a[data-masterclass-pdf]');
    if (!a || e.defaultPrevented) return;
    const id = a.dataset.masterclassPdf;
    if (!/^(workbook|sheet-(?:[1-9]|1[0-4]))$/.test(id)) return;
    try {
      const u = new URL(a.href);
      if (u.origin !== location.origin ||
          !/^\/akademia\/corallus-caninus\/docs\/(PL|EN)\/[A-Za-z0-9_-]+\.pdf$/.test(u.pathname)) return;
      emit('academy_pdf_download', {resource_id: id}, null);
    } catch (_) {}
  });
})();
