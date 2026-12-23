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
