# easy jumping: play whole courses with real key presses and taps, at several sizes
import time
from playwright.sync_api import sync_playwright
G={'shopempire':("'math'",'fatima-shop-empire-v1'),'funpark':("'tab'",'fatima-fun-park-v1'),'wordislands':("'ar'",'fatima-word-islands-v1'),'sciencecity':("'jump',0",'fatima-science-city-v1')}
NEXT="(()=>{const c=course;if(!c||c.end)return 'end';if(pl.air||c.lock)return null;if(!c.row.length)return 0;const s=[...c.row].sort((a,b)=>a.x-b.x);return s.findIndex(r=>r.t===c.q.a)-1})()"
K={-1:['ArrowLeft'],0:['ArrowUp'],1:['ArrowRight']}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for g,(a,key) in G.items():
        errs=[];q=b.new_page(viewport={'width':640,'height':420});q.on('pageerror',lambda e:errs.append(str(e)))
        q.add_init_script("window.TOGETHER_HOSTS=[];if(!localStorage.getItem('%s'))localStorage.setItem('%s',JSON.stringify({coins:5,started:1%s}))"%(key,key,",les:[3,3].concat(Array(24).fill(0))" if g=='sciencecity' else ''))
        q.goto(f'http://localhost:8123/books/{g}/');q.wait_for_selector('#load',state='detached',timeout=60000);q.click('#go')
        for how in('one key','two keys','tap','wrong'):
            q.evaluate(f'startCourse({a})');n=w=0;t0=time.time();wrong=0
            while time.time()-t0<75:
                d=q.evaluate(NEXT)
                if d=='end':break
                if d is None:time.sleep(.05);continue
                if how=='wrong' and n==2 and not wrong:
                    wrong=1;d=[x for x in(-1,0,1) if x!=d][0];q.keyboard.press(K[d][0]);time.sleep(4.5);print('   after a wrong jump: misses',q.evaluate('course.miss'),'back on',q.evaluate("[course.n,+(pl.x-course.cp[0]).toFixed(1),pl.air]"));n+=1;continue
                if how=='tap':
                    xy=q.evaluate("(()=>{const o=course.row.length?course.row.find(r=>r.t===course.q.a):course.pf.find(p=>p.fin);const v=new T.Vector3(o.x,o.top,o.z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})()");q.mouse.click(*xy)
                else:
                    ks=K[d]+(['ArrowUp'] if how=='two keys' and d else [])
                    if how=='two keys':ks=ks[::-1]
                    for k in ks:q.keyboard.down(k);time.sleep(.02)
                    time.sleep(.05)
                    for k in ks:q.keyboard.up(k)
                n+=1;time.sleep(.45)
            print(g,how,'| finished',q.evaluate('!course||!!course.end'),'misses',q.evaluate('course?course.miss:0'),'presses',n,round(time.time()-t0),'s');
            q.wait_for_function('!course',timeout=20000)
            if how=='one key':
                z=q.evaluate('pl.z');q.keyboard.down('ArrowUp');q.keyboard.down('ArrowRight');time.sleep(.8);q.keyboard.up('ArrowUp');q.keyboard.up('ArrowRight');print('   normal walking still works, diagonal:',q.evaluate('pl.z')!=z)
        print('  errors',errs);q.close()
