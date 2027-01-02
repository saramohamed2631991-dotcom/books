"""Adds "play together" to the block-world games. Safe to run again. Usage: python3 tools/together/apply.py [folder ...] (from the repo root)"""
import sys,re,hashlib
G=sys.argv[1:] or ['shopempire','funpark','wordislands','readingworlds','sciencecity']
OLD="const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};"
NEW="const save=()=>{try{localStorage.setItem(KEY,window.MP?MP.dump(S):JSON.stringify(S))}catch(e){}};if(window.MP)MP.load(S,KEY);"
v=hashlib.md5(open('together/together.js','rb').read()).hexdigest()[:8]
for g in G:
    p=g+'/index.html';h=open(p,encoding='utf8').read()
    h=re.sub(r'<script src="\.\./together/together\.js[^"]*"></script>','',h).replace('<script>window.MP&&MP.start()</script>','')
    if NEW not in h:
        assert h.count(OLD)==1,g;h=h.replace(OLD,NEW)
    i=h.index('<script>');h=h[:i]+f'<script src="../together/together.js?v={v}"></script>'+h[i:]
    i=h.rindex('</body>');h=h[:i]+'<script>window.MP&&MP.start()</script>'+h[i:]
    open(p,'w',encoding='utf8').write(h);print(g,'ok',v)
