/* Local comparison; static HTML templates, no network requests or storage. */
(() => {
  for (const select of document.querySelectorAll('[data-compare-select]')) {
    const panel = document.getElementById(select.getAttribute('aria-controls'));
    const render = () => {
      const template = document.getElementById('compare-' + select.value);
      if (panel && template instanceof HTMLTemplateElement) {
        panel.replaceChildren(template.content.cloneNode(true));
      }
    };
    select.addEventListener('change', render);
  }
})();

/* Local catalogue search; the unfiltered catalogue remains usable without JS. */
(() => {
  const panel = document.querySelector('[data-atlas-filter]');
  if (!panel) return;
  const search = panel.querySelector('[data-atlas-search]');
  const photos = panel.querySelector('[data-atlas-photo-only]');
  const count = panel.querySelector('[data-atlas-count]');
  const tiles = Array.from(document.querySelectorAll('[data-atlas-tile]'));
  const groups = Array.from(document.querySelectorAll('[data-atlas-group]'));
  const en = document.documentElement.lang === 'en';
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().trim();
  const update = () => {
    const term = norm(search.value);
    let shown = 0;
    for (const tile of tiles) {
      tile.hidden = (photos.checked && tile.dataset.photo !== '1') || !norm(tile.dataset.search).includes(term);
      if (!tile.hidden) shown++;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-atlas-tile]:not([hidden])');
    count.textContent = en ? `${shown} of ${tiles.length} cards` : `${shown} z ${tiles.length} kart`;
  };
  panel.hidden = false;
  search.addEventListener('input', update);
  photos.addEventListener('change', update);
  update();
})();
