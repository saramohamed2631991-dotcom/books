import re,subprocess
r=lambda f:open(f,encoding='utf8').read()
w=re.sub(r"if\(typeof module.*","",r('words.js').replace('/*DATA*/null',r('data.json')))
open('all.js','w',encoding='utf8').write(r('state.js')+r('num.js').replace("'use strict';","")+w+r('core.js')+r('world.js')+r('play_full.js'))
subprocess.run(['node','--check','all.js'],check=True);subprocess.run(['python3','build2.py'],check=True)
