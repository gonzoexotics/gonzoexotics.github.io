(() => {
  const dialog = document.querySelector('#resource-download-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const form = dialog.querySelector('form');
  const direct = dialog.querySelector('[data-direct-download]');
  const title = dialog.querySelector('[data-resource-title]');
  document.querySelectorAll('.shelf-card [data-resource-download]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      title.textContent = link.dataset.ebookName;
      direct.href = link.href;
      direct.download = '';
      direct.dataset.ebookDownload = '';
      direct.dataset.ebookLanguage = link.dataset.ebookLanguage;
      direct.dataset.ebookName = link.dataset.ebookName;
      direct.dataset.ebookResourceId = link.dataset.ebookResourceId;
      direct.dataset.resourceLanguage = link.dataset.resourceLanguage;
      form.reset();
      dialog.showModal();
    });
  });
  dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
  direct.addEventListener('click', () => dialog.close());
  form.addEventListener('submit', () => {
    // The browser validates the email and consent before the submit event.
    // The new tab shows Kit's response; a download does not mean signup succeeded.
    direct.click();
  });
})();
