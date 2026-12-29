import re,difflib,sys
from tts import EX
from parse import load
strip=lambda s:re.sub('[^\u0621-\u064a]','',re.sub('[\u064b-\u0652]','',s)).translate(str.maketrans('أإآىة','ااايه'))
O=EX+load()[1];H={}
for f in sys.argv[1:]:
    for l in open(f):r,k,h=l.rstrip('\n').split('\t');H[k]=(float(r),h)
for i,(k,t) in enumerate(O):
    if k not in H:continue
    r,h=H[k];a,b=strip(t),strip(h);S=lambda x,y:difflib.SequenceMatcher(None,x,y).ratio()
    hd,tl=S(a[:12],b[:12]),S(a[-12:],b[-12:])
    if r<.86 or hd<.6 or tl<.6 or not .8<len(b)/len(a)<1.25:print(f'{r:.2f} {hd:.2f} {tl:.2f} {k} | {re.sub("[ً-ْ]","",t)} | {h}')
