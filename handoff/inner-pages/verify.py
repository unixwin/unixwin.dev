"""Run with python3 verify.py [site-directory] [saved-latest-release.json]."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from urllib.parse import urlsplit, unquote, parse_qs
from collections import Counter
import json, re, shutil, sys
from lxml import html
from playwright.sync_api import sync_playwright

base=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name('site')
fixture=Path(sys.argv[2]) if len(sys.argv)>2 else None
pages={'/'+str(f.relative_to(base)).removesuffix('index.html'):f for f in base.rglob('*.html')}
assert '/' not in pages and '/en/' not in pages
aliases=[x for x in pages if x.startswith('/en/')]
paths=[x for x in pages if x not in aliases]
trees={k:html.fromstring(f.read_text(encoding='utf8')) for k,f in pages.items()}
counts=Counter()
home={'','philosophy','family','contrast','faq','install'}
for path,tree in trees.items():
    ids=tree.xpath('//@id')
    assert len(ids)==len(set(ids)),path
    if path in aliases:
        continue
    canonical='https://unixwin.dev'+path.removesuffix('.html')
    assert tree.xpath('//link[@rel="canonical"]/@href')==[canonical]
    assert tree.xpath('//meta[@property="og:url"]/@content')==[canonical]
    for link in tree.xpath('//a/@href'):
        u=urlsplit(link)
        if u.netloc:
            continue
        target=u.path or path
        if target=='/':
            assert u.fragment in home
            counts['home_links']+=1
        elif target in ['/privacy/','/changelog/all/'] and target not in pages:
            counts['retained_links']+=1
        else:
            assert target in pages,(path,link)
            if u.fragment:
                assert unquote(u.fragment) in trees[target].xpath('//@id'),(path,link)
                counts['fragments']+=1
            counts['local_links']+=1
    if path!='/changelog/all/':
        assert not re.search(r'20[12]\d-\d\d-\d\d|\d+\.\d+\.\d+|1/25|★|\bstars?\b',tree.find("body").text_content(),re.I),path
print('static',len(paths),'pages',len(aliases),'aliases',counts,flush=True)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(base)))
Thread(target=server.serve_forever,daemon=True).start()
host='http://127.0.0.1:'+str(server.server_port)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    ctx=browser.new_context(locale='en-US',permissions=['clipboard-read','clipboard-write'],reduced_motion='reduce')
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(4200)
    def lookup(route):
        if fixture:
            route.fulfill(path=fixture,content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})
        else:
            route.fulfill(status=403,body='rate limit')
    api='https://api.github.com/repos/unixwin/niubash/releases/latest'
    page.route(api,lookup)
    def goto(path):
        r=page.goto(host+path)
        assert r.status==200,(path,r.status)
        page.wait_for_load_state('load')
    def locale(lang):
        page.locator(f'[data-lang={lang}]').click()
        assert page.locator('html').get_attribute('lang')==('zh-CN' if lang=='zh' else 'en')
        assert page.title()==page.locator('title').get_attribute('data-'+lang)
        assert page.locator('meta[name=description]').get_attribute('content')==page.locator('meta[name=description]').get_attribute('data-'+lang)
        assert page.locator('meta[property="og:title"]').get_attribute('content')==page.title()
        assert page.locator('meta[name="twitter:description"]').get_attribute('content')==page.locator('meta[name=description]').get_attribute('content')
    def width_ok(w):
        assert page.evaluate('document.documentElement.scrollWidth')==w,(w,page.url,page.evaluate('document.documentElement.scrollWidth'))
    for w in [320,375,390,768,1024,1440]:
        page.set_viewport_size({'width':w,'height':852})
        for path in sorted(paths):
            goto(path+'?lang=en&theme=light&test=1')
            assert page.locator('h1').count()==1
            assert page.locator('html').get_attribute('lang')=='en'
            assert not re.search('[一-龥]',page.locator("body").inner_text().replace("中文","")),path
            width_ok(w)
            locale('zh')
            page.locator('#theme').click()
            assert page.locator('html').get_attribute('data-theme')=='dark'
            width_ok(w)
            locale('en')
            assert parse_qs(urlsplit(page.url).query)['test']==['1']
            width_ok(w)
            counts['layout_states']+=2
        print('width',w,counts['layout_states'],flush=True)
    for w in [375,1440]:
        page.set_viewport_size({'width':w,'height':852})
        goto('/docs/?lang=zh')
        if w==375:
            page.locator('#menu').click()
            assert page.locator('#directory').is_visible()
            page.keyboard.press('Escape')
            assert not page.locator('#directory').is_visible()
            page.locator('#menu').click()
            page.locator('#directory a[href^="/docs/quickstart/"]').click()
        else:
            page.locator('main .action').click()
        page.wait_for_url('**/docs/quickstart/**')
        page.wait_for_load_state()
        assert page.locator('html').get_attribute('lang')=='zh-CN'
        for os in ['windows','linux','macos','android']:
            page.locator('main a[href="#install-'+os+'"]').click()
            assert page.url.endswith('#install-'+os)
            assert 64<=page.locator('#install-'+os).bounding_box()['y']<165
            counts['os_navigation']+=1
        for btn in page.locator('[data-copy]').all():
            btn.click()
            assert page.evaluate('navigator.clipboard.readText()')==btn.locator('../..').locator('code').text_content()
            counts['clipboard']+=1
        assert page.locator('a[href*="/latest/download/niubash-win-"]').count()==8
        assets=page.locator('a[data-asset]')
        assert assets.count()==6
        for el in assets.all():
            url=el.get_attribute('href')
            if fixture:
                assert url.endswith('-'+el.get_attribute('data-asset')) and '/releases/download/' in url,url
            else:
                assert url.endswith('/releases/latest')
        goto('/agents/?lang=en#zed')
        assert page.locator('#zed').evaluate('(el)=>el.open')
        page.locator('[data-filter=Partial]').click()
        assert page.locator('details[data-status]:visible').count()==2
        locale('zh')
        assert page.locator('details[data-status]:visible').count()==2
        page.locator('[data-filter=all]').click()
        assert page.locator('details[data-status]:visible').count()==31
        page.locator('details[data-status]').evaluate_all('els=>els.forEach(el=>el.open=true)')
        width_ok(w)
        locale('en')
        width_ok(w)
        goto('/benchmarks/?lang=en')
        for key in ['linux','android','engine','windows']:
            page.locator('[data-show='+key+']').click()
            locale('zh')
            assert page.locator('#'+key).is_visible() and page.url.endswith('#'+key)
            assert page.locator('[data-panel]:visible').count()==1
            width_ok(w)
            counts['bench_panels']+=1
        goto('/docs/cli/?lang=en&test=1#plugins')
        locale('zh')
        assert page.url.endswith('#plugins')
        assert page.locator('#plugins').bounding_box()['y']>=64
        goto('/docs/')
        assert page.locator('html').get_attribute('lang')=='zh-CN'
        if '/changelog/all/' in pages:
            goto('/changelog/all/?repo=niu-git&lang=en')
            assert page.locator('details[data-repo]:visible').count()==7
            locale('zh')
            assert page.locator('details[data-repo]:visible').count()==7
    for path in aliases:
        target=trees[path].xpath('//a/@href')[0]
        goto(path+'?test=1')
        page.wait_for_function("!location.pathname.startsWith('/en/')")
        assert urlsplit(page.url).path==urlsplit(target).path and urlsplit(page.url).fragment==urlsplit(target).fragment
        assert parse_qs(urlsplit(page.url).query)['test']==['1']
        assert page.locator('html').get_attribute('lang')=='en'
    page.unroute(api)
    for res in [403,500,200]:
        page.route(api,lambda route:route.fulfill(status=res,json={'tag_name':'v9.0.1','assets':[{'name':'niubash-v9.0.1-linux-x86_64.tar.gz','browser_download_url':'https://example.org/other'}]},headers={'Access-Control-Allow-Origin':'*'}))
        goto('/docs/quickstart/')
        page.wait_for_load_state('networkidle')
        assert all(x.get_attribute('href').endswith('/releases/latest') for x in page.locator('a[data-asset]').all())
        page.unroute(api)
    plain=browser.new_page(java_script_enabled=False,viewport={'width':320,'height':812})
    plain.goto(host+'/docs/quickstart/')
    assert plain.locator('#directory').is_visible() and not plain.locator('#menu').is_visible()
    assert not plain.locator('[data-copy]').first.is_visible()
    assert all(x.get_attribute('href').endswith('/releases/latest') for x in plain.locator('a[data-asset]').all())
    assert plain.locator('a[data-asset]').count()==6
    plain.close()
    private=browser.new_page(viewport={'width':375,'height':812})
    private.add_init_script('Object.defineProperty(window, "localStorage",{get(){throw new Error("disabled")}})')
    private.goto(host+'/docs/?test=1#platforms')
    private.locator('[data-lang=zh]').click()
    private.locator('#theme').click()
    private.locator('main a[href^="/docs/cli/"]').first.click()
    private.wait_for_url('**/docs/cli/**')
    private.wait_for_load_state('load')
    assert private.locator('html').get_attribute('lang')=='zh-CN'
    assert private.locator('html').get_attribute('data-theme')=='dark'
    private.close()
    assert not errors,errors
    print('PASS',counts, 'browser',browser.version, 'fixture', bool(fixture))
    browser.close()
server.shutdown()
