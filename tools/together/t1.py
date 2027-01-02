import sys,time
from playwright.sync_api import sync_playwright
games=sys.argv[1:] or ['shopempire','funpark','wordislands','readingworlds','sciencecity']
KEY={'shopempire':'fatima-shop-empire-v1','funpark':'fatima-fun-park-v1','wordislands':'fatima-word-islands-v1','readingworlds':'fatima-reading-worlds-v1','sciencecity':'fatima-science-city-v1'}
WO={'shopempire':'shops:[0,1],deco:[]','funpark':'shops:[0,1],deco:[]','wordislands':'isl:[0,1],items:{"0-0":1}','readingworlds':'isl:[0,1],items:{"0-0":1}','sciencecity':'les:[3,3,3,2].concat(Array(22).fill(0)),deco:[]'}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium' if False else None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
    for g in games:
        errs=[]
        def mk(name,w,h,look,coins,world):
            c=b.new_context(viewport={'width':w,'height':h})
            c.add_init_script("window.TOGETHER_HOSTS=['ws://localhost:8201','ws://localhost:8202'];if(!localStorage.getItem('%s'))localStorage.setItem('%s',JSON.stringify({coins:%d,started:1,look:%s%s}))"%(KEY[g],KEY[g],coins,look,world))
            q=c.new_page();q.on('pageerror',lambda e:errs.append(name+': '+str(e)));q.on('console',lambda m:m.type=='error' and 'speech' not in m.text and errs.append(name+' c: '+m.text))
            q.goto(f'http://localhost:8123/books/{g}/');q.wait_for_selector('#load',state='detached',timeout=60000);return q
        L='{gender:"g",skin:1,hair:"%s",hc:%d,out:"%s",oc:%d,acc:"a0",pet:"%s"%s}'
        isl=g in('wordislands','readingworlds')
        A=mk('host',900,560,L%('h0',0,'o0',0,'p0',',veh:"v0"' if isl else ''),500,','+WO[g])
        B=mk('guest',430,800,L%('h1',2,'o1',3,'rabbit' if isl else 'p2',',veh:"v3"' if isl else ''),70,'')
        A.screenshot(path=f'{g}-0.png')
        A.click('#tgm');A.click('[data-n="0"]');A.click('#tgH');code=A.inner_text('.tgn');A.screenshot(path=f'{g}-1.png');A.click('#tgP')
        B.click('#tgm');B.click('[data-n="1"]');B.click('#tgJ');B.fill('#tgi',code);B.click('#tgG')
        A.wait_for_selector('#tgb.on button',timeout=20000);A.screenshot(path=f'{g}-2.png');B.screenshot(path=f'{g}-3.png')
        A.click('#tgb button:first-child')
        B.wait_for_function("window.MP&&MP._&&MP._.role==='guest'&&MP._.F.size&&[...MP._.F.values()][0].av",timeout=60000)
        A.wait_for_function("[...MP._.F.values()].some(f=>f.av)",timeout=20000)
        ws="JSON.stringify([S.coins,S.shops||S.isl,S.items||0,S.deco||0])"
        print(g,'joined',A.evaluate(ws),B.evaluate(ws))
        A.evaluate("pl.x+=0;pl.z-=1");B.evaluate("pl.x=%s+2.2;pl.z=6;pl.ry=.3;0"%('IS[0].x' if isl else '0'))
        A.evaluate("pl.x=%s;pl.z=4;cy=.3;0"%('IS[0].x' if isl else '0'))
        B.evaluate("addCoins(25)");A.evaluate("addCoins(10)");time.sleep(1.5)
        B.evaluate("addCoins(-5)");time.sleep(1.5)
        print(' coins',A.evaluate('S.coins'),B.evaluate('S.coins'),'want 530; B own',B.evaluate("JSON.parse(localStorage.getItem('%s')).coins"%KEY[g]),'want 95')
        B.click('#tgq');B.screenshot(path=f'{g}-4.png');B.click('[data-k="0"]');time.sleep(1.5)
        A.screenshot(path=f'{g}-5.png');B.screenshot(path=f'{g}-6.png')
        # guest builds
        kind={'shopempire':"S.shops.push(2);drawShop(SH[2],1);customer(SH[2]);S.coins-=100",'funpark':"S.shops.push(2);drawShop(SH[2],1);idle(SH[2]);S.coins-=100",'sciencecity':"S.deco.push(0);drawDeco(0,1);S.coins-=100"}.get(g,"S.isl.push(2);drawIsland(IS[2],1);addFriend(IS[2]);S.coins-=100")
        B.evaluate(kind+";save();refreshPads();hud();0")
        ho={'sciencecity':"S.deco.push(1);drawDeco(1,1)",'shopempire':"S.deco.push(0);drawDeco(0,1)",'funpark':"S.deco.push(0);drawDeco(0,1)"}.get(g,"S.items['0-1']=1;drawItem(0,1,1)")
        time.sleep(1);A.evaluate(ho+";S.coins-=30;save();refreshPads();hud();0");time.sleep(3.5)
        print(' built',A.evaluate(ws),B.evaluate(ws),'B saved',B.evaluate("(o=>JSON.stringify([o.coins,o.shops||o.isl,o.deco||o.items]))(JSON.parse(localStorage.getItem('%s')))"%KEY[g]))
        A.screenshot(path=f'{g}-7.png')
        # race
        if g!='readingworlds':
            a={'shopempire':"'math'",'funpark':"'tab'",'wordislands':"'ar'",'sciencecity':"'jump',0"}[g]
            A.evaluate(f"startCourse({a})");A.click('#tgR');B.wait_for_selector('#tgb.on button',timeout=9000);B.screenshot(path=f'{g}-8.png');B.click('#tgb button:first-child')
            for q in(A,B):q.wait_for_function("course&&course.q",timeout=15000)
            qq="JSON.stringify([course.q.a,course.q.o])"
            r=[];
            land="(()=>{const o=course.row.find(r=>r.t===course.q.a);if(o){pl.x=o.x;pl.z=o.z;pl.y=o.top;pl.vy=0;landed(o)}else{const f=course.pf.find(p=>p.fin);pl.x=f.x;pl.z=f.z;pl.y=f.top;landed(f)}})()"
            for i in range(3):
                r.append(A.evaluate(qq)==B.evaluate(qq));A.evaluate(land);B.evaluate(land);time.sleep(.3)
            A.evaluate(land);time.sleep(1);A.screenshot(path=f'{g}-9.png');B.screenshot(path=f'{g}-10.png')
            for i in range(20):
                if A.evaluate("!course||course.end"):break
                A.evaluate(land)
            time.sleep(1);
            for i in range(20):
                if B.evaluate("!course||course.end"):break
                B.evaluate(land)
            A.wait_for_function("document.querySelector('#tgb').className==='on'",timeout=12000);time.sleep(.5);A.screenshot(path=f'{g}-11.png')
            B.wait_for_function("document.querySelector('#tgb').className==='on'",timeout=12000)
            print(' race same',r,'|',A.inner_text('#tgb span').replace('\n',' / '),'|',B.inner_text('#tgb span').replace('\n',' / '));A.click('#tgb button');B.click('#tgb button')
            time.sleep(1);print(' coins after',A.evaluate('S.coins'),B.evaluate('S.coins'))
        # host refresh in the middle, then guest leaves
        A.reload();A.wait_for_function("window.MP&&MP._&&MP._.role==='host'&&MP._.F.size",timeout=60000);B.evaluate("addCoins(7)");time.sleep(3)
        print(' after host reload',A.evaluate('S.coins'),B.evaluate('S.coins'))
        B.click('#tgo');B.click('#tgX');B.wait_for_function("window.MP&&MP._&&!MP._.role&&!document.querySelector('#load')",timeout=60000);print(' B home',B.evaluate(ws));time.sleep(1);print(' friends left at host',A.evaluate('MP._.F.size'));print(' errors',errs[:6]);A.context.close();B.context.close()
