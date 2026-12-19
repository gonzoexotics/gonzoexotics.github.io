// Rebuild the static PL and EN cards from the shared resource catalogue.
// Every new JSON item gets data-resource-download in both languages and uses
// the existing shared download dialog and Kit forms; do not create new Kit forms.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const items = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/free-resources.json'), 'utf8'));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for (const lang of ['pl', 'en']) {
  const file = path.join(root, lang === 'pl' ? 'darmowa-biblioteka/index.html' : 'english/resources/index.html');
  const cards = items.map(item => {
    const image = typeof item.image === 'string' ? item.image : item.image[lang];
    const href = typeof item.href === 'string' ? item.href : item.href[lang];
    const language = typeof item.language === 'string' ? item.language : item.language[lang];
    const id = typeof item.href === 'string' ? item.id : `${item.id}-${lang}`;
    const alt = esc(item[`alt_${lang}`] || item[`title_${lang}`]);
    const title = esc(item[`title_${lang}`]);
    const offer = item[`offer_${lang}`];

    for (const key of ['id', 'category', `title_${lang}`, `desc_${lang}`, `label_${lang}`]) {
      if (!item[key]) throw Error(`Missing ${key} in resource ${item.id || '(unknown)'}`);
    }
    if (!image?.startsWith('/') || !href?.startsWith('/') || !['pl', 'en'].includes(language)) {
      throw Error(`Invalid paths or language in resource ${id}`);
    }
    const offerLink = offer ? `<a class="cta ebook-offer-link" href="${esc(offer.href)}" data-ebook-offer="free_resource">${esc(offer.label)}</a>` : '';
    return `<article class="shelf-card" data-category="${esc(item.category)}" data-resource-id="${esc(id)}"><img src="${esc(image)}" alt="${alt}" loading="lazy"><p class="shelf-label">${esc(item[`label_${lang}`])}</p><h2>${title}</h2><p>${esc(item[`desc_${lang}`])}</p><a class="cta" href="${esc(href)}" download data-resource-download data-ebook-resource-id="${esc(id)}" data-resource-language="${language}" data-ebook-language="${lang}" data-ebook-name="${title}">${lang === 'pl' ? 'Pobierz bezpłatnie' : 'Download for free'} →</a>${offerLink}</article>`;
  }).join('');
  const source = fs.readFileSync(file, 'utf8');
  const pattern = /(<section class="shelf-grid"[^>]*>)[\s\S]*?(<\/section>)/;
  if (!pattern.test(source)) throw Error(`Resource grid not found in ${file}`);
  fs.writeFileSync(file, source.replace(pattern, (_, open, close) => open + cards + close));
}
console.log(`Built ${items.length} resources in both languages.`);
