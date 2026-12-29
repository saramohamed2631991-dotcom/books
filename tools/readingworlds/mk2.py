import subprocess
for p in('mkdata.py','patch_world.py','patch_play.py'):subprocess.run(['python3',p],check=True,stdout=subprocess.DEVNULL)
r=lambda f:open(f,encoding='utf8').read()
open('all.js','w',encoding='utf8').write(r('state2.js')+r('num.js').replace("'use strict';","")+r('core2.js')+r('world2.js')+r('play2.js'))
subprocess.run(['node','--check','all.js'],check=True)
s=open('/home/claude/books/tools/wordislands/shell2.html',encoding='utf8').read()
for a,b in(('جزر الكلمات | Fatima\'s Word Islands',"عوالم القراءة | Fatima's Reading Worlds"),('<h1>جزر الكلمات</h1><p>Fatima\'s Word Islands</p>',"<h1>عوالم القراءة</h1><p>Fatima's Reading Worlds</p>"),('</style></head>',r('extra.css')+'</style></head>')):
    assert a in s,a;s=s.replace(a,b)
open('shell2.html','w',encoding='utf8').write(s)
subprocess.run(['python3','build2.py'],check=True)
