"""Isolated test of the actual website on loopback; never touches production or GA4."""
import http.server, threading, functools, pathlib, os, json
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path.cwd()
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
key='gonzo-academy-pierwszy-waz-v4'
pl='/akademia/pierwszy-waz/'
en='/english/academy/first-snake/'
def visit(page,path):
 r=page.goto(base+path,wait_until='domcontentloaded')
 assert r and r.ok,(path,r.status if r else None)
 if 'pierwszy-waz/' in path or 'first-snake/' in path: page.locator('#main-title').wait_for()
 return r
def layout(page,path,width):
 # page-level no overflow; internal table scroll is intentional.
 page.wait_for_timeout(40)
 v=page.evaluate('''() => ({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,body:document.body.scrollWidth})''')
 assert v['sw']<=v['cw']+2,(path,width,v)
def photos(page,path):
 page.evaluate("""() => Promise.all(Array.from(document.querySelectorAll('img[data-photo]')).map(async i=>{i.loading='eager';try{await i.decode()}catch(e){}}))""")
 vals=page.evaluate("""() => Array.from(document.querySelectorAll('img[data-photo]')).map(i=>({id:i.dataset.photo,ok:i.complete&&i.naturalWidth>0,w:i.naturalWidth,h:i.naturalHeight,iw:+i.getAttribute('width'),ih:+i.getAttribute('height')}))""")
 assert all(x['ok'] and x['w']==x['iw'] and x['h']==x['ih'] for x in vals),(path,vals)
with sync_playwright() as pw:
 for browser_type in (pw.chromium,pw.webkit):
  browser=browser_type.launch(headless=True)
  c=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2)
  c.add_init_script("try{localStorage.setItem('gonzo_exotics_analytics_consent','denied')}catch(e){}")
  page=c.new_page(); errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  # No requests to analytic or other third-party origins; only site assets.
  page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
  for w in [320,390,768,1280,1920]:
   page.set_viewport_size({'width':w,'height':844 if w<768 else 940})
   for p in [pl,en]:
    visit(page,p)
    layout(page,p,w);photos(page,p)
    for i in range(1,9):
     for j in range(1,4):
      h=f'#lekcja/{i}-{j}'; page.evaluate('(h)=>location.hash=h',h);page.wait_for_function("(id)=>view.page==='lesson'&&view.id===id",arg=f'{i}-{j}')
      assert page.locator('.quiz-question').count()==5
      layout(page,p+h,w); photos(page,p+h)
    for h in ['#karty','#plan','#procedury','#materialy','#egzamin','#zrodla']:
     page.evaluate('(h)=>location.hash=h',h);page.wait_for_timeout(45);layout(page,p+h,w);photos(page,p+h)
   for p in ['/','/english/home/','/akademia/','/english/academy/']:
    visit(page,p);layout(page,p,w)
    a=page.locator('a[data-academy-nav]');assert a.count()==1
    assert a.evaluate("(a)=>a.previousElementSibling.textContent.toLowerCase().includes(document.documentElement.lang==='en'?'knowledge':'wiedzy')")
    if w<760:
     page.locator('.menu-toggle').click()
     assert a.is_visible(),(p,w,'menu')
     page.locator('.menu-toggle').click()
   print(browser_type.name,'PASS responsive width',w,'all 48 lessons + materials and home/landing',flush=True)
  for p in ['/baza-wiedzy.html','/english/knowledge/','/narzedzia/','/english/tools/','/narzedzia/kalkulator-karmienia/','/english/feeding-calculator/','/narzedzia/genetyka/','/english/tools/genetics/','/darmowa-biblioteka/','/english/resources/','/platne-ebooki/','/english/books/','/galeria.html']:
   visit(page,p)
   assert page.locator('a[data-academy-nav]').count()==1,(p,'academy nav')
   if 'karmienia/' in p or 'feeding-calculator/' in p:
    if page.locator('#ge-species').locator('option').count()>1:
     opts=page.locator('#ge-species option').evaluate_all("(a)=>a.map(o=>o.value).filter(Boolean)")
     page.locator('#ge-species').select_option(opts[0]);page.locator('#ge-weight').fill('220')
     assert page.locator('#ge-meal-weight').inner_text().strip() not in ('','—','-'),p
   if 'genetyka/' in p or 'genetics/' in p:
    page.locator('#app').wait_for()
   if 'biblioteka/' in p or 'resources/' in p:
    assert page.locator('form[action*="kit.com"]').count()>=1,p
  print(browser_type.name,'PASS existing knowledge, tools, calculators, genetics entry, library form, books and gallery routes',flush=True)
  # Browser, interactive PL→EN and actual storage file operations.
  page.set_viewport_size({'width':390,'height':844})
  visit(page,pl+'#lekcja/1-1')
  answers=page.evaluate('LESSONS.map(l=>({id:l.id,answers:l.quizAll.map(q=>q.correct)}))')
  for l in answers:
   page.evaluate('(h)=>location.hash=h','#lekcja/'+l['id']);page.wait_for_function("(id)=>view.id===id",arg=l['id'])
   for i,a in enumerate(l['answers']):
    loc=page.locator(f'[data-action="quiz"][data-question="{i}"][data-option="{a}"]').first
    loc.scroll_into_view_if_needed()
    loc.click(timeout=10000)
    assert page.evaluate('([id,i,a])=>state.answers[id]?.[i]===a',[l['id'],i,a]),(browser_type.name,l['id'],i,a,page.evaluate('state.answers'),errors)
   assert page.evaluate("(id)=>quizPassed(getLesson(id))",l['id']),(l, page.evaluate('state.answers'))
   page.locator('[data-action="complete"]').first.click(timeout=10000)
   assert page.evaluate("(id)=>state.complete[id]===true",l['id']),l['id']
  assert page.evaluate('count()')==24
  page.locator('#notes').fill('Test: local, no transmission')
  page.evaluate("location.hash='#plan'");page.locator('#plan-species').select_option('children');page.locator('#plan-size').fill('140 × 60 × 60')
  page.evaluate("location.hash='#egzamin'");page.wait_for_function("view.page==='exam'")
  for i in range(15):
   answer=page.evaluate(f'EXAM[{i}].correct')
   page.locator(f'[data-action="exam-answer"][data-option="{answer}"]').click(timeout=10000);page.locator('[data-action="exam-next"]').click(timeout=10000)
  page.locator('a[data-academy-language]').click(timeout=10000)
  page.wait_for_url('**/english/academy/first-snake/#egzamin')
  page.wait_for_function("state.exam.index===15")
  assert page.evaluate('count()')==24
  assert page.evaluate("state.plan.fields.species")=='children'
  assert page.evaluate('Object.values(state.notes).includes("Test: local, no transmission")')
  for i in range(15,40):
   answer=page.evaluate(f'EXAM[{i}].correct')
   page.locator(f'[data-action="exam-answer"][data-option="{answer}"]').click(timeout=10000)
   page.locator('[data-action="exam-next"]' if i<39 else '[data-action="submit-exam"]').click(timeout=10000)
  assert page.evaluate('passed()')
  page.locator('#cert-name').fill('Automated test')
  page.evaluate("window.print=()=>{window.__printed=true}")
  page.locator('#print-cert').click(timeout=10000)
  assert page.evaluate('window.__printed') and '40/40' in page.locator('#print-area').inner_text()
  if browser_type.name=='chromium':
   pdf=page.pdf(format='A4',print_background=True);assert pdf.startswith(b'%PDF')
  page.locator('a[data-academy-language]').click(timeout=10000);page.wait_for_url('**/akademia/pierwszy-waz/#egzamin');page.wait_for_function('passed()')
  page.reload();page.wait_for_function('passed()')
  page.evaluate("location.hash='#materialy'");page.locator('[data-action="export"]').wait_for()
  with page.expect_download() as download: page.locator('[data-action="export"]').click(timeout=10000)
  data=json.loads(pathlib.Path(download.value.path()).read_text())
  assert len(data['complete'])==24 and data['exam']['submitted']
  page.on('dialog',lambda dialog:dialog.accept())
  page.locator('#import-file').set_input_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
  page.wait_for_function('passed()')
  print(browser_type.name,'PASS 120 actual quiz clicks; bilingual exam transition, score, certificate print, JSON export/import/reload',flush=True)
  assert not errors,errors[:10]
  browser.close()
server.shutdown()
