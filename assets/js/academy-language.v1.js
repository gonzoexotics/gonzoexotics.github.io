/* Each language uses the same course routes and localStorage keys. */
(() => {
  const links=[...document.querySelectorAll('a[data-academy-language]')];
  const valid=/^#(?:(?:lekcja\/[1-8]-[1-3])|start|egzamin|materialy|zrodla|karty|plan|procedury)$/;
  function sync(){
    for(const a of links){
      const target=new URL(a.getAttribute('href'),location.origin);
      target.search='';
      target.hash=valid.test(location.hash)?location.hash:'';
      a.href=target.pathname+target.hash;
    }
  }
  sync();window.addEventListener('hashchange',sync);
})();
