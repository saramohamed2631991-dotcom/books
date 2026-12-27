import base64,re
F='f/package/files/baloo-bhaijaan-2-%s-%s-normal.woff2'
U={'arabic':'U+0600-06FF,U+0750-077F,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC','latin':'U+0000-00FF,U+2010-2027,U+2212,U+00D7,U+00F7'}
css=''.join("@font-face{font-family:'Baloo Bhaijaan 2';font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"%(w,base64.b64encode(open(F%(s,w),'rb').read()).decode(),U[s]) for s in U for w in('600','800'))
r=lambda p:open(p,encoding='utf8').read().replace('</script','<\\/script')
h=r('shell.html').replace('<\\/script','</script')
c=r('content.js');c=re.sub(r"if\(typeof module.*","",c)
for k,v in(('/*FONTS*/',css),('/*THREE*/',r('package/build/three.min.js')),('/*CONTENT*/',c),('/*GAME*/',r('game.js'))):h=h.replace(k,v,1)
import os;os.makedirs('out',exist_ok=True);open('out/index.html','w',encoding='utf8').write(h);print(len(h)//1024,'KB')
