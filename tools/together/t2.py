import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);errs=[]
    def mk(w,h,hosts,nm):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=w>800 and h<400);c.add_init_script("window.TOGETHER_HOSTS=%s;if(!localStorage.getItem('fatima-shop-empire-v1'))localStorage.setItem('fatima-shop-empire-v1',JSON.stringify({coins:100,started:1}))"%hosts)
        q=c.new_page();q.on('pageerror',lambda e:errs.append(nm+str(e)));q.goto('http://localhost:8123/books/shopempire/');q.wait_for_selector('#load',state='detached',timeout=60000);return q
    A=mk(844,390,"['ws://localhost:8201','ws://localhost:8202']",'A');B=mk(360,640,"['ws://localhost:8201']",'B');C=mk(700,420,"['ws://localhost:8202','ws://localhost:9999']",'C')
    A.screenshot(path='p0.png');A.click('#tgm');A.click('[data-n="0"]');A.screenshot(path='p1.png');A.click('#tgH');code=A.inner_text('.tgn');A.screenshot(path='p2.png');A.click('#tgP')
    def join(q,n,yes=True):
        q.click('#tgm');q.click(f'[data-n="{n}"]');q.click('#tgJ');q.fill('#tgi',code);q.click('#tgG');A.wait_for_selector('#tgb.on button',timeout=20000);A.click('#tgb button:%s-child'%('first' if yes else 'last'))
    join(C,4,False);time.sleep(2);print('declined:',C.inner_text('#tgM'));C.click('#mx')
    join(B,1);B.wait_for_function("window.MP&&MP._&&MP._.F.size",timeout=60000)
    time.sleep(1);A.evaluate("localStorage.setItem('together-ok',JSON.stringify(JSON.parse(localStorage.getItem('together-ok')).concat(%s)))"%C.evaluate("JSON.parse(localStorage.getItem('together-me')).id").__repr__())
    C.click('#tgm');C.click('#tgJ');C.click('#tgG');C.wait_for_function("window.MP&&MP._&&MP._.role=='guest'&&MP._.F.size==2",timeout=60000)
    for q in(A,B):q.wait_for_function("MP._.F.size==2",timeout=20000)
    C.evaluate("pl.x=3;pl.z=5;0");B.evaluate("pl.x=-3;pl.z=5;addCoins(5)");C.evaluate("addCoins(3)");time.sleep(4)
    print([q.evaluate("[S.coins,[...MP._.F.values()].map(f=>[f.nm,+f.x.toFixed(1),+f.z.toFixed(1)])]") for q in(A,B,C)])
    x0=C.evaluate('pl.z');C.keyboard.down('ArrowUp');time.sleep(1.2);C.keyboard.up('ArrowUp');time.sleep(1.5);print('walk',x0,C.evaluate('pl.z'),A.evaluate("[...MP._.F.values()].find(f=>f.nm==4).z"))
    for i,q in enumerate((A,B,C)):q.screenshot(path=f'p{3+i}.png')
    B.click('#tgo');B.screenshot(path='p6.png');B.click('#mx');A.evaluate("startCourse('math')");time.sleep(.5);A.screenshot(path='p7.png');A.click('#tgA');A.wait_for_function('course');A.screenshot(path='p8.png');print('solo ok');A.evaluate('quitCourse()')
    A.click('#tgo');A.click('#tgX');B.wait_for_selector('#tgb.on button',timeout=9000);print('closed:',B.inner_text('#tgb'));print(errs)
